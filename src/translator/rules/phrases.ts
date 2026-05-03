import type { PhraseRule } from "../types";

export const phraseRules: PhraseRule[] = [
  // Core Betcuin whitepaper phrases
  { from: "peer-to-peer", to: "piir-tu-piir", modes: ["medium", "full"] },
  { from: "peer to peer", to: "piir-tu-piir", modes: ["medium", "full"] },
  { from: "proof of work", to: "pruuf-uf-wurk", modes: ["medium", "full"] },
  { from: "proof-of-work", to: "pruuf-uf-wurk", modes: ["medium", "full"] },
  { from: "electronic cash", to: "electrunic cahhs", modes: ["full"] },
  { from: "double spending", to: "duubl-spendin", modes: ["medium", "full"] },
  { from: "double-spending", to: "duubl-spendin", modes: ["medium", "full"] },
  { from: "double spend", to: "duubl-spend", modes: ["medium", "full"] },
  { from: "timestamp server", to: "timstemps servur", modes: ["full"] },
  { from: "digital signatures", to: "digitel sighneturz", modes: ["full"] },
  { from: "digital signature", to: "digitel sighnetur", modes: ["full"] },
  { from: "public key", to: "publik kei", modes: ["full"] },
  { from: "private key", to: "privat kei", modes: ["full"] },
  { from: "merkle tree", to: "merkl trii", modes: ["full"] },
  { from: "hash rate", to: "hesh rate", modes: ["medium", "full"] },
  { from: "block chain", to: "bluc chein", modes: ["full"] },
  { from: "blockchain", to: "bluc chein", modes: ["full"] },
  { from: "financial institution", to: "finencial istotutiun", modes: ["full"] },
  { from: "trusted third party", to: "trustid third parti", modes: ["full"] },
  { from: "cpu power", to: "cpu puwer", modes: ["medium", "full"] },
  { from: "honest nodes", to: "hunest nudes", modes: ["medium", "full"] },
  { from: "longest chain", to: "lungest chein", modes: ["medium", "full"] },
];
