import { Copy } from "lucide-react";
import { installCommand } from "../../tooling/brand";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { useTexts } from "./language";
import { frameTexts } from "./texts";

interface CopyButtonProps {
  readonly text: string;
}

export function CopyButton({ text }: CopyButtonProps) {
  const t = useTexts(frameTexts);
  const { state, run } = useFeedback();
  return (
    <FeedbackButton
      tone="quiet"
      size="compact"
      feedback={state}
      workingLabel={t.copying}
      doneLabel={t.copied}
      leading={<Icon icon={Copy} size={14} />}
      onClick={() => void run(() => navigator.clipboard.writeText(text))}
    >
      {t.copy}
    </FeedbackButton>
  );
}

interface CopyCommandProps {
  readonly item: string;
}

export function CopyCommand({ item }: CopyCommandProps) {
  const command = installCommand(item);
  return (
    <div className="pv-command">
      <code className="pv-command__text">{command}</code>
      <CopyButton text={command} />
    </div>
  );
}
