import type { ReactNode } from "react";

export type ChipTone =
  | "neutral"
  | "quiet"
  | "accent"
  | "danger"
  | "warning"
  | "success"
  | "ai"
  | "white";

interface ChipProps {
  readonly tone: ChipTone;
  readonly leading?: ReactNode;
  readonly children: ReactNode;
}

export function Chip({ tone, leading, children }: ChipProps) {
  return (
    <span className={`chip chip--${tone}`}>
      {leading}
      <span className="tabular">{children}</span>
    </span>
  );
}
