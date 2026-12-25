import {
  createContext,
  createElement,
  type PropsWithChildren,
  startTransition,
  use,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { afterPaint } from "./loading";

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

const starting = startingLanguage();

function show(language: Language) {
  document.documentElement.lang = documentTags[language];
  const address = new URL(location.href);
  address.searchParams.set(addressKey, language);
  history.replaceState(history.state, "", address);
}

show(starting);

function remember(language: Language) {
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // Without storage the address still carries the choice.
  }
}

const LanguageContext = createContext(starting);

interface LanguageChoice {
  // The one that was chosen last; the page may still be on its way to it.
  readonly chosen: Language;
  readonly choose: (language: Language) => void;
}

const ChoiceContext = createContext<LanguageChoice>({
  chosen: starting,
  choose: () => undefined,
});

// The page is mounted anew in another language, which takes long. So the control answers first and the page follows.
export function LanguageProvider({ children }: PropsWithChildren) {
  const [chosen, setChosen] = useState(starting);
  const [language, setLanguage] = useState(starting);
  useLayoutEffect(() => {
    show(language);
  }, [language]);
  const choice = useMemo(
    () => ({
      chosen,
      choose: (next: Language) => {
        setChosen(next);
        remember(next);
        afterPaint(() => startTransition(() => setLanguage(next)));
      },
    }),
    [chosen],
  );
  return createElement(
    ChoiceContext,
    { value: choice },
    createElement(LanguageContext, { value: language }, children),
  );
}

export const useLanguageChoice = (): LanguageChoice => use(ChoiceContext);

export const useLanguage = (): Language => use(LanguageContext);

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
