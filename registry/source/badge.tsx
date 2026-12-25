import type { ReactNode } from "react";

export type BadgeTone =
  | "neutral"
  | "accent"
  | "warning"
  | "danger"
  | "danger-strong"
  | "success"
  | "ai";

interface BadgeProps {
  readonly tone: BadgeTone;
  readonly size?: "regular" | "row";
  readonly leading?: ReactNode;
  readonly children: ReactNode;
}

export function Badge({
  tone,
  size = "regular",
  leading,
  children,
}: BadgeProps) {
  return (
    <span className={`badge badge--${tone} badge--${size}`}>
      {leading}
      <span className="tabular">{children}</span>
    </span>
  );
}
