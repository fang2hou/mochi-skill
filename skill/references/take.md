# Take

## Access

The repository is private and the shadcn CLI reads it through the GitHub CLI. `gh auth status` has to show an account with access to `fang2hou/mochi-skill`; if it does not, ask the person to run `gh auth login`. Do not look for another way in.

## First set-up

1. The project has React 19 and a bundler that takes CSS imports (Vite, Next.js).
2. `components.json` in the root of the project. Write it by hand; `shadcn init` insists on Tailwind. `aliases.ui` is the folder of the parts:

   ```json
   {
     "$schema": "https://ui.shadcn.com/schema.json",
     "style": "new-york",
     "rsc": false,
     "tsx": true,
     "tailwind": {
       "config": "",
       "css": "",
       "baseColor": "neutral",
       "cssVariables": true
     },
     "aliases": {
       "components": "src/ui",
       "ui": "src/ui",
       "lib": "src/ui",
       "hooks": "src/ui",
       "utils": "src/ui/utils"
     }
   }
   ```

   A project that already uses stock shadcn keeps its `components.json`; add `--path src/mochi` to every command instead.

3. Add the first parts (below). The theme comes with any part.
4. Import the theme once, before everything else, in the entry file; after Tailwind's sheet if there is one:

   ```ts
   import "./ui/tokens.css";
   import "./ui/base.css";
   ```

   Each part imports its own sheet.

5. Give the page its height, or `Page` has none: `#root { height: 100%; }`. The body does not scroll; a `ScrollArea` does.
6. Set the language: `<html lang="ja">`. The parts bring their own texts in Japanese, Chinese, Korean and English and follow it. Dates and calendars follow any tag, region included (`en-GB`, `fr`, `zh-TW`); the words of the parts are English in every other language. Under server rendering put `UiTextProvider` around the app too.

## Add parts

```sh
bunx shadcn@latest add fang2hou/mochi-skill/dialog fang2hou/mochi-skill/field --yes
bunx shadcn@latest add fang2hou/mochi-skill/all --yes     # everything
bunx shadcn@latest list fang2hou/mochi-skill              # what there is
```

- What a part needs, files and npm packages, comes with it. Name all the parts you need in one command.
- **Give it time.** The files are read one after another and written only at the end: about ten seconds for one part, two to three minutes for a dozen or for `all`. Run it in the background, and do not stop it or start a second one while nothing seems to happen.
- **When a file of the project was changed**, the CLI asks before it overwrites it, even with `--yes`, and an agent without a terminal is stuck with nothing written. Answer no to all: `yes n | bunx shadcn@latest add … --yes`. New files are written, changed ones stay.
- Never add `--overwrite` to get past that question; it replaces the project's changes in every file the part brings.
- "Something went wrong" while many files are read: run the command again.
- `…/dialog#<full commit SHA>` takes a fixed state.

## Fonts

Take only the languages the product shows. Without them the system font of the language is used.

| Language           | Item       | Import beside the theme | Size                                 |
| ------------------ | ---------- | ----------------------- | ------------------------------------ |
| Japanese, English  | `fonts`    | `fonts.css`             | 2 MB                                 |
| Simplified Chinese | `fonts-zh` | `fonts-zh.css`          | 18 MB on the server, loaded in parts |
| Korean             | `fonts-ko` | `fonts-ko.css`          | 3 MB on the server, loaded in parts  |

The font files are binary and the CLI carries text only: after adding the item, **run the commands it prints**; they fill `public/fonts`. Then text in another language than the page needs its own `lang`: `<span lang="zh">李晓明</span>`.

## Light and dark

A project is light until it says otherwise, so taking the theme changes nothing.

- **Follow the system**: `:root { color-scheme: light dark; }` in a sheet of the project, and `<meta name="color-scheme" content="light dark" />` in the head, so that nothing flashes before the sheets arrive.
- **Choose**: the class `dark` or `light` on `<html>`, or on any element, for it and everything inside. The class wins over the system. A remembered choice is put on `<html>` by a small script in the head, before the first paint.

What opens from a part (menu, select, popover, tooltip) takes the side of that part. Dialogs, drawers and toasts take the side of the page.

Rules of the project need nothing more as long as they paint with tokens. A colour of its own is written `light-dark(<light>, <dark>)`. Browsers know it since Chrome 123, Firefox 120 and Safari 17.5; for older ones the build has to translate it, as Vite does by default.

## Beside other things

- **Tailwind v4**: utilities override the parts, `<Button className="w-48" />`. Some token names are Tailwind's too (`--text-sm` is 13px here); import the theme later so that ours hold. Its `dark:` follows the system only; where the project sets the class, add `@custom-variant dark (&:where(.dark, .dark *));` to its sheet. `bg-[var(--color-…)]` turns by itself.
- **Stock shadcn parts**: `add fang2hou/mochi-skill/shadcn-bridge --path src/mochi`, and import `shadcn-bridge.css` after the project's global sheet.
- **Next.js**: files that need it begin with `"use client"`.
