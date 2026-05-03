import type { PatternRule } from "../types";

export const patternRules: PatternRule[] = [
  // ── Medium patterns ──────────────────────────────────────────
  { from: /ck/gi,   to: "k",   modes: ["medium", "full"] }, // back→bak
  { from: /oo/gi,   to: "uu",  modes: ["medium", "full"] }, // choose→chuuz  moon→muun
  { from: /ou/gi,   to: "uu",  modes: ["medium", "full"] }, // double→duubl  about→abuut
  { from: /tion/gi, to: "tiun",modes: ["medium", "full"] }, // action→actiun
  { from: /ing\b/gi,to: "in",  modes: ["medium", "full"] }, // mining→minin
  { from: /ers\b/gi,to: "irz", modes: ["medium", "full"] }, // miners→minirz
  { from: /er\b/gi, to: "ir",  modes: ["medium", "full"] }, // miner→minir  user→usir
  { from: /or\b/gi, to: "ur",  modes: ["medium", "full"] }, // major→mejur  more→mur

  // ── Full patterns ─────────────────────────────────────────────
  { from: /th/gi,   to: "d",   modes: ["full"] }, // the→de  this→dis (overridden by exact)
  { from: /ph/gi,   to: "f",   modes: ["full"] }, // phone→fone  cryptography→criptugraf
  { from: /al\b/gi, to: "ul",  modes: ["full"] }, // general→generul
  { from: /tion/gi, to: "tiun",modes: ["full"] }, // (dup guard)
  { from: /ess\b/gi,to: "iss", modes: ["full"] }, // address→adiss (before exact rules cover it)
  { from: /ee/gi,   to: "ii",  modes: ["full"] }, // need→niid  fee→fii
  { from: /ea/gi,   to: "ii",  modes: ["full"] }, // read→riid  team→tiim
];
