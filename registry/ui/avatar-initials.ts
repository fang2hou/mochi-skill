const eastAsian =
  /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;

const lengthOf = (text: string) => [...text].length;

export function shortNameOf(name: string): string {
  const words = name.trim().split(/\s+/u);
  const first = words[0] ?? "";
  if (eastAsian.test(first))
    return lengthOf(first) === 1 ? words.join("") : first;
  const last = words.length > 1 ? (words.at(-1) ?? "") : "";
  return `${[...first][0] ?? ""}${[...last][0] ?? ""}`.toUpperCase();
}

export function needsTag(text: string): boolean {
  return eastAsian.test(text) || lengthOf(text) > 2;
}
