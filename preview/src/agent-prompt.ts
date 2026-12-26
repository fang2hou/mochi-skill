import {
  agentCommands,
  componentsJson,
  createCommand,
  listCommand,
  themeImports,
} from "../../tooling/agent-setup";
import { brand, installCommand } from "../../tooling/brand";
import type { PackageManager } from "../../tooling/package-managers";
import type { Language, Texts } from "./language";

const repositoryAddress = `https://github.com/${brand.repository}`;
const skillAgents =
  "https://github.com/vercel-labs/skills/blob/main/docs/agents.md";

const block = (code: string, language = "sh") =>
  `\`\`\`${language}\n${code}\n\`\`\``;

interface Commands extends ReturnType<typeof agentCommands> {
  readonly manager: PackageManager;
}

const prompts: Texts<(commands: Commands) => string> = {
  ja: ({
    manager,
    claude,
    codex,
    other,
  }) => `このプロジェクトに mochi を導入し、以後の作業で使えるように準備してください。

mochi は、Base UI と素の CSS でできた React 19 のコンポーネント集です。shadcn CLI を使って、ソースコードをプロジェクトに取り込みます。
リポジトリ: ${repositoryAddress}
動作見本: ${brand.site}

守ってほしいこと
- 先にプロジェクトの構成を調べ、既存の書き方に合わせてください。
- すでにあるファイルや設定の上書き、置き換え、削除と、プロジェクトの外への変更は、必ず事前に私に確認してください。
- --overwrite は使わないでください。既存ファイルを上書きするか CLI に聞かれたら「いいえ」と答え、差分を私に見せてください。
- コマンドは ${manager} 用に書いています。プロジェクトのロックファイルが別のパッケージマネージャーのものなら、そちらを優先し、npx、pnpm dlx、yarn dlx（MCP サーバーでは yarn dlx -q）、bunx のうち対応するものに読み替えてください。Yarn 1 には dlx がないので、npx を使います。
- git も必要です。
- コミットはしないでください。

1. プロジェクトの確認
React 19、TypeScript、CSS を import できるバンドラー（Vite や Next.js など）が必要です。このフォルダーに React のプロジェクトがなければ、次のコマンドで作ってよいか私に確認し、作成後に依存パッケージを入れてください。
${block(createCommand(manager))}

2. 部品の置き場所
ルートに components.json がなければ、次の内容で作ってください。部品は aliases のフォルダーに入ります。ソースの置き場所が違う場合は src/ui を変えてください。
${block(componentsJson, "json")}
すでにある場合は変更せず、手順3のコマンドに --path src/mochi を付けてください。以降のパスもそれに合わせます。

3. 最初の部品とテーマ
${block(`${installCommand(manager, "button")} --yes`)}
エントリーファイル（src/main.tsx、Next.js なら app/layout.tsx）で、テーマを一度だけ読み込みます。プロジェクト独自のスタイルより前、Tailwind があればその後に書いてください。
${block(themeImports, "ts")}
<html> の lang は、製品の表示言語に合わせてください。

4. スキル
mochi のスキルがすでに入っている場合、このコマンドは中身を置き換えます。その場合は実行前に私に確認してください。あなた自身に当てはまるものを実行します。
- Claude Code: ${claude.skill}
- Codex: ${codex.skill}
- その他: ${other.skill} --agent <名前> --yes
  <名前> は ${skillAgents} で調べてください。

5. MCP
shadcn の MCP サーバーが、mochi の部品一覧を GitHub から直接読みます。components.json への追記は不要です。shadcn という名前のサーバーがすでにあれば、そのまま使ってください。
- Claude Code: ${claude.mcp}
- Codex: ${codex.mcp}
  プロジェクトの外にある ~/.codex/config.toml に書き込むため、先に私に確認してください。
- その他: mcpServers を読むエージェントなら、その設定ファイルに次の内容を加えてください。ほかのサーバーの設定は残します。
${block(other.mcp, "json")}
  OpenCode のように形式が異なる場合は、公式ドキュメントに従って同じサーバーを追加してください。

6. 動作確認
- ${listCommand(manager)} で部品の一覧が表示される。
- 手順4で表示されたフォルダーに SKILL.md がある。
- 型チェックとビルドが通る。
- MCP サーバーは、再起動して私が許可するまで使えないことがあります。必要な操作を私に伝え、使えるようになったら、レジストリに ${brand.repository} を指定して dialog を検索してください。

最後に、作成または変更したファイル、手を付けなかったもの、私がすることをまとめてください。mochi で画面を作るときは、先にスキルを読んでください。`,

  zh: ({
    manager,
    claude,
    codex,
    other,
  }) => `请在这个项目里装好 mochi，再把你使用它所需的 Skill 和 MCP 一并配好。

mochi 是一套基于 Base UI 和纯 CSS 的 React 19 组件，通过 shadcn CLI 把源码直接放进项目。
仓库：${repositoryAddress}
在线演示：${brand.site}

请遵守
- 先了解项目现状，沿用已有的写法。
- 凡是要覆盖、替换或删除已有的文件和设置，或者改动项目以外的内容，都要先问我。
- 不要使用 --overwrite。如果 CLI 询问是否覆盖已有文件，选“否”，再把差异给我看。
- 下面的命令按 ${manager} 来写。如果项目的锁文件属于另一种包管理器，以项目为准，换成对应的写法：npx、pnpm dlx、yarn dlx（MCP 服务器用 yarn dlx -q）或 bunx。Yarn 1 没有 dlx，请改用 npx。
- 另外需要装有 git。
- 不要提交代码。

1. 检查项目
需要 React 19、TypeScript，以及支持导入 CSS 的构建工具，比如 Vite 或 Next.js。如果当前文件夹里没有 React 项目，先问我要不要用下面的命令新建，建好后安装依赖。
${block(createCommand(manager))}

2. 确定组件目录
如果根目录没有 components.json，就按下面的内容新建。组件会放进 aliases 指定的目录；源码不在 src 下的话，请相应修改 src/ui。
${block(componentsJson, "json")}
如果已经有这个文件，不要改它，在第 3 步的命令后面加上 --path src/mochi，后面的路径也随之调整。

3. 安装第一个组件和主题
${block(`${installCommand(manager, "button")} --yes`)}
在入口文件（src/main.tsx，Next.js 则是 app/layout.tsx）里导入一次主题。要写在项目自己的样式之前；如果用了 Tailwind，则写在它的样式之后。
${block(themeImports, "ts")}
把 <html> 的 lang 设成产品界面所用的语言。

4. 安装 Skill
如果项目里已经有 mochi 的 Skill，这条命令会直接替换它，请先问我。按你自己是哪个智能体，选一条执行：
- Claude Code：${claude.skill}
- Codex：${codex.skill}
- 其他智能体：${other.skill} --agent <名称> --yes
  <名称> 请在 ${skillAgents} 里查找。

5. 接入 MCP
shadcn 的 MCP 服务器会直接从 GitHub 读取 mochi 的组件清单，不需要在 components.json 里登记。如果已经有名为 shadcn 的服务器，保留原样即可。
- Claude Code：${claude.mcp}
- Codex：${codex.mcp}
  它会写入项目之外的 ~/.codex/config.toml，执行前先问我。
- 其他智能体：如果它读取 mcpServers，把下面的内容加进它的配置文件，保留已有的其他服务器。
${block(other.mcp, "json")}
  如果像 OpenCode 那样格式不同，就按官方文档添加同一个服务器。

6. 检查结果
- 运行 ${listCommand(manager)}，能列出组件。
- 第 4 步输出的目录里有 SKILL.md。
- 类型检查和构建都能通过。
- MCP 服务器可能要等你重启、我批准之后才能用。告诉我该怎么操作；可用之后，用它在 ${brand.repository} 这个注册表里搜索 dialog。

最后请列出新建和修改了哪些文件、哪些地方没有动，以及还需要我做什么。以后用 mochi 做界面之前，先读一遍这个 Skill。`,

  en: ({
    manager,
    claude,
    codex,
    other,
  }) => `Set up mochi in this project and get yourself ready to work with it.

mochi is a library of React 19 components on Base UI with plain CSS. The shadcn CLI copies their source into the project.
Repository: ${repositoryAddress}
Every part at work: ${brand.site}

Ground rules
- Look at the project first and follow the way it is written.
- Ask me before you overwrite, replace or delete a file or setting that is already there, and before you change anything outside this project.
- Never use --overwrite. If the CLI asks whether to overwrite a file, answer no and show me the difference.
- The commands are written for ${manager}. If the lock file of the project belongs to another package manager, that one goes first: use its form instead, which is npx, pnpm dlx, yarn dlx (yarn dlx -q for the MCP server) or bunx. Yarn 1 has no dlx, so use npx there.
- git has to be installed.
- Do not commit.

1. Check the project
It needs React 19, TypeScript and a bundler that takes CSS imports, such as Vite or Next.js. If there is no React project in this folder, ask me whether to create one with this command, then install its packages.
${block(createCommand(manager))}

2. Choose the folder for the parts
If there is no components.json at the root, create it with this content. The parts go into the folder under aliases; change src/ui if the source lives elsewhere.
${block(componentsJson, "json")}
If there is one, leave it as it is, add --path src/mochi to the command in step 3 and adjust the paths that follow.

3. Add the first part and the theme
${block(`${installCommand(manager, "button")} --yes`)}
Import the theme once in the entry file (src/main.tsx, or app/layout.tsx in Next.js), before the project's own styles and after Tailwind if it is used.
${block(themeImports, "ts")}
Set lang on <html> to the language of the product.

4. Install the skill
If the project already has the mochi skill, this command replaces it, so ask me first. Run the one for the agent you are:
- Claude Code: ${claude.skill}
- Codex: ${codex.skill}
- Any other agent: ${other.skill} --agent <name> --yes
  Look up <name> in ${skillAgents}.

5. Connect MCP
The shadcn MCP server reads the parts of mochi straight from GitHub; components.json needs no entry for it. If there is already a server named shadcn, keep it.
- Claude Code: ${claude.mcp}
- Codex: ${codex.mcp}
  This writes to ~/.codex/config.toml, outside the project, so ask me first.
- Any other agent: if it reads mcpServers, add this to its configuration file and keep the servers that are already there.
${block(other.mcp, "json")}
  If its form differs, as that of OpenCode does, follow its official documentation to add the same server.

6. Check the result
- ${listCommand(manager)} lists the parts.
- The folder named in the output of step 4 has a SKILL.md.
- The project passes its type check and builds.
- The MCP server may not work until you have been restarted and I have approved it. Tell me what to do. Once it works, use it to search the registry ${brand.repository} for dialog.

Finish with the files you created or changed, what you left alone and what is left for me to do. Read the skill before you build anything with mochi.`,
};

export const agentPrompt = (language: Language, manager: PackageManager) =>
  prompts[language]({ manager, ...agentCommands(manager) });
