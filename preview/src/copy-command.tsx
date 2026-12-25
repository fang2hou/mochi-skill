import { Copy } from "lucide-react";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { installCommand } from "./demos";

interface CopyCommandProps {
  readonly item: string;
}

export function CopyCommand({ item }: CopyCommandProps) {
  const { state, run } = useFeedback();
  const command = installCommand(item);
  return (
    <div className="pv-command">
      <code className="pv-command__text">{command}</code>
      <FeedbackButton
        tone="quiet"
        size="compact"
        feedback={state}
        workingLabel="正在复制"
        doneLabel="已复制"
        leading={<Icon icon={Copy} size={14} />}
        onClick={() => void run(() => navigator.clipboard.writeText(command))}
      >
        复制
      </FeedbackButton>
    </div>
  );
}
