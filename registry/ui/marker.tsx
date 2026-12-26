import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Icon } from "./icon";
import { classes, type PartProps, usePart } from "./part";
import { ShimmerText } from "./shimmer-text";
import "./marker.css";

export interface MarkerProps extends PartProps<"div"> {
  // Between two lines, for a date or where something new begins.
  readonly line?: boolean;
  readonly icon?: LucideIcon;
  // Instead of the icon, such as a `Spinner`.
  readonly leading?: ReactNode;
  // Something goes on: light passes over the words, and a screen reader says them.
  readonly working?: boolean;
  // One small button, such as try again.
  readonly action?: ReactNode;
}

// One line in a conversation that nobody has said.
export function Marker({
  line = false,
  icon,
  leading,
  working = false,
  action,
  children,
  ...rest
}: MarkerProps) {
  const props = {
    role: working ? "status" : undefined,
    ...rest,
    children: (
      <>
        <span className="ui-marker__body">
          {(leading !== undefined || icon !== undefined) && (
            <span className="ui-marker__leading">
              {leading ?? (icon !== undefined && <Icon icon={icon} />)}
            </span>
          )}
          <span className="ui-marker__text">
            {working ? <ShimmerText>{children}</ShimmerText> : children}
          </span>
        </span>
        {action}
      </>
    ),
  };
  return usePart(
    "div",
    classes("ui-marker", line && "ui-marker--line ui-chrome"),
    props,
  );
}
