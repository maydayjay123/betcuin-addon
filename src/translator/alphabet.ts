import type { PatternRule } from "./types";

// ═══════════════════════════════════════════════════════════
//  BETCUIN COMPLETE PHONETIC ALPHABET
//  Sourced from betcuin.org — compiled into pattern rules.
//  Applied after exact/phrase/pattern rules so NO word
//  escapes untranslated.
//
//  Strength tiers:
//    (no modes)     = always active (soft / medium / full)
//    medium + full  = medium / full / whitepaper / schizo
//    full           = full / whitepaper / schizo only
// ═══════════════════════════════════════════════════════════

export const alphabetRules: PatternRule[] = [
  // ──────────────────────────────────────────────────────────
  //  TIER 1 – ALL STRENGTHS
  //  Clear, unambiguous substitutions from the official guide
  // ──────────────────────────────────────────────────────────

  { from: /x/gi,    to: "ggs"  },   // exist→eggsist  exchange→eggschange
  { from: /tch/gi,  to: "ch"   },   // catch→cach  watch→wach
  { from: /kn/gi,   to: "n"    },   // know (already exact)  knife→nife
  { from: /wr/gi,   to: "r"    },   // write→rite  wrong→rong
  { from: /qu/gi,   to: "kw"   },   // quick→kwik  queen→kween
  { from: /mb\b/gi, to: "m"    },   // lamb→lam  bomb→bom
  { from: /ew/gi,   to: "ieu"  },   // new→nieu  few→fieu  dew→dieu

  // ──────────────────────────────────────────────────────────
  //  TIER 2 – MEDIUM + FULL
  // ──────────────────────────────────────────────────────────

  // Multi-char vowel clusters (longest first)
  { from: /augh/gi,           to: "uf",   modes: ["medium", "full"] }, // laugh→luf
  { from: /ough/gi,           to: "uf",   modes: ["medium", "full"] }, // tough→tuf
  { from: /ight/gi,           to: "iigt", modes: ["medium", "full"] }, // night→niigt  right→riigt
  { from: /igh/gi,            to: "iig",  modes: ["medium", "full"] }, // high→hiig  sigh→siig

  // 2-char vowel digraphs
  { from: /oa/gi,             to: "u",    modes: ["medium", "full"] }, // boat→but  road→rud
  { from: /oe/gi,             to: "u",    modes: ["medium", "full"] }, // toe→tu  goes→guz
  { from: /ue/gi,             to: "u",    modes: ["medium", "full"] }, // true→tru  blue→blu
  { from: /ai/gi,             to: "ei",   modes: ["medium", "full"] }, // rain→rein  chain→chein
  { from: /ay/gi,             to: "ei",   modes: ["medium", "full"] }, // day→dei  say→sei
  { from: /ey\b/gi,           to: "ei",   modes: ["medium", "full"] }, // money→monei (word-end ey)
  { from: /ie/gi,             to: "ii",   modes: ["medium", "full"] }, // field→fiild  pie→pii
  { from: /oi/gi,             to: "ui",   modes: ["medium", "full"] }, // join→juin  void→vuid
  { from: /ow/gi,             to: "uw",   modes: ["medium", "full"] }, // how→huw  show→shuw  flow→fluw

  // Suffix patterns (longer first to prevent partial clobbers)
  { from: /ness\b/gi,         to: "nis",  modes: ["medium", "full"] }, // darkness→darknis
  { from: /ment\b/gi,         to: "mint", modes: ["medium", "full"] }, // moment→mumint  development→develupimint
  { from: /sion\b/gi,         to: "ziun", modes: ["medium", "full"] }, // version→verziun
  { from: /tion\b/gi,         to: "tiun", modes: ["medium", "full"] }, // (dup guard)
  { from: /acy\b/gi,          to: "uci",  modes: ["medium", "full"] }, // privacy→privuci
  { from: /ity\b/gi,          to: "iti",  modes: ["medium", "full"] }, // ability→abiliti  community→cumuniti
  { from: /ive\b/gi,          to: "iv",   modes: ["medium", "full"] }, // active→activ  live→liv
  { from: /ible\b/gi,         to: "ibl",  modes: ["medium", "full"] }, // possible→possibl
  { from: /able\b/gi,         to: "abl",  modes: ["medium", "full"] }, // available→availabl
  { from: /less\b/gi,         to: "lis",  modes: ["medium", "full"] }, // useless→uselis
  { from: /ful\b/gi,          to: "ful",  modes: ["medium", "full"] }, // helpful→helpful
  { from: /ing\b/gi,          to: "in",   modes: ["medium", "full"] }, // (dup guard)
  { from: /ers\b/gi,          to: "irz",  modes: ["medium", "full"] }, // (dup guard)
  { from: /er\b/gi,           to: "ir",   modes: ["medium", "full"] }, // (dup guard)
  { from: /est\b/gi,          to: "ist",  modes: ["medium", "full"] }, // fastest→fastist
  { from: /ily\b/gi,          to: "ili",  modes: ["medium", "full"] }, // easily→easili
  { from: /lly\b/gi,          to: "lli",  modes: ["medium", "full"] }, // usually→usulli
  { from: /ly\b/gi,           to: "li",   modes: ["medium", "full"] }, // quickly→quickli
  { from: /al\b/gi,           to: "ul",   modes: ["medium", "full"] }, // (dup guard)
  { from: /y\b/gi,            to: "i",    modes: ["medium", "full"] }, // ready→readi  many→mani

  // Word-final plural s → z  (after non-s/z/x consonant)
  { from: /([bcdfghjklmnpqrtvw])s\b/gi, to: "$1z", modes: ["medium", "full"] },
  // events→eventz  scams→scamz  alerts→alertz

  // ──────────────────────────────────────────────────────────
  //  TIER 3 – FULL ONLY
  // ──────────────────────────────────────────────────────────

  { from: /\bwh/gi,           to: "w",    modes: ["full"] }, // where→wer  while→wil (what/when are exact)

  // Silent-e elision at word end (preceded by consonant)
  { from: /([bcdfghjklmnpqrstvwyz])e\b/gi, to: "$1", modes: ["full"] },
  // make→mak (overridden by exact mehk)  time→tim  more→mor → then or→ur = mur

  // Word-final o → u
  { from: /o\b/gi,            to: "u",    modes: ["full"] }, // go→gu  so→su  do→du  no→nu
];

// ═══════════════════════════════════════════════════════════
//  BETCUIN ALPHABET REFERENCE TABLE  (for display / docs)
// ═══════════════════════════════════════════════════════════

export const BETCUIN_ALPHABET: Record<string, string> = {
  // Consonant substitutions
  "th":   "d",
  "ph":   "f",
  "ck":   "k",
  "tch":  "ch",
  "kn":   "n",
  "wr":   "r",
  "qu":   "kw",
  "wh":   "w",
  "x":    "ggs",
  "mb":   "m",

  // Vowel digraphs
  "oo":   "uu",
  "ou":   "uu",
  "ow":   "uw",
  "ew":   "ieu",
  "ee":   "ii",
  "ea":   "ii",
  "ie":   "ii",
  "oa":   "u",
  "oe":   "u",
  "ue":   "u",
  "ai":   "ei",
  "ay":   "ei",
  "ey":   "ei",
  "oi":   "ui",
  "igh":  "iig",
  "ight": "iigt",
  "ough": "uf",
  "augh": "uf",

  // Suffix transforms
  "-ing":  "-in",
  "-er":   "-ir",
  "-ers":  "-irz",
  "-or":   "-ur",
  "-est":  "-ist",
  "-ness": "-nis",
  "-ment": "-mint",
  "-tion": "-tiun",
  "-sion": "-ziun",
  "-ity":  "-iti",
  "-acy":  "-uci",
  "-ive":  "-iv",
  "-ible": "-ibl",
  "-able": "-abl",
  "-less": "-lis",
  "-lly":  "-lli",
  "-ly":   "-li",
  "-al":   "-ul",
  "-y":    "-i",
  "-s":    "-z",
};
