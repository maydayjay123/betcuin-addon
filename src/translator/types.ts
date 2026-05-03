export type Strength = "soft" | "medium" | "full";
export type Preset = "standard" | "whitepaper" | "shitpost" | "schizo";

export interface TranslatorConfig {
  strength: Strength;
  preset: Preset;
  preserveCapitalization: boolean;
  skipShortWords: boolean;
}

export interface ExactRule {
  from: string;
  to: string;
  modes?: Strength[];
}

export interface PhraseRule {
  from: string;
  to: string;
  modes?: Strength[];
}

export interface PatternRule {
  from: RegExp;
  to: string;
  modes?: Strength[];
}

export const DEFAULT_CONFIG: TranslatorConfig = {
  strength: "medium",
  preset: "standard",
  preserveCapitalization: true,
  skipShortWords: false,
};
