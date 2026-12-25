# ui-text

The language of the texts the parts bring (Japanese, Chinese, Korean, English): `UiTextProvider`, or `<html lang>` alone.

Not for: the texts of the app itself.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/ui-text
```

Files: `ui-text.tsx`.

## Components

- `UiTextProvider`: `language: UiLanguage`, `children: ReactNode`

Also exports: `languageOf(tag: string): UiLanguage`, `useUiLanguage(): UiLanguage`, `mergeUiText<Key extends string>( text: UiText<Key>, replaced: UiTextReplaced<NoInfer<Key>>, ): UiText<Key>`, `useUiText<Key extends string>( texts: UiTexts<Key>, replaced?: UiTextReplaced<NoInfer<Key>>, ): UiText<Key>`.

## Types

- `UiLanguage`: `"ja" | "zh" | "ko" | "en"`

## Sample

```tsx
import { UiTextProvider } from "./ui-text";

<UiTextProvider language={each}>
  <Sample />
</UiTextProvider>;
```
