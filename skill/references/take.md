# Take

## Access

The repository is public: no account, token or GitHub CLI is needed. The shadcn CLI finds the present commit with `git` and reads the files from raw.githubusercontent.com, so git has to be installed and both that host and github.com within reach.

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

The commands of this skill are written with `npx`. Use the package manager of the project, which its lock file names; one the user asks for goes first:

| Lock file                    | In place of `npx`                           |
| ---------------------------- | ------------------------------------------- |
| `package-lock.json`, or none | `npx`                                       |
| `pnpm-lock.yaml`             | `pnpm dlx`                                  |
| `yarn.lock`                  | `yarn dlx`; Yarn 1 has none, so `npx` there |
| `bun.lock`, `bun.lockb`      | `bunx`                                      |

```sh
npx shadcn@latest add fang2hou/mochi/dialog fang2hou/mochi/field --yes
npx shadcn@latest add fang2hou/mochi/all --yes     # everything
npx shadcn@latest list fang2hou/mochi              # what there is
```

- What a part needs, files and npm packages, comes with it. Name all the parts you need in one command.
- **Give it time.** The files are read first and written only at the end, and a dozen parts or `all` take much longer than one. Run it in the background, and do not stop it or start a second one while nothing seems to happen.
- **When a file of the project was changed**, the CLI asks before it overwrites it, even with `--yes`, and an agent without a terminal is stuck with nothing written. Answer no to all: `yes n | npx shadcn@latest add … --yes`. New files are written, changed ones stay.
- Never add `--overwrite` to get past that question; it replaces the project's changes in every file the part brings.
- "Something went wrong" while many files are read: run the command again.
- `…/dialog#<full commit SHA>` takes a fixed state.

## Find parts through MCP

The shadcn MCP server works with this registry as it is; `components.json` needs no entry. If the agent has the server, pass `fang2hou/mochi` as the registry:

- `search_items_in_registries` with `registries: ["fang2hou/mochi"]` finds a part by its name or purpose.
- `view_items_in_registries` and `get_add_command_for_items` take `fang2hou/mochi/dialog`.

It shows neither props nor samples; those are in `references/parts/<name>.md`.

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
- **Stock shadcn parts**: `add fang2hou/mochi/shadcn-bridge --path src/mochi`, and import `shadcn-bridge.css` after the project's global sheet.
- **Next.js**: files that need it begin with `"use client"`.
