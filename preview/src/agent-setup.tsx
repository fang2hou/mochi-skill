import { Copy } from "lucide-react";
import { useState } from "react";
import { AgentFilledIcon } from "../../registry/ui/agent-icons";
import {
  agentCommands,
  type AgentId,
  agentIds,
} from "../../tooling/agent-setup";
import { Button } from "../../registry/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { ChangingText } from "../../registry/ui/changing-text";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../registry/ui/dialog";
import {
  FeedbackButton,
  type FeedbackButtonProps,
  useFeedback,
} from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { StableText } from "../../registry/ui/stable-text";
import { ClaudeMark, CodexMark } from "./agent-marks";
import { agentPrompt } from "./agent-prompt";
import { agentSetupTexts } from "./agent-setup-texts";
import { CopyCommand } from "./copy-command";
import { JointedText } from "./jointed-text";
import { useLanguage, useTexts } from "./language";
import { PackageManagerControl, usePackageManager } from "./package-manager";
import { frameTexts } from "./texts";
import "./agent-setup.css";

const marks = {
  claude: ClaudeMark,
  codex: CodexMark,
  other: AgentFilledIcon,
} as const;

function CopyPromptButton({
  tone,
  children,
}: Pick<FeedbackButtonProps, "tone" | "children">) {
  const frame = useTexts(frameTexts);
  const prompt = agentPrompt(useLanguage(), usePackageManager());
  const { state, run } = useFeedback();
  return (
    <FeedbackButton
      tone={tone}
      feedback={state}
      workingLabel={frame.copying}
      doneLabel={frame.copied}
      leading={<Icon icon={Copy} />}
      onClick={() => void run(() => navigator.clipboard.writeText(prompt))}
    >
      {children}
    </FeedbackButton>
  );
}

function PromptDialog() {
  const t = useTexts(agentSetupTexts);
  const frame = useTexts(frameTexts);
  const prompt = agentPrompt(useLanguage(), usePackageManager());
  const pieces = prompt.split(/^```\w*\n?/m);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.read}
      </DialogTrigger>
      <DialogContent className="pv-prompt">
        <DialogHeader>
          <DialogTitle>{t.promptTitle}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <ScrollArea className="pv-prompt__scroll">
          {pieces.map((piece, index) =>
            index % 2 === 0 ? (
              <p key={index}>{piece.trimEnd()}</p>
            ) : (
              <pre key={index}>
                <code>{piece.trimEnd()}</code>
              </pre>
            ),
          )}
        </ScrollArea>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.close}</DialogClose>
          <CopyPromptButton tone="secondary">{frame.copy}</CopyPromptButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface WayProps {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly command: string;
  readonly note: string;
  readonly request: string;
}

function Way({ title, text, label, command, note, request }: WayProps) {
  const t = useTexts(agentSetupTexts);
  return (
    <Card outlined className="pv-way">
      <CardHeader>
        <CardTitle render={<h3 />}>{title}</CardTitle>
        <CardDescription>{text}</CardDescription>
      </CardHeader>
      <div className="pv-way__step">
        <h4 className="ui-chrome">
          <StableText current={label} variants={[t.command, t.configuration]} />
        </h4>
        <CopyCommand command={command} />
        <ChangingText render={<p />} text={note} />
      </div>
      <div className="pv-way__step pv-way__step--ask">
        <h4 className="ui-chrome">{t.ask}</h4>
        <CopyCommand command={request} />
      </div>
    </Card>
  );
}

export function AgentSetup() {
  const t = useTexts(agentSetupTexts);
  const names = { claude: "Claude Code", codex: "Codex", other: t.other };
  const [agent, setAgent] = useState<AgentId>("claude");
  const commands = agentCommands(usePackageManager())[agent];
  return (
    <section className="pv-opening__section pv-agents">
      <div className="pv-agents__lead">
        <h2 className="ui-chrome">
          <JointedText text={t.title} />
        </h2>
        <p>{t.lead}</p>
        <div className="pv-agents__actions">
          <CopyPromptButton tone="primary">{t.copy}</CopyPromptButton>
          <PromptDialog />
        </div>
      </div>
      <div className="pv-agents__choice">
        <h3 className="ui-chrome">{t.byHand}</h3>
        <div className="pv-agents__controls">
          <SegmentedControl
            label={t.agent}
            options={agentIds.map((id) => ({
              value: id,
              label: names[id],
              icon: marks[id],
            }))}
            value={agent}
            onValueChange={setAgent}
          />
          <PackageManagerControl />
        </div>
      </div>
      <div className="pv-agents__ways">
        <Way
          title={t.skill}
          text={t.skillText}
          label={t.command}
          command={commands.skill}
          note={t.skillNote(agent)}
          request={t.skillRequest}
        />
        <Way
          title="MCP"
          text={t.mcpText}
          label={agent === "other" ? t.configuration : t.command}
          command={commands.mcp}
          note={t.mcpNote(agent)}
          request={t.mcpRequest}
        />
      </div>
    </section>
  );
}
