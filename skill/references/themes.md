# Themes

A theme is one small sheet with the colours of `tokens.css` in other hues, for the light and the dark. No name changes, and a project without one looks as it always has.

## Choose one

| Item               | Name         | What it is                                                       | Main      | Highlight | Paper       |
| ------------------ | ------------ | ---------------------------------------------------------------- | --------- | --------- | ----------- |
| `theme-ink`        | Ink and gold | Sepia ink on warm paper, and gold for the next thing to look at. | `#3e2c18` | `#f3d07d` | warm        |
| `theme-technology` | Technology   | Clear blue on cool white.                                        | `#1a56c4` | `#a9d8f5` | cool        |
| `theme-strawberry` | Strawberry   | Strawberry red on white, and blush for what is selected.         | `#d02a47` | `#ffc0c4` | warm        |
| `theme-matcha`     | Matcha       | Deep tea green on cream, and young leaves for what is selected.  | `#4a6a24` | `#cbdc97` | warm        |
| `theme-sesame`     | Black sesame | Black and white with a breath of warmth.                         | `#262524` | `#cbc8c3` | nearly grey |

The tokens page of the site shows all of them at work. Ink and gold is what `tokens.css` has already: a page needs `theme-ink` only when it or a part of it stands beside other themes. Take the one that suits the product; when nobody has named a colour, take none.

```sh
npx shadcn@latest add fang2hou/mochi/theme-matcha
```

Import it after `tokens.css`:

```ts
import "./ui/tokens.css";
import "./ui/theme-matcha.css";
import "./ui/base.css";
```

Light and dark are chosen as before ([take](take.md)); a theme has both sides.

## Several on one page

Each sheet has a class of its own name, for `<html>` or any element: `<section class="ui-theme-strawberry">`. The class wins over what holds for the page, and what opens from a part inside (menu, select, popover, tooltip) goes along. Dialogs, drawers and toasts keep the theme of the page. Without a class the sheet imported last holds for the page, so put the class on `<html>` as soon as there are two, `ui-theme-ink` for ink and gold. A remembered choice is put there by a small script in the head, before the first paint.

## Make one

Three decisions are enough: the main colour, the highlight and the warmth of the paper, from -1 (cool) to 1 (warm). Try them on the tokens page of the site and copy the sheet, or write it here from the `tokens.css` of the project:

```sh
bun <this skill>/scripts/theme.ts --main '#1f3b57' --highlight '#f3d07d' --warmth 0.5 --tokens src/ui/tokens.css > src/theme.css
```

Import it as above. The rest follows by calculation, in OKLCH:

- Every token keeps the lightness it has in `tokens.css` and takes the hues of the theme. What could not be read then moves in lightness until letters reach a contrast of 4.5 and edges 3, on both sides. So a pale main colour comes out darker on the button than it was given.
- Danger stays red, warning orange to yellow, success green, AI blue. Each moves out of the way of the main colour and of one another. Where the main colour is a red or a green, the button that deletes goes deeper too, and warning and success step aside in lightness as far as they stay readable.
- Beside a red main colour or highlight, information (`Notice tone="accent"`, the badge in the same tone) goes back to the paper and the grounds of danger get stronger. With a red main colour the days off in a calendar are a quieter ink instead of red.
- The main colour paints the main button, links and what is chosen; the highlight is only ever a ground. It may be a neighbour of the main colour or its opposite. A pale, clear one looks best.

A theme does not take over the work of the signs. What deletes has its icon and its word in every theme, and so has every state: about one man in twelve cannot tell some of the hues apart, and beside a red main colour nobody is helped by a second red alone.

Do not change single colours in the written sheet. To correct one, set it in the project's own sheet after it ([change](change.md)), on both sides, and measure its pairs. After an update of `tokens.css` write the sheet again.
