import type { ReactNode } from "react";
import { Badge } from "./badge.tsx";

export function ErrorBar({
  children,
  action,
  className,
}: {
  readonly children: ReactNode;
  readonly action?: ReactNode;
  readonly className?: string;
}) {
  return (
    <div
      className={
        className === undefined ? "error-bar" : `error-bar ${className}`
      }
      role="alert"
    >
      <Badge tone="danger-strong">失敗</Badge>
      <p className="error-bar__text">{children}</p>
      {action}
    </div>
  );
}
