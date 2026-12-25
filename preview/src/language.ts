import { useSyncExternalStore } from "react";

export const languages = ["ja", "zh", "en"] as const;

export type Language = (typeof languages)[number];

export type Texts<Text> = Readonly<Record<Language, Text>>;

export const languageNames: Texts<string> = {
  ja: "日本語",
  zh: "中文",
  en: "English",
};

const documentTags: Texts<string> = { ja: "ja", zh: "zh", en: "en" };

const storageKey = "preview-language";
const addressKey = "lang";

const isLanguage = (value: string | null | undefined): value is Language =>
  languages.some((language) => language === value);

export function languageOfBrowser(
  preferred: readonly string[],
): Language | undefined {
  for (const tag of preferred) {
    const primary = tag.toLowerCase().split("-")[0];
    if (isLanguage(primary)) return primary;
  }
  return undefined;
}

function remembered(): string | null {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function startingLanguage(): Language {
  const inAddress = new URLSearchParams(location.search).get(addressKey);
  if (isLanguage(inAddress)) return inAddress;
  const stored = remembered();
  if (isLanguage(stored)) return stored;
  return languageOfBrowser(navigator.languages) ?? "ja";
}

let current: Language = startingLanguage();
const listeners = new Set<() => void>();

function show(language: Language) {
  document.documentElement.lang = documentTags[language];
  const address = new URL(location.href);
  address.searchParams.set(addressKey, language);
  history.replaceState(history.state, "", address);
}

show(current);

export function setLanguage(language: Language) {
  if (language === current) return;
  current = language;
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // Without storage the address still carries the choice.
  }
  show(language);
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useLanguage(): Language {
  return useSyncExternalStore(subscribe, () => current);
}

// The shape comes from the Japanese text, so a key missing in another language does not compile.
export function defineTexts<Text>(texts: {
  readonly ja: Text;
  readonly zh: NoInfer<Text>;
  readonly en: NoInfer<Text>;
}): Texts<Text> {
  return texts;
}

export function useTexts<Text>(texts: Texts<Text>): Text {
  return texts[useLanguage()];
}
