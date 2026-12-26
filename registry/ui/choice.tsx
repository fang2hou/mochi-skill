"use client";

import { type ReactNode, useRef } from "react";
import { useMarking } from "./marked-text";
import { classes } from "./part";
import { pressClass } from "./press";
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
}

// A control with its text; a press on either of them works it.
export function Choice({
  control,
  children,
  description,
  card = false,
  controlAtEnd = false,
  className,
}: ChoiceProps) {
  const words = useRef<HTMLSpanElement>(null);
  const { noteStart, hasMarked } = useMarking();
  return (
    <label
      className={classes(
        "ui-choice ui-touch",
        card && `ui-choice--card ui-lined ${pressClass}`,
        controlAtEnd && "ui-choice--end",
        className,
      )}
      onPointerDown={noteStart}
      onClick={(event) => {
        // Who drags over the description takes its words along and chooses nothing.
        if (
          words.current?.contains(event.target as Node) === true &&
          hasMarked(event, words.current)
        )
          event.preventDefault();
      }}
    >
      <span className="ui-choice__control">{control}</span>
      <span className="ui-choice__text">
        <span className="ui-choice__label">{children}</span>
        {description !== undefined && (
          <span ref={words} className="ui-choice__description ui-content">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}
