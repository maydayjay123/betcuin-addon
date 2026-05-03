import type { TranslatorConfig, Strength, ExactRule, PhraseRule, PatternRule } from "./types";
import { DEFAULT_CONFIG } from "./types";
import { exactRules } from "./rules/exact";
import { phraseRules } from "./rules/phrases";
import { patternRules } from "./rules/patterns";
import { alphabetRules } from "./alphabet";
import { exceptions } from "./rules/exceptions";
import { resolveStrength, shitpostExtra, schizoExtra } from "./rules/presets";

function ruleApplies(modes: Strength[] | undefined, strength: Strength): boolean {
  if (!modes) return true;
  if (strength === "full") return modes.includes("full") || modes.includes("medium") || modes.includes("soft");
  if (strength === "medium") return modes.includes("medium") || modes.includes("soft");
  return modes.includes("soft");
}

function getCapStyle(original: string): "lower" | "upper" | "title" | "none" {
  if (original === original.toUpperCase() && original.length > 1) return "upper";
  if (original[0] === original[0].toUpperCase() && original[1] === original[1]?.toLowerCase()) return "title";
  if (original === original.toLowerCase()) return "lower";
  return "none";
}

function applyCapStyle(word: string, style: "lower" | "upper" | "title" | "none"): string {
  if (style === "upper") return word.toUpperCase();
  if (style === "title") return word[0].toUpperCase() + word.slice(1).toLowerCase();
  if (style === "lower") return word.toLowerCase();
  return word;
}

// Apply phrase rules to a text block (before tokenizing)
function applyPhraseRules(text: string, strength: Strength, rules: PhraseRule[]): string {
  let result = text;
  for (const rule of rules) {
    if (!ruleApplies(rule.modes, strength)) continue;
    const regex = new RegExp(rule.from.replace(/[-]/g, "\\-"), "gi");
    result = result.replace(regex, (match) => {
      const cap = getCapStyle(match);
      return applyCapStyle(rule.to, cap);
    });
  }
  return result;
}

// Apply exact word match rules
function applyExactRules(word: string, strength: Strength, rules: ExactRule[]): string | null {
  const lower = word.toLowerCase();
  for (const rule of rules) {
    if (!ruleApplies(rule.modes, strength)) continue;
    if (rule.from.toLowerCase() === lower) {
      return rule.to;
    }
  }
  return null;
}

// Apply pattern rules to a single word
function applyPatternRules(word: string, strength: Strength, rules: PatternRule[]): string {
  let result = word;
  for (const rule of rules) {
    if (!ruleApplies(rule.modes, strength)) continue;
    result = result.replace(rule.from, rule.to);
  }
  return result;
}

// Tokenize preserving punctuation and spaces
function tokenize(text: string): string[] {
  // Split into word tokens and non-word tokens (punctuation, spaces, newlines)
  return text.split(/(\s+|[^\w'-]+)/);
}

export function translate(input: string, config: Partial<TranslatorConfig> = {}): string {
  const cfg: TranslatorConfig = { ...DEFAULT_CONFIG, ...config };
  const strength = resolveStrength(cfg.preset, cfg.strength);

  // Step 1: Apply phrase rules first (multi-word)
  let text = applyPhraseRules(input, strength, phraseRules);

  // Step 2: Get preset extra rules
  const extraExact: ExactRule[] =
    cfg.preset === "shitpost" ? shitpostExtra :
    cfg.preset === "schizo" ? schizoExtra :
    [];

  // Step 3: Tokenize and apply word-level rules
  const tokens = tokenize(text);
  const result = tokens.map((token) => {
    // Non-word tokens pass through
    if (/^\s+$/.test(token) || /^[^\w'-]+$/.test(token)) return token;
    if (!token) return token;

    // Skip exceptions
    if (exceptions.has(token.toLowerCase())) return token;

    // Skip URLs, emails, @handles, #hashtags, numbers
    if (/^(https?:|www\.|@|#|\d)/.test(token)) return token;
    if (/^\d+$/.test(token)) return token;

    // Skip very short words if setting enabled
    if (cfg.skipShortWords && token.length <= 2) return token;

    const capStyle = getCapStyle(token);

    // Try preset extra rules first
    const presetMatch = applyExactRules(token, strength, extraExact);
    if (presetMatch !== null) {
      return cfg.preserveCapitalization ? applyCapStyle(presetMatch, capStyle) : presetMatch;
    }

    // Try exact rules
    const exactMatch = applyExactRules(token, strength, exactRules);
    if (exactMatch !== null) {
      return cfg.preserveCapitalization ? applyCapStyle(exactMatch, capStyle) : exactMatch;
    }

    // Apply pattern rules then alphabet rules in one sequential pass
    const lower = token.toLowerCase();
    const patterned = applyPatternRules(
      applyPatternRules(lower, strength, patternRules),
      strength,
      alphabetRules,
    );

    if (patterned !== lower) {
      return cfg.preserveCapitalization ? applyCapStyle(patterned, capStyle) : patterned;
    }

    return token;
  });

  return result.join("");
}
