# mochi

**See every part at work: <https://mochi.fang2hou.com/>**

A component library and design system of its own: React 19 components on [Base UI](https://base-ui.com), plain CSS, distributed the shadcn way. A project runs one command, gets the source files into one folder, and may change them.

What it is for is the feel: squircle corners that stay parallel, optical icon sizes, motion that never snaps, no layout shift, calm warm surfaces.

- The preview shows every part with samples, code and props, and the tokens, in Japanese, Chinese and English.
- For agents there are [a prompt that sets everything up, a skill and MCP](#set-up-with-your-agent).
- Rules for working on the library: [AGENTS.md](AGENTS.md).

## Set up with your agent

Copy this prompt and hand it to your agent. It installs mochi in the project at hand, adds the skill, connects MCP and checks the result. The [site](https://mochi.fang2hou.com/) has it in Japanese and Chinese too.

<details>
<summary>The prompt</summary>

````text
Set up mochi in this project and get yourself ready to work with it.

mochi is a library of React 19 components on Base UI with plain CSS. The shadcn CLI copies their source into the project.
Repository: https://github.com/fang2hou/mochi
Every part at work: https://mochi.fang2hou.com/

Ground rules
- Look at the project first and follow the way it is written.
- Ask me before you overwrite, replace or delete a file or setting that is already there, and before you change anything outside this project.
- Never use --overwrite. If the CLI asks whether to overwrite a file, answer no and show me the difference.
- The commands are written for npm. If the lock file of the project belongs to another package manager, that one goes first: use its own form instead, such as npx, pnpm dlx or bunx.
- git has to be installed.
- Do not commit.

1. Check the project
It needs React 19, TypeScript and a bundler that takes CSS imports, such as Vite or Next.js. If there is no React project in this folder, ask me whether to create one with this command, then install its packages.
```sh
npx create-vite@latest . --template react-ts --no-interactive
```

2. Choose the folder for the parts
If there is no components.json at the root, create it with this content. The parts go into the folder under aliases; change src/ui if the source lives elsewhere.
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
If there is one, leave it as it is, add --path src/mochi to the command in step 3 and adjust the paths that follow.

3. Add the first part and the theme
```sh
npx shadcn@latest add fang2hou/mochi/button --yes
```
Import the theme once in the entry file (src/main.tsx, or app/layout.tsx in Next.js), before the project's own styles and after Tailwind if it is used.
```ts
import "./ui/tokens.css";
import "./ui/base.css";
```
Set lang on <html> to the language of the product.

4. Install the skill
If the project already has the mochi skill, this command replaces it, so ask me first. Run the one for the agent you are:
- Claude Code: npx skills add fang2hou/mochi --agent claude-code --yes
- Codex: npx skills add fang2hou/mochi --agent codex --yes
- Any other agent: npx skills add fang2hou/mochi --agent <name> --yes
  Look up <name> in https://github.com/vercel-labs/skills/blob/main/docs/agents.md.

5. Connect MCP
The shadcn MCP server reads the parts of mochi straight from GitHub; components.json needs no entry for it. If there is already a server named shadcn, keep it.
- Claude Code: claude mcp add --scope project shadcn -- npx shadcn@latest mcp
- Codex: codex mcp add shadcn -- npx shadcn@latest mcp
  This writes to ~/.codex/config.toml, outside the project, so ask me first.
- Any other agent: if it reads mcpServers, add this to its configuration file and keep the servers that are already there.
```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```
  If its form differs, as that of OpenCode does, follow its official documentation to add the same server.

6. Check the result
- npx shadcn@latest list fang2hou/mochi lists the parts.
- The folder named in the output of step 4 has a SKILL.md.
- The project passes its type check and builds.
- The MCP server may not work until you have been restarted and I have approved it. Tell me what to do. Once it works, use it to search the registry fang2hou/mochi for dialog.

Finish with the files you created or changed, what you left alone and what is left for me to do. Read the skill before you build anything with mochi.
````

</details>

Or set it up yourself. The commands here use `npx`; with another package manager only the beginning differs. The [site](https://mochi.fang2hou.com/) writes every command for the one you choose.

| Package manager | In place of `npx shadcn@latest …` | As the MCP server            |
| --------------- | --------------------------------- | ---------------------------- |
| pnpm            | `pnpm dlx shadcn@latest …`        | `pnpm dlx shadcn@latest mcp` |
| Bun             | `bunx shadcn@latest …`            | `bunx shadcn@latest mcp`     |

### The skill

[The skill](skill/SKILL.md) teaches your agent which part to pick, how to change it and which design rules to keep. Use it to build, change or review a page. It has a page with the props and a sample of every part, and a program that finds breaches of the design in source.

| Agent       | Command                                                   | Goes into        |
| ----------- | --------------------------------------------------------- | ---------------- |
| Claude Code | `npx skills add fang2hou/mochi --agent claude-code --yes` | `.claude/skills` |
| Codex       | `npx skills add fang2hou/mochi --agent codex --yes`       | `.agents/skills` |

For any other agent, `npx skills add fang2hou/mochi` asks where the skill should go.

### MCP

Your agent searches the parts of mochi through the [shadcn MCP server](https://ui.shadcn.com/docs/mcp) and adds what it finds. Use it to see what there is. The server reads the registry straight from GitHub, so `components.json` needs no entry for it; name the registry when you ask: "Find a date picker in fang2hou/mochi".

| Agent       | Command                                                          | Written to                                    | Then                                            |
| ----------- | ---------------------------------------------------------------- | --------------------------------------------- | ----------------------------------------------- |
| Claude Code | `claude mcp add --scope project shadcn -- npx shadcn@latest mcp` | `.mcp.json`                                   | Approve shadcn the next time Claude Code starts |
| Codex       | `codex mcp add shadcn -- npx shadcn@latest mcp`                  | `~/.codex/config.toml`, for all your projects | Restart Codex                                   |

Any other agent that reads `mcpServers` takes this configuration; [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/mcp.md) has it in `.pi/mcp.json`:

```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```

OpenCode has a form of its own; [its documentation](https://opencode.ai/docs/mcp-servers/) shows it.

## Install by hand

The shadcn CLI reads the parts straight from this repository. It needs [git](https://git-scm.com) on the machine, and no account. The commands use `npx`; [the other package managers](#set-up-with-your-agent) have forms of their own.

**1. Tell the CLI where the files go.** `shadcn init` insists on Tailwind, so write `components.json` by hand instead. Plain paths work as aliases, so nothing has to be added to `tsconfig.json` or `package.json`, and Tailwind is not needed:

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

`aliases.ui` is the folder. Every file of mochi lands there, components, hooks and helpers alike, and they import each other relatively, so the folder can be anywhere.

A project that already uses stock shadcn keeps its own `components.json` and passes the folder instead: `--path src/kit`.

**2. Add parts.**

```sh
npx shadcn@latest add fang2hou/mochi/all        # everything
npx shadcn@latest add fang2hou/mochi/dialog     # one part, with what it imports and its npm packages
npx shadcn@latest list fang2hou/mochi           # what there is
```

**3. Load the theme once**, before anything else, in the entry file (`src/main.tsx`, or `app/layout.tsx` in Next.js):

```ts
import "./ui/tokens.css";
import "./ui/base.css";
```

Each component imports its own sheet, so there is nothing else to wire.

- **Page height.** `base.css` gives `html` and `body` the full height and no browser scrollbar; panes scroll in a `ScrollArea`. Give the root element its height too: `#root { height: 100%; }`.
- **Fonts.** `npx shadcn@latest add fang2hou/mochi/fonts` brings `fonts.css` (import it beside the theme) and the licence. The CLI carries text files only, so it prints the three `curl` commands that fetch the M PLUS 1p files into `public/fonts`.
- **Fonts for Chinese and Korean** are items of their own, so a project takes only what it shows: `fonts-zh` (IBM Plex Sans SC, 18 MB in 648 parts) and `fonts-ko` (IBM Plex Sans KR, 3 MB in 282 parts). A page loads only the parts whose characters it shows. Import `fonts-zh.css` or `fonts-ko.css` beside the theme and run the commands the CLI prints; they unpack the official files into `public/fonts`. A page in one of these languages needs no M PLUS 1p. Without the item the system font of the language is used.
- **Marking the language.** Set `lang` on `<html>`, and on any piece of text in another language: `<span lang="zh">李晓明</span>`. The face, the line breaking and the spacing follow from it.
- **Language.** Text a component brings itself exists in Japanese, Simplified Chinese, Korean and English. It follows `<html lang>`; `UiTextProvider` from `ui-text` sets it explicitly (do that under server rendering), and every text can be replaced by a prop.
- **Next.js.** Files that use hooks, context or Base UI start with `"use client";`. `Icon` does not, so a server component can pass it a Lucide icon.
- **Icons.** `lucide-react` comes with the parts, and its outlines are the rule. `lucide-extended-react` adds two forms of the same icons, and `Icon` takes both: filled for what is switched on (`pressedIcon` of `Toggle`), duotone for large, quiet places such as an empty state, from 20 px up and best in the light. No part needs it; add it with `npm install lucide-extended-react`. The signs of an agent, a sub-agent, thinking and voice are an item of their own, `agent-icons`.

### With Tailwind v4

The sheets use Tailwind's layer names (`theme, base, components, utilities`), so utilities override components: `<Button className="w-48" />` works. Import the theme **after** Tailwind's sheet. Some token names are also Tailwind theme names (`--color-accent`, `--color-border`, `--text-sm`, `--ease-out`, …); the later sheet wins, and ours has to: `text-sm` is then 13px, as everywhere in mochi.

### Beside stock shadcn components

```sh
npx shadcn@latest add fang2hou/mochi/shadcn-bridge --path src/kit
```

`shadcn-bridge.css` maps their variables (`--background`, `--primary`, `--border`, `--radius`, …) to the tokens. Import it after the project's own global sheet.

## Take updates

```sh
npx shadcn@latest add fang2hou/mochi/button --diff        # what differs, file by file
npx shadcn@latest add fang2hou/mochi/button --overwrite   # take it
```

`--diff` compares the registry with the files in the project and writes nothing; `all` instead of a name covers everything. `--overwrite` replaces whole files, so commit first: `git diff` then shows exactly what came in, and `git checkout -p` puts back the project's own edits. Files that did not change are skipped. `…/button#<commit>` installs a fixed state.

If the CLI answers "Something went wrong" while it reads many files, run the command again; every file is a read of its own from GitHub.

## Change

The files belong to the project; edit them. Things that are better done without editing:

- **Colours, radii, sizes, durations**: override the tokens in a plain `:root { … }` rule loaded after `tokens.css`. Rules outside the layers win over everything in them.
- **One component in one place**: `className`, with plain CSS or Tailwind utilities.
- **Another element**: `render`, as in Base UI (`<Button render={<a href="…" />} />`).

Changes worth having everywhere belong in this repository, as an issue or a pull request; the next `--diff` shows them to every project.

## The colours

Ink and gold, unless a project takes a [theme](#themes). Emphasis is sepia ink: the main button, a selection and a link are dark, never a hue. Gold is light only, the tint and the line behind what is selected or pressed, never text or a solid fill. Accent, danger, warning, success and AI stand on one ladder of lightness (ink for text and solid fills, tint and fill for grounds, line for outlines), so a role can change without the contrast changing. The tokens page of the preview shows each colour with its contrast.

## Themes

```sh
npx shadcn@latest add fang2hou/mochi/theme-matcha
```

`theme-technology`, `theme-strawberry`, `theme-matcha` and `theme-sesame` are one sheet each. Import one after `tokens.css`; without one nothing changes. `theme-ink` repeats the colours as they come, for a page or a part of it beside other themes. Each also has a class of its name, `ui-theme-matcha`, for `<html>` or any element, so several can stand on one page.

A theme is made of three decisions, the main colour, the highlight and the warmth of the paper. The rest is calculated from `tokens.css` in OKLCH: danger, warning, success and AI keep out of the way of the main colour and of each other, and every pair of letters and ground stays readable, light and dark. Make one on the [tokens page](https://mochi.fang2hou.com/#/tokens) and copy its CSS, or write it with `skill/scripts/theme.ts`.

## Working on the library

[mise](https://mise.jdx.dev) brings the right version of Bun and runs the commands. The rules are in [AGENTS.md](AGENTS.md).

```sh
mise run install    # dependencies and the git hook
mise run dev        # the preview, PORT=… to choose the port
mise run serve      # the preview as it is published, built and served
mise run check      # lint, format, types, tests, registry, the code of every example, every page of the built site in Chrome; the pre-push hook runs it
mise run registry   # write registry.json and the catalogue of the skill again after a change in registry/ui or preview/demos
mise run themes     # write the sheets of the themes again after a change in tokens.css, tooling/theme-presets.ts or the calculation
mise run review preview   # look for breaches of the design in a folder
mise run publish    # build the preview of main and put it on the site; --dry-run does all but the push
```

## Licence

mochi is under the [MIT licence](LICENSE). It does not cover the letters of the name, nor what comes from others and keeps its own licence; both are below.

## Licences of others

The preview comes with M PLUS 1p and IBM Plex Sans, both under the SIL Open Font License; each folder of [preview/public/fonts](preview/public/fonts) has its `OFL.txt`. The licences of the npm packages in the published preview are in its [licenses.md](https://mochi.fang2hou.com/licenses.md), and those of the few lines of code taken from others in [THIRD_PARTY_NOTICES.md](preview/public/THIRD_PARTY_NOTICES.md). The two filled thumbs in [thumb-icons.ts](registry/ui/thumb-icons.ts) come from lucide-extended under the ISC licence, which stands in the file and so goes along into a project.

The letters of the name mochi, in [brand](brand), in [tooling/brand.ts](tooling/brand.ts) and wherever the preview shows them, are drawn from the font Tokyo Matcha by Khurasan and are not covered by the MIT licence. The font itself is not part of this repository.
