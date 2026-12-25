export type UiLanguage = "ja" | "zh" | "ko" | "en";

// Traditional Chinese is optional: without it `zh-TW` reads the Simplified text.
export type ByLanguage<Text> = Readonly<Record<UiLanguage, Text>> & {
  readonly "zh-Hant"?: Text;
};

const languages: readonly UiLanguage[] = ["ja", "zh", "ko", "en"];

const locales = new Map<string, string>();

function knownLocale(tag: string): string {
  if (tag === "") return "ja";
  try {
    return Intl.DateTimeFormat.supportedLocalesOf(tag)[0] ?? "en";
  } catch {
    return "en";
  }
}

// `Intl` throws on a malformed tag and answers an unknown one in the language of the machine,
// which differs between server and browser; both become English here.
export function localeOf(tag: string): string {
  const known = locales.get(tag);
  if (known !== undefined) return known;
  const locale = knownLocale(tag.trim().replaceAll("_", "-"));
  locales.set(tag, locale);
  return locale;
}

export function languageOf(tag: string): UiLanguage {
  const primary = localeOf(tag).split("-")[0];
  return languages.find((language) => language === primary) ?? "en";
}

// Whether the parts bring words of their own for the locale, not the English ones in their place.
export function hasOwnWords(tag: string): boolean {
  return localeOf(tag).split("-")[0] === languageOf(tag);
}

export function textIn<Text>(texts: ByLanguage<Text>, tag: string): Text {
  const language = languageOf(tag);
  const traditional = texts["zh-Hant"];
  return language === "zh" &&
    traditional !== undefined &&
    new Intl.Locale(localeOf(tag)).maximize().script === "Hant"
    ? traditional
    : texts[language];
}
