import {
  createContext,
  use,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type UiLanguage = "ja" | "zh" | "en";

export type UiTexts<Text extends Record<string, string>> = Readonly<
  Record<UiLanguage, Readonly<Text>>
>;

const fallbackLanguage: UiLanguage = "ja";

const UiLanguageContext = createContext<UiLanguage | undefined>(undefined);

export function languageOf(tag: string): UiLanguage {
  const primary = tag.trim().toLowerCase().split(/[-_]/)[0];
  return primary === "ja" || primary === "zh" || primary === "en"
    ? primary
    : fallbackLanguage;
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

export function mergeUiText<Text extends Record<string, string>>(
  text: Readonly<Text>,
  replaced: Readonly<Partial<Record<keyof Text, string | undefined>>>,
): Readonly<Text> {
  const merged: Record<string, string> = { ...text };
  for (const [key, value] of Object.entries(replaced))
    if (typeof value === "string") merged[key] = value;
  return merged as Text;
}

export function useUiText<Text extends Record<string, string>>(
  texts: UiTexts<Text>,
  replaced?: Readonly<Partial<Record<keyof Text, string | undefined>>>,
): Readonly<Text> {
  const text = texts[useUiLanguage()];
  return replaced === undefined ? text : mergeUiText(text, replaced);
}
