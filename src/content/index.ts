import { bn } from "./bn";
import { en } from "./en";
import type { Content, Locale } from "./types";

export { en } from "./en";
export { bn } from "./bn";

export const locales = ["en", "bn"] as const;
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "ncw-locale";
export const LOCALE_PROMPT_KEY = "ncw-locale-prompt-seen";

export const content: Record<Locale, Content> = { en, bn };

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "bn";
}

export function getContent(locale: Locale): Content {
  return content[locale];
}

export type {
  ClientReviewItem,
  ClientStoryItem,
  Content,
  FaqItem,
  ImageTextItem,
  Locale,
  NavItem,
  PolicySection,
  SectionCopy,
  TextItem,
  TitleParts,
} from "./types";
