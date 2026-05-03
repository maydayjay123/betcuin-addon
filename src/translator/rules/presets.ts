import type { Preset, Strength, ExactRule } from "../types";

// Preset overrides strength defaults
export function resolveStrength(preset: Preset, strength: Strength): Strength {
  if (preset === "whitepaper") return "full";
  if (preset === "shitpost") return strength === "full" ? "full" : "medium";
  if (preset === "schizo") return "full";
  return strength;
}

// Extra rules per preset
export const shitpostExtra: ExactRule[] = [
  { from: "you", to: "u" },
  { from: "your", to: "ur" },
  { from: "are", to: "r" },
  { from: "to", to: "2" },
  { from: "too", to: "2" },
  { from: "for", to: "4" },
  { from: "be", to: "b" },
  { from: "see", to: "c" },
  { from: "why", to: "y" },
  { from: "know", to: "kno" },
  { from: "going", to: "goin" },
  { from: "doing", to: "doin" },
  { from: "really", to: "rlly" },
  { from: "just", to: "jus" },
  { from: "right", to: "rite" },
  { from: "night", to: "nite" },
  { from: "though", to: "tho" },
  { from: "through", to: "thru" },
  { from: "yeah", to: "yea" },
  { from: "okay", to: "ok" },
  { from: "because", to: "cuz" },
  { from: "want", to: "wan" },
  { from: "people", to: "ppl" },
  { from: "something", to: "smth" },
  { from: "everything", to: "errything" },
  { from: "nothing", to: "nuthin" },
  { from: "with", to: "w/" },
  { from: "without", to: "w/o" },
];

export const schizoExtra: ExactRule[] = [
  { from: "they", to: "DEY" },
  { from: "we", to: "WII" },
  { from: "the", to: "DE" },
  { from: "government", to: "guvermunt" },
  { from: "bank", to: "banhk" },
  { from: "banks", to: "banhkz" },
  { from: "money", to: "MUNEI" },
  { from: "power", to: "PUWER" },
  { from: "truth", to: "TROOTH" },
  { from: "real", to: "REEL" },
];
