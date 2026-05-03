// Betcuin → English reverse translation
// Dictionary covers known words; pattern fallback handles the rest.

const REVERSE_PHRASES: [string, string][] = [
  ["piir-tu-piir",          "peer-to-peer"],
  ["bluhc chein",           "blockchain"],
  ["pruuf-uf-wurk",         "proof-of-work"],
  ["duubl spedn",           "double spend"],
  ["duubl-spendin",         "double-spending"],
  ["timstemps servir",      "timestamp server"],
  ["digitul sehgneturz",    "digital signatures"],
  ["digitul sehgnetur",     "digital signature"],
  ["pubblihc ki",           "public key"],
  ["privet ki",             "private key"],
  ["merkl trii",            "merkle tree"],
  ["finenshul istotutiun",  "financial institution"],
  ["trustid third parti",   "trusted third party"],
  ["hunest nodz",           "honest nodes"],
  ["lungest chein",         "longest chain"],
  ["luw prucesin fiiz",     "low processing fees"],
  ["whote papur",           "whitepaper"],
];

const REVERSE_WORDS: Record<string, string> = {
  // ── Function words ────────────────────────────────────────
  de:       "the",
  dis:      "this",
  dat:      "that",
  dem:      "them",
  deir:     "their",
  der:      "there",
  tru:      "through",
  wid:      "with",
  widuut:   "without",
  iz:       "is",
  ar:       "are",
  wuz:      "was",
  adn:      "and",
  butt:     "but",
  nut:      "not",
  cna:      "can",
  uf:       "of",
  tu:       "to",
  fur:      "for",
  ur:       "or",   // also "your" — context decides
  bi:       "be",
  in:       "in",
  un:       "on",
  et:       "at",
  al:       "all",
  sum:      "some",
  ani:      "any",
  olso:     "also",
  olueys:   "always",
  ulredi:   "already",
  unli:     "only",
  iven:     "even",
  nevah:    "never",
  bifur:    "before",
  betwin:   "between",
  abuut:    "about",
  bcous:    "because",

  // ── Question words ─────────────────────────────────────────
  wat:      "what",
  wen:      "when",
  wer:      "where",
  witch:    "which",
  huu:      "who",
  huw:      "how",

  // ── Pronouns ───────────────────────────────────────────────
  u:        "you",
  urslef:   "yourself",
  wii:      "we",
  dei:      "they",
  it:       "it",
  its:      "its",
  ivriun:   "everyone",
  nubudi:   "nobody",
  sumuun:   "someone",
  eniun:    "anyone",

  // ── Common verbs ───────────────────────────────────────────
  hev:      "have",
  frum:     "from",
  kwon:     "know",
  kwonz:    "knows",
  kwonin:   "knowing",
  us:       "use",
  usd:      "used",
  usin:     "using",
  sii:      "see",
  kiip:     "keep",
  bui:      "buy",
  mehk:     "make",
  mehkd:    "made",
  mehkin:   "making",
  guht:     "get",
  niid:     "need",
  suppurt:  "support",
  pruvid:   "provide",
  prutehk:  "protect",
  virifi:   "verify",
  virifid:  "verified",
  virifiz:  "verifies",
  risiv:    "receive",
  risivd:   "received",
  stur:     "store",
  cunfirm:  "confirm",
  chuuz:    "choose",
  chuuzin:  "choosing",
  stert:    "start",
  sterted:  "started",
  fihnd:    "find",

  // ── Common adjectives ──────────────────────────────────────
  nieu:     "new",
  hiig:     "high",
  luw:      "low",
  ful:      "full",
  frii:     "free",
  hunest:   "honest",
  sicur:    "secure",

  // ── Crypto / network nouns ─────────────────────────────────
  piir:     "peer",
  piirz:    "peers",
  bluhc:    "block",
  bluhcz:   "blocks",
  nod:      "node",
  nodz:     "nodes",
  chein:    "chain",
  cheinz:   "chains",
  wurk:     "work",
  wurkin:   "working",
  cuin:     "coin",
  cuinz:    "coins",
  ki:       "key",
  kiz:      "keys",
  monei:    "money",
  hehs:     "hash",
  hehsiz:   "hashes",
  hehsin:   "hashing",
  hehsd:    "hashed",
  pruuf:    "proof",
  trusst:   "trust",
  trustid:  "trusted",
  uwnir:    "owner",
  uwnirz:   "owners",
  sednir:   "sender",
  risivir:  "receiver",
  recipiunt:"recipient",
  attakkir: "attacker",
  attakkirz:"attackers",
  cumuniti: "community",
  privuci:  "privacy",
  belens:   "balance",
  amuunt:   "amount",

  // ── Crypto terms (full preset) ─────────────────────────────
  niitwurk:       "network",
  niitwurkz:      "networks",
  electrunic:     "electronic",
  sistim:         "system",
  paiment:        "payment",
  paimentz:       "payments",
  trenzectiun:    "transaction",
  trenzectiunz:   "transactions",
  sehgnetur:      "signature",
  timstemps:      "timestamp",
  digitul:        "digital",
  cumputir:       "computer",
  cumputirz:      "computers",
  finenshul:      "financial",
  istotutiun:     "institution",
  istotutiunz:    "institutions",
  pubblihc:       "public",
  privet:         "private",
  criptugrefi:    "cryptography",
  cumplit:        "complete",
  cumplitli:      "completely",
  inchuntiv:      "incentive",
  inchuntivz:     "incentives",
  previuus:       "previous",
  majuriti:       "majority",
  lungest:        "longest",
  burdcast:       "broadcast",
  burdcastin:     "broadcasting",
  eggssehpt:      "accept",
  eggssehpts:     "accepts",
  eggssehptid:    "accepted",
  spint:          "spent",
  spedn:          "spending",
  intruductiun:   "introduction",
  cunclusiun:     "conclusion",
  calculotiun:    "calculation",
  calculotiunz:   "calculations",
  prubabiliti:    "probability",
  eggspunentiulli:"exponentially",
  eggsist:        "exist",
  eggsistz:       "exists",
  eggschange:     "exchange",
  trensfer:       "transfer",
  trensfurz:      "transfers",
  incriase:       "increase",
  difficulti:     "difficulty",
  uutput:         "output",
  uutputz:        "outputs",
  inn:            "input",
  innz:           "inputs",
  simpl:          "simple",
  simpli:         "simply",
  intrinit:       "internet",
  messege:        "message",
  messeges:       "messages",
  curryanci:      "currency",
  irivuhrsibl:    "irreversible",
  "whote papur":  "whitepaper",
  minir:          "miner",
  minirz:         "miners",
  minin:          "mining",
  usir:           "user",
  usirz:          "users",
  develupir:      "developer",
  develupimint:   "development",
  innuvatiun:     "innovation",
  innuvetif:      "innovative",
  dunatiun:       "donation",
  dunatiunz:      "donations",
  dunat:          "donate",
  wellehtt:       "wallet",
  wellehttiz:     "wallets",
  sicuriti:       "security",
  adris:          "address",
  resuursez:      "resources",
  vucabuleri:     "vocabulary",
  pipl:           "people",
  riwurd:         "reward",
  riwurdz:        "rewards",
  duubl:          "double",
  ricurd:         "record",
  ricurdz:        "records",
  cunfirmatiun:   "confirmation",
  prutucuhl:      "protocol",
  runnin:         "running",
  spisifihc:      "specific",

  // ── Betcuin.org site / nav terms ───────────────────────────
  wurldwid:       "worldwide",
  pertisipite:    "participate",
  pertisipitin:   "participating",
  pertisipents:   "participants",
  innuvetiv:      "innovative",
  prucesin:       "processing",
  prucess:        "process",
  prucesses:      "processes",
  dunatez:        "donates",
  wallitz:        "wallets",
  instuntli:      "instantly",
  busisnisez:     "businesses",
  truu:           "true",
  ownirship:      "ownership",
  guvermunt:      "government",
  guvirmunt:      "government",
  reciving:       "receiving",
  pruviding:      "providing",
  pruvided:       "provided",
  relyin:         "relying",
  spred:          "spread",
  makez:          "makes",
  suund:          "sound",
  puwir:          "power",
  puwired:        "powered",
  nu:             "no",
  an:             "and",
  ov:             "of",
  suurs:          "source",
  culectiv:       "collective",
  culectiveli:    "collectively",
  tehknulogi:     "technology",
  uzez:           "uses",
  mani:           "many",
  unik:           "unique",
  amunt:          "amount",
  wilet:          "wallet",
  addris:         "address",
  publ:           "public",
  privit:         "private",
  // Shitpost / schizo
  ppl:            "people",
  smth:           "something",
  nuthin:         "nothing",
  rlly:           "really",
  jus:            "just",
  rite:           "right",
  yea:            "yeah",
  wan:            "want",
  banhk:          "bank",
  banhkz:         "banks",
};

function getCapStyle(word: string): "upper" | "title" | "lower" | "none" {
  if (word.length > 1 && word === word.toUpperCase()) return "upper";
  if (word[0] === word[0]?.toUpperCase() && word.slice(1) === word.slice(1).toLowerCase()) return "title";
  if (word === word.toLowerCase()) return "lower";
  return "none";
}

function applyCapStyle(word: string, style: "upper" | "title" | "lower" | "none"): string {
  if (style === "upper") return word.toUpperCase();
  if (style === "title") return word[0].toUpperCase() + word.slice(1).toLowerCase();
  return word.toLowerCase();
}

// Pattern-based fallback — mirrors the forward alphabet rules in reverse.
function applyReversePatterns(word: string): string {
  let w = word;

  // ── Consonant reversals ───────────────────────────────────
  w = w.replace(/ggs/g, "x");                          // eggsist → exist
  w = w.replace(/kk/g, "ck");                          // quikk → quick
  w = w.replace(/kw/g, "qu");                          // kwik → quick

  // ── Vowel cluster reversals (specific before general) ────
  w = w.replace(/iigt\b/g, "ight");                    // niigt → night
  w = w.replace(/iig/g, "igh");                        // hiig → high  (before ii→ee)
  w = w.replace(/ieu/g, "ew");                         // nieu → new  fieu → few
  w = w.replace(/ii/g, "ee");                          // fiil → feel  niid → need
  w = w.replace(/\buu/g, "ou");                        // uut → out  (word-start uu)
  w = w.replace(/uu/g, "oo");                          // chuuz → choose  duubl → double
  w = w.replace(/uw/g, "ow");                          // huw → how  shuw → show
  w = w.replace(/ei/g, "ai");                          // rein → rain  chein → chain
  w = w.replace(/ui/g, "oi");                          // juin → join  vuid → void

  // ── Suffix reversals (longest first) ─────────────────────
  w = w.replace(/tiunz\b/g, "tions");                  // activatiunz → activations
  w = w.replace(/tiun\b/g, "tion");                    // activatiun → activation
  w = w.replace(/ziun\b/g, "sion");                    // verziun → version
  w = w.replace(/itis\b/g, "ities");
  w = w.replace(/iti\b/g, "ity");                      // abiliti → ability
  w = w.replace(/ilis\b/g, "ilies");
  w = w.replace(/ili\b/g, "ily");                      // easili → easily
  w = w.replace(/uci\b/g, "acy");                      // privuci → privacy
  w = w.replace(/nis\b/g, "ness");                     // darknis → darkness
  w = w.replace(/mint\b/g, "ment");                    // develupimint → development
  w = w.replace(/lis\b/g, "less");                     // uselis → useless
  w = w.replace(/ibl\b/g, "ible");                     // possibl → possible
  w = w.replace(/abl\b/g, "able");                     // availabl → available
  w = w.replace(/ist\b/g, "est");                      // fastist → fastest
  w = w.replace(/iv\b/g, "ive");                       // activ → active
  w = w.replace(/irz\b/g, "ers");                      // minirz → miners
  w = w.replace(/ir\b/g, "er");                        // minir → miner
  w = w.replace(/ur\b/g, "or");                        // mejur → major
  w = w.replace(/ul\b/g, "al");                        // genrul → general
  w = w.replace(/lli\b/g, "lly");                      // usulli → usually
  w = w.replace(/li\b/g, "ly");                        // quickli → quickly
  w = w.replace(/in\b/g, "ing");                       // minin → mining
  w = w.replace(/izi\b/g, "ize");
  w = w.replace(/i\b/g, "y");                          // readi → ready  mani → many

  // ── Plural z → s ─────────────────────────────────────────
  w = w.replace(/([bcdfghjklmnpqrtvw])z\b/g, "$1s");   // eventz → events

  // ── Word-final u → o (reverses full o→u) ─────────────────
  w = w.replace(/\b([bcdfghjklmnpqrstvwyz])u\b/g, "$1o"); // gu→go  su→so

  return w;
}

export function reverseTranslate(input: string): string {
  // Step 1: phrase replacements (longest first)
  let text = input;
  for (const [betcuin, english] of REVERSE_PHRASES) {
    const escaped = betcuin.replace(/[-]/g, "\\-");
    const regex = new RegExp(escaped, "gi");
    text = text.replace(regex, (match) => applyCapStyle(english, getCapStyle(match)));
  }

  // Step 2: word-by-word dictionary lookup + pattern fallback
  const tokens = text.split(/(\s+|[^\w'-]+)/);
  return tokens
    .map((token) => {
      if (!token || /^\s+$/.test(token) || /^[^\w'-]+$/.test(token)) return token;
      const lower = token.toLowerCase();
      const cap = getCapStyle(token);

      // Exact dictionary match
      if (REVERSE_WORDS[lower] !== undefined) {
        return applyCapStyle(REVERSE_WORDS[lower], cap);
      }

      // Pattern-based fallback for unknown words
      const patterned = applyReversePatterns(lower);
      if (patterned !== lower) {
        return applyCapStyle(patterned, cap);
      }

      return token;
    })
    .join("");
}
