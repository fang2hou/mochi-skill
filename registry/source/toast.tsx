import { X } from "lucide-react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { IconButton } from "./button.tsx";
import { Icon } from "./icon.tsx";

export function ToastStack({ children }: { readonly children: ReactNode }) {
  return createPortal(
    <div className="toast-stack">{children}</div>,
    document.body,
  );
}

export function Toast({
  children,
  urgent = false,
  action,
  onClose,
}: {
  readonly children: ReactNode;
  readonly urgent?: boolean;
  readonly action?: ReactNode;
  readonly onClose?: () => void;
}) {
  return (
    <div className="toast surface">
      <span className="toast__message" role={urgent ? "alert" : "status"}>
        {children}
      </span>
      {action}
      {onClose && (
        <IconButton
          label="通知を閉じる"
          tone="ghost"
          size="compact"
          onClick={onClose}
        >
          <Icon icon={X} />
        </IconButton>
      )}
    </div>
  );
}
