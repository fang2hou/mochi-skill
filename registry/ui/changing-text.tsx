"use client";

import { Component, createRef, type RefObject } from "react";
import {
  type LetterPassage,
  letterPassage,
  type SeenText,
} from "./letter-passage";
import { type PartProps, usePart } from "./part";
import "./changing-text.css";

interface LettersProps {
  readonly text: string;
  readonly carried?: RefObject<SeenText | null> | undefined;
}

// A class, for only `getSnapshotBeforeUpdate` sees the letters where they are before React writes the new ones.
class Letters extends Component<LettersProps> {
  readonly #text = createRef<HTMLSpanElement>();
  readonly #stage = createRef<HTMLSpanElement>();
  #passage: LetterPassage | undefined;

  override componentDidMount() {
    const text = this.#text.current;
    const stage = this.#stage.current;
    const root = text?.parentElement;
    if (text && stage && root) this.#passage = letterPassage(root, text, stage);
    const { carried } = this.props;
    if (!carried?.current) return;
    this.#passage?.arrive(carried.current);
    carried.current = null;
  }

  override getSnapshotBeforeUpdate(before: LettersProps): SeenText | null {
    if (before.text === this.props.text) return null;
    return this.#passage?.seen() ?? null;
  }

  override componentDidUpdate(
    before: LettersProps,
    _: unknown,
    seen: SeenText | null,
  ) {
    if (before.text === this.props.text) return;
    if (seen === null) this.#passage?.end();
    else this.#passage?.pass(seen);
  }

  override componentWillUnmount() {
    const { carried } = this.props;
    if (carried) carried.current = this.#passage?.seen() ?? null;
    this.#passage?.end();
  }

  override render() {
    return (
      <>
        <span ref={this.#text}>{this.props.text}</span>
        <span
          ref={this.#stage}
          className="ui-changing-text__passage ui-chrome"
          aria-hidden
        />
      </>
    );
  }
}

export interface ChangingTextProps extends Omit<PartProps<"span">, "children"> {
  readonly text: string;
  // One ref for all the places a text may move between, such as a row that turns into a button: its letters go on there.
  readonly carried?: RefObject<SeenText | null>;
}

// A short text, a figure or a command that changes. The letters both have stay as they are; one that goes and the one
// that comes pass each other, so there is ink in the place at every moment.
export function ChangingText({ text, carried, ...rest }: ChangingTextProps) {
  const props = {
    ...rest,
    children: <Letters text={text} carried={carried} />,
  };
  return usePart("span", "ui-changing-text", props);
}
