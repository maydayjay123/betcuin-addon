import { translate } from "../translator/engine";
import { reverseTranslate } from "../translator/reverse";
import type { Strength, Preset } from "../translator/types";

// Tags whose entire subtree must be left alone (functional / non-visible content)
const SKIP_TAGS = new Set([
  "SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT",
  "CODE", "PRE", "SVG", "CANVAS", "SELECT",
]);

const ATTR_ORIGINAL = "data-betcuin-original";
let isActive: "forward" | "reverse" | false = false;
let mutationObserver: MutationObserver | null = null;
let activeFn: ((text: string) => string) | null = null;

function shouldSkipNode(node: Text): boolean {
  let el: Element | null = node.parentElement;
  while (el) {
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.isContentEditable) return true;
    if (el.hasAttribute("data-betcuin-skip")) return true;
    el = el.parentElement;
  }
  return false;
}

function walkTextNodes(root: Element, callback: (node: Text) => void) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.textContent?.trim()) return NodeFilter.FILTER_SKIP;
      if (shouldSkipNode(node as Text)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const nodes: Text[] = [];
  let n: Node | null;
  while ((n = walker.nextNode())) nodes.push(n as Text);
  nodes.forEach(callback);
}

function translateNode(node: Text, translateFn: (text: string) => string) {
  const original = node.textContent ?? "";
  if (!original.trim()) return;

  const parent = node.parentElement!;
  // Store original on the closest element that holds this text
  if (!parent.hasAttribute(ATTR_ORIGINAL)) {
    parent.setAttribute(ATTR_ORIGINAL, parent.innerHTML);
  }

  node.textContent = translateFn(original);
}

function applyToPage(translateFn: (text: string) => string, mode: "forward" | "reverse") {
  if (isActive) revertPage();
  isActive = mode;
  activeFn = translateFn;

  walkTextNodes(document.body, (node) => translateNode(node, translateFn));

  startObserver(translateFn);
}

// Watch for dynamically added content (SPAs, lazy-loaded sections)
function startObserver(translateFn: (text: string) => string) {
  if (mutationObserver) mutationObserver.disconnect();

  mutationObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const added of mutation.addedNodes) {
        if (added.nodeType === Node.ELEMENT_NODE) {
          walkTextNodes(added as Element, (node) => translateNode(node, translateFn));
        } else if (added.nodeType === Node.TEXT_NODE) {
          const textNode = added as Text;
          if (textNode.textContent?.trim() && !shouldSkipNode(textNode)) {
            translateNode(textNode, translateFn);
          }
        }
      }
    }
  });

  mutationObserver.observe(document.body, { childList: true, subtree: true });
}

function stopObserver() {
  if (mutationObserver) {
    mutationObserver.disconnect();
    mutationObserver = null;
  }
  activeFn = null;
}

function translatePage(strength: Strength, preset: Preset) {
  applyToPage(
    (text) => translate(text, { strength, preset, preserveCapitalization: true }),
    "forward",
  );
}

function reversePageFn() {
  applyToPage(reverseTranslate, "reverse");
}

function revertPage() {
  if (!isActive) return;
  stopObserver();
  isActive = false;

  document.querySelectorAll(`[${ATTR_ORIGINAL}]`).forEach((el) => {
    el.innerHTML = el.getAttribute(ATTR_ORIGINAL) ?? el.innerHTML;
    el.removeAttribute(ATTR_ORIGINAL);
  });
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type === "TRANSLATE_PAGE") {
    translatePage(msg.strength ?? "medium", msg.preset ?? "standard");
    sendResponse({ ok: true });
  } else if (msg.type === "REVERSE_PAGE") {
    reversePageFn();
    sendResponse({ ok: true });
  } else if (msg.type === "REVERT_PAGE") {
    revertPage();
    sendResponse({ ok: true });
  } else if (msg.type === "GET_STATE") {
    sendResponse({ active: isActive });
  }
  return true;
});
