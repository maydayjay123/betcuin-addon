// Register context menu on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "betcuin-translate",
    title: "Translate tu Betcuin",
    contexts: ["selection"],
  });
});

// Handle context menu click
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "betcuin-translate") return;
  if (!tab?.id) return;

  const selected = info.selectionText ?? "";
  if (!selected.trim()) return;

  // Store selected text and open popup
  chrome.storage.local.set({ selectedText: selected }, () => {
    chrome.action.openPopup?.().catch(() => {
      // Fallback: open popup via window if openPopup not supported
      chrome.windows.create({
        url: chrome.runtime.getURL("popup/index.html"),
        type: "popup",
        width: 420,
        height: 560,
      });
    });
  });
});
