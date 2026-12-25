"use client";

import {
  createContext,
  use,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type UiLanguage = "ja" | "zh" | "ko" | "en";

export type UiText<Key extends string> = Readonly<Record<Key, string>>;

export type UiTexts<Key extends string> = Readonly<
  Record<UiLanguage, UiText<Key>>
>;

export type UiTextReplaced<Key extends string> = Readonly<
  Partial<Record<Key, string | undefined>>
>;

const languages: readonly UiLanguage[] = ["ja", "zh", "ko", "en"];

const fallbackLanguage: UiLanguage = "ja";

const UiLanguageContext = createContext<UiLanguage | undefined>(undefined);

export function languageOf(tag: string): UiLanguage {
  const primary = tag.trim().toLowerCase().split(/[-_]/)[0];
  return languages.find((language) => language === primary) ?? fallbackLanguage;
}

function subscribeToDocumentLanguage(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  return () => observer.disconnect();
}

const documentLanguage = () => languageOf(document.documentElement.lang);
const serverLanguage = () => fallbackLanguage;

interface UiTextProviderProps {
  readonly language: UiLanguage;
  readonly children: ReactNode;
}

export function UiTextProvider({ language, children }: UiTextProviderProps) {
  return <UiLanguageContext value={language}>{children}</UiLanguageContext>;
}

export function useUiLanguage(): UiLanguage {
  const provided = use(UiLanguageContext);
  const fromDocument = useSyncExternalStore(
    subscribeToDocumentLanguage,
    documentLanguage,
    serverLanguage,
  );
  return provided ?? fromDocument;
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
): UiText<Key> {
  const text = texts[useUiLanguage()];
  return replaced === undefined ? text : mergeUiText(text, replaced);
}
