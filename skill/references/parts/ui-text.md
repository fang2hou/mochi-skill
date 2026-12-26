# ui-text

The language of the texts the parts bring (Japanese, Chinese, Korean, English; any other reads English) and the locale of the dates: `UiTextProvider`, or `<html lang>` alone.

Not for: the texts of the app itself.

```sh
bunx shadcn@latest add fang2hou/mochi/ui-text
```

Files: `ui-text.tsx`. Comes with: `locale`.

## Components

- `UiTextProvider`: `language: string`, `children: ReactNode`
  - `language`: Any language tag, such as "ja", "en-GB" or "zh-TW".

Also exports: `useUiLocale(given?: string): string`, `useUiLanguage(): UiLanguage`, `mergeUiText<Key extends string>( text: UiText<Key>, replaced: UiTextReplaced<NoInfer<Key>>, ): UiText<Key>`, `useUiText<Key extends string>( texts: UiTexts<Key>, replaced?: UiTextReplaced<NoInfer<Key>>, locale?: string, ): UiText<Key>`.

## Sample

```tsx
import { UiTextProvider } from "./ui-text";

<UiTextProvider language="ja">
  <div
    lang="ja"
    style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
  >
    <Sample />
  </div>
</UiTextProvider>;
```
