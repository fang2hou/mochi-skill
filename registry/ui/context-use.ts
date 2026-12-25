import { type ByLanguage, localeOf, textIn } from "./locale";

export type ContextLevel = "enough" | "low" | "full";

export const shareOfContext = (used: number, limit: number): number =>
  limit <= 0 ? 0 : Math.min(1, Math.max(0, used / limit));

export function contextLevelOf(share: number): ContextLevel {
  if (share >= 0.95) return "full";
  return share >= 0.8 ? "low" : "enough";
}

// 84,000 is 8.4万 in Japanese and Chinese, 84K in English.
export const formatAmount = (amount: number, locale: string): string =>
  new Intl.NumberFormat(localeOf(locale), {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(amount);

const usedOf: ByLanguage<(used: string, limit: string) => string> = {
  ja: (used, limit) => `${limit}のうち${used}を使用`,
  zh: (used, limit) => `已用 ${used}，共 ${limit}`,
  "zh-Hant": (used, limit) => `已用 ${used}，共 ${limit}`,
  ko: (used, limit) => `${limit} 중 ${used} 사용`,
  en: (used, limit) => `${used} of ${limit} used`,
};

export const usedText = (used: number, limit: number, locale: string): string =>
  textIn(usedOf, locale)(
    formatAmount(used, locale),
    formatAmount(limit, locale),
  );
