import type { CSSProperties, ReactNode } from "react";
import { classes } from "./part";
import { pressClass, pressWholeClass } from "./press";
import "./choice.css";

export interface ChoiceProps {
  // The check box, the radio or the switch.
  readonly control: ReactNode;
  readonly children: ReactNode;
  readonly description?: ReactNode;
  // A frame around it that shows what is chosen, for a few weighty options.
  readonly card?: boolean;
  // Puts the control behind the text, at the end of the line.
  readonly controlAtEnd?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
}

// A control with its text; a press on either of them works it.
export function Choice({
  control,
  children,
  description,
  card = false,
  controlAtEnd = false,
  className,
  style,
}: ChoiceProps) {
  return (
    <label
      className={classes(
        `ui-choice ui-touch ${pressWholeClass}`,
        card && `ui-choice--card ui-lined ${pressClass}`,
        controlAtEnd && "ui-choice--end",
        className,
      )}
      style={style}
    >
      <span className="ui-choice__control">{control}</span>
      <span className="ui-choice__text">
        <span className="ui-choice__label">{children}</span>
        {description !== undefined && (
          <span className="ui-choice__description">{description}</span>
        )}
      </span>
    </label>
  );
}
