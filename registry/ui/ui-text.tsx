"use client";

import {
  createContext,
  use,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  type ByLanguage,
  languageOf,
  localeOf,
  textIn,
  type UiLanguage,
} from "./locale";

export { languageOf } from "./locale";
export type { UiLanguage } from "./locale";

export type UiText<Key extends string> = Readonly<Record<Key, string>>;

export type UiTexts<Key extends string> = ByLanguage<UiText<Key>>;

export type UiTextReplaced<Key extends string> = Readonly<
  Partial<Record<Key, string | undefined>>
>;

const UiLocaleContext = createContext<string | undefined>(undefined);

function subscribeToDocumentLanguage(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  return () => observer.disconnect();
}

const documentTag = () => document.documentElement.lang;
const serverTag = () => "";

interface UiTextProviderProps {
  // Any language tag, such as "ja", "en-GB" or "zh-TW".
  readonly language: string;
  readonly children: ReactNode;
}

export function UiTextProvider({ language, children }: UiTextProviderProps) {
  return <UiLocaleContext value={language}>{children}</UiLocaleContext>;
}

// The locale of the dates: the one given, that of the provider, or that of the page.
export function useUiLocale(given?: string): string {
  const provided = use(UiLocaleContext);
  const fromDocument = useSyncExternalStore(
    subscribeToDocumentLanguage,
    documentTag,
    serverTag,
  );
  return localeOf(given ?? provided ?? fromDocument);
}

// The language of the words, one of the four a part brings; any other locale reads English.
export function useUiLanguage(): UiLanguage {
  return languageOf(useUiLocale());
}

export function mergeUiText<Key extends string>(
  text: UiText<Key>,
  replaced: UiTextReplaced<NoInfer<Key>>,
): UiText<Key> {
  const merged: Record<string, string> = { ...text };
  for (const [key, value] of Object.entries(replaced))
    if (typeof value === "string") merged[key] = value;
  return merged as UiText<Key>;
}

export function useUiText<Key extends string>(
  texts: UiTexts<Key>,
  replaced?: UiTextReplaced<NoInfer<Key>>,
  locale?: string,
): UiText<Key> {
  const text = textIn(texts, useUiLocale(locale));
  return replaced === undefined ? text : mergeUiText(text, replaced);
}
