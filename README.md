# mochi

**See every part at work: <https://fang2hou.github.io/mochi-skill/>**

A component library and design system of its own: React 19 components on [Base UI](https://base-ui.com), plain CSS, distributed the shadcn way. A project runs one command, gets the source files into one folder, and may change them.

What it is for is the feel: squircle corners that stay parallel, optical icon sizes, motion that never snaps, no layout shift, calm warm surfaces.

- The preview shows every part with samples, code and props, and the tokens, in Japanese, Chinese and English.
- For agents there are [a prompt that sets everything up, a skill and MCP](#set-up-with-your-agent).
- Rules for working on the library: [AGENTS.md](AGENTS.md).

## Set up with your agent

Copy this prompt and hand it to your agent. It installs mochi in the project at hand, adds the skill, connects MCP and checks the result. The [site](https://fang2hou.github.io/mochi-skill/) has it in Japanese and Chinese too.

<details>
<summary>The prompt</summary>

````text
Set up mochi in this project and get yourself ready to work with it.

mochi is a library of React 19 components on Base UI with plain CSS. The shadcn CLI copies their source into the project.
Repository: https://github.com/fang2hou/mochi-skill
Every part at work: https://fang2hou.github.io/mochi-skill/

Ground rules
- Look at the project first and follow the way it is written.
- Ask me before you overwrite, replace or delete a file or setting that is already there, and before you change anything outside this project.
- Never use --overwrite. If the CLI asks whether to overwrite a file, answer no and show me the difference.
- The commands use bunx. Without Bun, use npx -y instead. git has to be installed.
- Do not commit.

1. Check the project
It needs React 19, TypeScript and a bundler that takes CSS imports, such as Vite or Next.js. If there is no React project in this folder, ask me whether to create one with this command, then install its packages.
```sh
bunx create-vite@latest . --template react-ts --no-interactive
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
bunx shadcn@latest add fang2hou/mochi-skill/button --yes
```
Import the theme once in the entry file (src/main.tsx, or app/layout.tsx in Next.js), before the project's own styles and after Tailwind if it is used.
```ts
import "./ui/tokens.css";
import "./ui/base.css";
```
Set lang on <html> to the language of the product.

4. Install the skill
If the project already has mochi-skill, this command replaces it, so ask me first. Run the one for the agent you are:
- Claude Code: bunx skills add fang2hou/mochi-skill --agent claude-code --yes
- Codex: bunx skills add fang2hou/mochi-skill --agent codex --yes
- Cursor: bunx skills add fang2hou/mochi-skill --agent cursor --yes
- Any other agent: the same command, with its name from https://github.com/vercel-labs/skills/blob/main/docs/agents.md after --agent.

5. Connect MCP
The shadcn MCP server reads the parts of mochi straight from GitHub; components.json needs no entry for it. If there is already a server named shadcn, keep it.
- Claude Code: claude mcp add --scope project shadcn -- npx shadcn@latest mcp
- Codex: codex mcp add shadcn -- npx shadcn@latest mcp
  This writes to ~/.codex/config.toml, outside the project, so ask me first.
- Cursor: bunx shadcn@latest mcp init --client cursor
  This also adds shadcn to the dev dependencies.
- Any other agent: follow its official documentation to add a stdio server named shadcn, with the command npx and the arguments shadcn@latest and mcp.

6. Check the result
- bunx shadcn@latest list fang2hou/mochi-skill lists the parts.
- The folder named in the output of step 4 has a SKILL.md.
- The project passes its type check and builds.
- The MCP server may not work until you have been restarted and I have approved it. Tell me what to do. Once it works, use it to search the registry fang2hou/mochi-skill for dialog.

Finish with the files you created or changed, what you left alone and what is left for me to do. Read the skill before you build anything with mochi.
````

</details>

Or set it up yourself. Without Bun, use `npx` in place of `bunx`.

### Working on the library

[mise](https://mise.jdx.dev) brings the right version of Bun and runs the commands. The rules are in [AGENTS.md](AGENTS.md).

```sh
mise run install    # dependencies and the git hook
mise run dev        # the preview, PORT=… to choose the port
mise run serve      # the preview as it is published, built and served
mise run check      # lint, format, types, tests, registry; the pre-push hook runs it
mise run registry   # write registry.json and the catalogue of the skill again after a change in registry/ui or preview/demos
mise run review preview   # look for breaches of the design in a folder
mise run publish    # build the preview of main and put it on the site; --dry-run does all but the push
```

## Licence

mochi is under the [MIT licence](LICENSE). It does not cover the letters of the name, nor what comes from others and keeps its own licence; both are below.

## Licences of others

The preview comes with M PLUS 1p and IBM Plex Sans, both under the SIL Open Font License; each folder of [preview/public/fonts](preview/public/fonts) has its `OFL.txt`. The licences of the npm packages in the published preview are in its [licenses.md](https://fang2hou.github.io/mochi-skill/licenses.md), and those of the few lines of code taken from others in [THIRD_PARTY_NOTICES.md](preview/public/THIRD_PARTY_NOTICES.md).

The letters of the name mochi, in [brand](brand), in [tooling/brand.ts](tooling/brand.ts) and wherever the preview shows them, are drawn from the font Tokyo Matcha by Khurasan and are not covered by the MIT licence. The font itself is not part of this repository.
