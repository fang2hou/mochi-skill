import { installCommand } from "./brand";
import { type Preset, presetNames, presets } from "./theme-presets";

const warmthOf = (warmth: number) =>
  warmth < -0.1 ? "cool" : warmth > 0.4 ? "warm" : "nearly grey";

const row = (name: string, { title, about, decisions }: Preset) =>
  `| \`theme-${name}\` | ${title} | ${about} | \`${decisions.main}\` | \`${decisions.highlight ?? decisions.main}\` | ${warmthOf(decisions.warmth)} |`;

// The page of the skill on themes; its table comes from the presets.
export const themePage = () => `# Themes

A theme is one small sheet with the colours of \`tokens.css\` in other hues, for the light and the dark. No name changes, and a project without one looks as it always has.

## Choose one

| Item | Name | What it is | Main | Highlight | Paper |
| ---- | ---- | ---------- | ---- | --------- | ----- |
${presetNames.map((name) => row(name, presets[name])).join("\n")}

The tokens page of the site shows all of them at work. Ink and gold is what \`tokens.css\` has already: a page needs \`theme-ink\` only when it or a part of it stands beside other themes. Take the one that suits the product; when nobody has named a colour, take none.

\`\`\`sh
${installCommand("npm", "theme-matcha")}
\`\`\`

Import it after \`tokens.css\`:

\`\`\`ts
import "./ui/tokens.css";
import "./ui/theme-matcha.css";
import "./ui/base.css";
\`\`\`

Light and dark are chosen as before ([take](take.md)); a theme has both sides.

## Several on one page

Each sheet has a class of its own name, for \`<html>\` or any element: \`<section class="ui-theme-strawberry">\`. The class wins over what holds for the page, and what opens from a part inside (menu, select, popover, tooltip) goes along. Dialogs, drawers and toasts keep the theme of the page. Without a class the sheet imported last holds for the page, so put the class on \`<html>\` as soon as there are two, \`ui-theme-ink\` for ink and gold. A remembered choice is put there by a small script in the head, before the first paint.

## Make one

Three decisions are enough: the main colour, the highlight and the warmth of the paper, from -1 (cool) to 1 (warm). Try them on the tokens page of the site and copy the sheet, or write it here from the \`tokens.css\` of the project:

\`\`\`sh
bun <this skill>/scripts/theme.ts --main '#1f3b57' --highlight '#f3d07d' --warmth 0.5 --tokens src/ui/tokens.css > src/theme.css
\`\`\`

Import it as above. The rest follows by calculation, in OKLCH:

- Every token keeps the lightness it has in \`tokens.css\` and takes the hues of the theme. What could not be read then moves in lightness until letters reach a contrast of 4.5 and edges 3, on both sides. So a pale main colour comes out darker on the button than it was given.
- Danger stays red, warning orange to yellow, success green, AI blue. Each moves out of the way of the main colour and of one another. Where the main colour is a red or a green, the button that deletes goes deeper too, and warning and success step aside in lightness as far as they stay readable.
- Beside a red main colour or highlight, information (\`Notice tone="accent"\`, the badge in the same tone) goes back to the paper and the grounds of danger get stronger. With a red main colour the days off in a calendar are a quieter ink instead of red.
- The main colour paints the main button, links and what is chosen; the highlight is only ever a ground. It may be a neighbour of the main colour or its opposite. A pale, clear one looks best.

A theme does not take over the work of the signs. What deletes has its icon and its word in every theme, and so has every state: about one man in twelve cannot tell some of the hues apart, and beside a red main colour nobody is helped by a second red alone.

Do not change single colours in the written sheet. To correct one, set it in the project's own sheet after it ([change](change.md)), on both sides, and measure its pairs. After an update of \`tokens.css\` write the sheet again.
`;
