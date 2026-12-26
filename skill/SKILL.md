---
name: mochi
description: Builds, changes and reviews React interfaces with mochi, a design system of React 19 components on Base UI with plain CSS, installed as source files through the shadcn CLI. Use when a project has a folder with mochi's tokens.css and ui- classes, when somebody asks for mochi, for a page or a control in its look, for a change to an installed part, for a later version of one, or for a review of interface code against the design.
compatibility: Needs bun and git, and a way to github.com and raw.githubusercontent.com.
---

# mochi

mochi gives a project the source of its parts, not a package: the files land in one folder of the project and belong to it. What it is worth having for is the feel, and most of that is lost by small things done by hand beside the parts.

## Which page to read

| The task                                       | Read                                                            |
| ---------------------------------------------- | --------------------------------------------------------------- |
| Build a page, a form, a dialog                 | [pick](references/pick.md), then [design](references/design.md) |
| Put mochi into a project, or add a part        | [take](references/take.md)                                      |
| Change how a part looks or works; update parts | [change](references/change.md)                                  |
| Choose a colour theme or make one              | [themes](references/themes.md)                                  |
| Write any CSS or markup beside the parts       | [design](references/design.md)                                  |
| Judge a diff or a page                         | [review](references/review.md)                                  |

The props, the command and a sample of each part are in `references/parts/<name>.md`. The commands are written with `npx`; use the package manager of the project, as its lock file says (`references/take.md`). Read the page of a part before you use it; do not guess its props.

## The way of working

1. Find the parts folder: the one whose `tokens.css` has `--squircle-extent`. None means the project is not set up; see [take](references/take.md).
2. Pick a part for each need. Write your own markup only for what no part covers, and then with the tokens.
3. Add what is missing, and import from that folder.
4. Run the program that finds what can be found in source. The path is the one of this skill:

   ```sh
   bun <this skill>/scripts/review.ts src
   ```

5. Look at the page in a browser: at rest, hover, focus by keyboard, open, empty, long text, a narrow window. Source alone does not show the look.

## Always

- One `primary` button in a view. Everything else is quieter.
- Colours, radii, shadows, sizes and durations are tokens. A value written by hand is a mistake, or a missing token to name in your answer.
- Never a dot, slash or bar between things that stand side by side (`10分 · 佐藤`). Use `Facts`, a badge, a column or space.
- Everything that scrolls is a `ScrollArea`.
- Nothing jumps: a label that changes keeps its width, and work shows inside the button that started it.
- Text is written in the language of the product, not of this conversation; `lang` is set on `<html>`.
