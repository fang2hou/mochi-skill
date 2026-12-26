import { brand, skillCommand } from "./brand";
import {
  type PackageManager,
  runners,
  serverRunners,
} from "./package-managers";

export const componentsJson = `{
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
}`;

export const themeImports = `import "./ui/tokens.css";
import "./ui/base.css";`;

export const agentIds = ["claude", "codex", "other"] as const;

export type AgentId = (typeof agentIds)[number];

interface AgentCommands {
  readonly skill: string;
  // A command, or the configuration to write where there is none.
  readonly mcp: string;
}

const serverCommand = (manager: PackageManager) =>
  `${serverRunners[manager]} shadcn@latest mcp`;

const mcpJson = (manager: PackageManager) => {
  const [command, ...args] = serverCommand(manager).split(" ");
  return `{
  "mcpServers": {
    "shadcn": {
      "command": "${command}",
      "args": [${args.map((arg) => `"${arg}"`).join(", ")}]
    }
  }
}`;
};

// Only agents whose own documentation says the same as the command does.
export function agentCommands(
  manager: PackageManager,
): Readonly<Record<AgentId, AgentCommands>> {
  const skill = skillCommand(manager);
  const server = serverCommand(manager);
  return {
    claude: {
      skill: `${skill} --agent claude-code --yes`,
      mcp: `claude mcp add --scope project shadcn -- ${server}`,
    },
    codex: {
      skill: `${skill} --agent codex --yes`,
      mcp: `codex mcp add shadcn -- ${server}`,
    },
    other: { skill, mcp: mcpJson(manager) },
  };
}

export const createCommand = (manager: PackageManager) =>
  `${runners[manager]} create-vite@latest . --template react-ts --no-interactive`;

export const listCommand = (manager: PackageManager) =>
  `${runners[manager]} shadcn@latest list ${brand.repository}`;
