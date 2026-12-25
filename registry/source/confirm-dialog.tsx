import { type LucideIcon, X } from "lucide-react";
import { useId } from "react";
import { Button, IconButton } from "./button.tsx";
import { Dialog } from "./dialog.tsx";
import { Icon } from "./icon.tsx";

interface ConfirmDialogProps {
  readonly open: boolean;
  readonly icon: LucideIcon;
  readonly title: string;
  readonly body: string;
  readonly confirmLabel: string;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
}

export function ConfirmDialog({
  open,
  icon,
  title,
  body,
  confirmLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const titleId = useId();
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      labelledBy={titleId}
      className="confirm-dialog"
    >
      <header className="dialog-heading">
        <span className="dialog-heading__mark">
          <Icon icon={icon} size={20} />
        </span>
        <div className="dialog-heading__text">
          <h2 id={titleId} className="dialog-heading__title">
            {title}
          </h2>
          <p className="dialog-heading__sub">{body}</p>
        </div>
        <IconButton
          label="閉じる"
          tooltipAlign="end"
          tone="plain"
          className="dialog__close"
          onClick={onCancel}
        >
          <Icon icon={X} size={20} />
        </IconButton>
      </header>
      <div className="dialog__foot button-row">
        <Button tone="ghost" onClick={onCancel}>
          キャンセル
        </Button>
        <Button
          tone="primary"
          leading={<Icon icon={icon} />}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
    </Dialog>
  );
}
