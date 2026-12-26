"use client";

import { type ComponentProps, useState } from "react";
import { classes } from "./part";
import "./spoken-text.css";

interface Piece {
  readonly start: number;
  readonly text: string;
}

export interface SpokenTextProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  // What is settled: the words that were recognised for good, or those the agent has said.
  readonly text: string;
  // What follows it and is quieter: words still uncertain, or still to be said.
  readonly rest?: string;
}

// Text that comes with a voice. Words that settle turn to full ink where they stand.
export function SpokenText({
  text,
  rest = "",
  className,
  ...others
}: SpokenTextProps) {
  const [pieces, setPieces] = useState<readonly Piece[]>(() => [
    { start: 0, text },
  ]);
  const known = pieces.map((piece) => piece.text).join("");
  if (known !== text)
    setPieces(
      known !== "" && text.startsWith(known)
        ? [...pieces, { start: known.length, text: text.slice(known.length) }]
        : [{ start: 0, text }],
    );
  return (
    <span {...others} className={classes("ui-spoken-text", className)}>
      {pieces.map((piece) => (
        <span
          key={piece.start}
          className="ui-spoken-text__settled"
          data-new={piece.start > 0 || undefined}
        >
          {piece.text}
        </span>
      ))}
      {rest !== "" && <span className="ui-spoken-text__rest">{rest}</span>}
    </span>
  );
}
