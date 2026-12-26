import { Copy } from "lucide-react";
import { ChangingText } from "../../registry/ui/changing-text";
import { Exchange } from "../../registry/ui/exchange";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { Tooltip } from "../../registry/ui/tooltip";
import { useTexts } from "./language";
import { PackageManagerControl } from "./package-manager";
import { frameTexts } from "./texts";

interface CopyButtonProps {
  readonly text: string;
  readonly iconOnly?: boolean;
}

export function CopyButton({ text, iconOnly = false }: CopyButtonProps) {
  const t = useTexts(frameTexts);
  const { state, run } = useFeedback();
  const button = (
    <FeedbackButton
      tone="quiet"
      size="compact"
      className={iconOnly ? "pv-copy-icon" : undefined}
      aria-label={iconOnly ? t.copy : undefined}
      feedback={state}
      workingLabel={t.copying}
      doneLabel={t.copied}
      leading={<Icon icon={Copy} size={iconOnly ? 16 : 14} />}
      onClick={() => void run(() => navigator.clipboard.writeText(text))}
    >
      {iconOnly ? undefined : t.copy}
    </FeedbackButton>
  );
  return iconOnly ? <Tooltip label={t.copy}>{button}</Tooltip> : button;
}

// One line turns into another letter by letter; several lines, such as a configuration, are other content.
const formOf = (command: string) => (command.includes("\n") ? "lines" : "line");

interface CopyCommandProps {
  readonly command: string;
}

function CommandText({ command }: CopyCommandProps) {
  return (
    <Exchange value={formOf(command)} className="pv-command__body">
      <ScrollArea horizontal className="pv-command__scroll">
        <ChangingText
          render={<code />}
          className="pv-command__text"
          text={command}
        />
      </ScrollArea>
    </Exchange>
  );
}

export function CopyCommand({ command }: CopyCommandProps) {
  return (
    <div className="pv-command ui-holder">
      <CommandText command={command} />
      <CopyButton text={command} iconOnly />
    </div>
  );
}

interface CopyCommandWithChoiceProps extends CopyCommandProps {
  // It stands among blocks of code and has their copy button.
  readonly block?: boolean;
}

// With the package manager to choose above the command. The choice holds for the whole site.
export function CopyCommandWithChoice({
  command,
  block = false,
}: CopyCommandWithChoiceProps) {
  return (
    <div
      className={`pv-command pv-command--choice ui-holder${block ? " pv-command--block" : ""}`}
    >
      <div className="pv-command__head">
        <PackageManagerControl size="compact" />
        {block ? (
          <div className="pv-codeblock__copy">
            <CopyButton text={command} />
          </div>
        ) : (
          <CopyButton text={command} iconOnly />
        )}
      </div>
      <CommandText command={command} />
    </div>
  );
}
