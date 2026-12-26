import type { ReactNode } from "react";
import "./state-icon.css";

export interface StateIconProps {
  readonly off: ReactNode;
  readonly on: ReactNode;
}

// Two icons in one place, right inside a button with `aria-pressed`: the outline while it is off, the filled one while
// it is on.
export function StateIcon({ off, on }: StateIconProps) {
  return (
    <span className="ui-state-icon">
      {off}
      {on}
    </span>
  );
}
