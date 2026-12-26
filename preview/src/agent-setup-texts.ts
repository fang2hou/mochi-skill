import type { AgentId } from "../../tooling/agent-setup";
import { brand } from "../../tooling/brand";
import { defineTexts } from "./language";

type PerAgent = Readonly<Record<AgentId, string>>;

const perAgent = (notes: PerAgent) => (agent: AgentId) => notes[agent];

export const agentSetupTexts = defineTexts({
  ja: {
    title: "導入はエージェントにおまかせ",
    lead: "プロンプトをコピーして渡すだけ。mochi の導入からスキルと MCP の設定、動作確認まで、エージェントが進めます。",
    copy: "エージェントに渡すプロンプトをコピー",
    read: "プロンプトを読む",
    promptTitle: "エージェントに渡すプロンプト",
    close: "閉じる",
    byHand: "自分で設定する",
    byHandNote: "Bun がなければ、bunx を npx に置き換えてください。",
    agent: "使っているエージェント",
    other: "その他",
    command: "コマンド",
    configuration: "設定",
    ask: "頼み方の例",
    skill: "スキル",
    skillText:
      "部品の選び方、手の加え方、デザインのルールをエージェントに教えます。画面を作るときも、直すときも、見直すときも役立ちます。",
    skillNote: perAgent({
      claude: ".claude/skills に入ります。",
      codex: ".agents/skills に入ります。",
      other: "実行すると、入れる場所を選べます。",
    }),
    skillRequest: "mochi で設定画面を作って",
    mcpText:
      "エージェントが shadcn の MCP サーバーを通して mochi の部品を探し、そのまま追加できます。どんな部品があるか知りたいときに便利です。",
    mcpNote: perAgent({
      claude:
        ".mcp.json に書き込まれます。次に起動したとき、shadcn の使用を許可してください。",
      codex:
        "~/.codex/config.toml に書き込まれ、すべてのプロジェクトで使えます。追加したら Codex を再起動してください。",
      other:
        "mcpServers を読むツール向けの設定です。Pi では .pi/mcp.json に入れます。OpenCode は形式が異なるので、公式ドキュメントを見てください。",
    }),
    mcpRequest: `${brand.repository} から日付を選ぶ部品を探して`,
  },
  zh: {
    title: "让智能体帮你装好",
    lead: "复制提示词，发给你的智能体就行。安装 mochi、配置 Skill 和 MCP、检查结果，都由它来完成。",
    copy: "复制提示词，交给智能体",
    read: "查看提示词",
    promptTitle: "交给智能体的提示词",
    close: "关闭",
    byHand: "自己动手配置",
    byHandNote: "没有 Bun 的话，把 bunx 换成 npx 即可。",
    agent: "你用的智能体",
    other: "其他",
    command: "命令",
    configuration: "配置",
    ask: "可以这样说",
    skill: "Skill",
    skillText:
      "教智能体用好 mochi：该选哪个组件、怎么修改、要遵守哪些设计规则。新做页面、改页面、检查页面都用得上。",
    skillNote: perAgent({
      claude: "安装到 .claude/skills。",
      codex: "安装到 .agents/skills。",
      other: "运行后会询问安装到哪里。",
    }),
    skillRequest: "用 mochi 做一个设置页面",
    mcpText:
      "智能体通过 shadcn 的 MCP 服务器查找 mochi 的组件，找到就能直接装进项目。想知道有什么组件可用，问它就好。",
    mcpNote: perAgent({
      claude: "写入 .mcp.json。下次启动时，请允许使用 shadcn。",
      codex: "写入 ~/.codex/config.toml，对所有项目生效。添加后请重启 Codex。",
      other:
        "适用于读取 mcpServers 的工具，例如 Pi 写在 .pi/mcp.json。OpenCode 的格式不同，请看它的官方文档。",
    }),
    mcpRequest: `在 ${brand.repository} 里找一个选日期的组件`,
  },
  en: {
    title: "Let your agent set it up",
    lead: "Copy one prompt and hand it over. Your agent installs mochi, adds the skill, connects MCP and checks the result.",
    copy: "Copy the prompt for your agent",
    read: "Read the prompt",
    promptTitle: "The prompt for your agent",
    close: "Close",
    byHand: "Set it up yourself",
    byHandNote: "Without Bun, use npx in place of bunx.",
    agent: "Your agent",
    other: "Other",
    command: "Command",
    configuration: "Configuration",
    ask: "Try asking",
    skill: "Skill",
    skillText:
      "Teaches your agent which part to pick, how to change it and which design rules to keep. Use it to build, change or review a page.",
    skillNote: perAgent({
      claude: "Goes into .claude/skills.",
      codex: "Goes into .agents/skills.",
      other: "Asks where the skill should go.",
    }),
    skillRequest: "Build a settings page with mochi",
    mcpText:
      "Your agent searches the parts of mochi through the shadcn MCP server and adds what it finds. Use it to see what there is.",
    mcpNote: perAgent({
      claude:
        "Written to .mcp.json. Approve shadcn the next time Claude Code starts.",
      codex:
        "Written to ~/.codex/config.toml, for all your projects. Restart Codex afterwards.",
      other:
        "For tools that read mcpServers; Pi takes it in .pi/mcp.json. OpenCode has a form of its own, shown in its documentation.",
    }),
    mcpRequest: `Find a date picker in ${brand.repository}`,
  },
});
