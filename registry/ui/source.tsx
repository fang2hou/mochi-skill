"use client";

import { type ComponentProps, type CSSProperties, useState } from "react";
import { classes } from "./part";
import { pressClass } from "./press";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardDetail,
  PreviewCardHead,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./preview-card";
import { useUiText } from "./ui-text";
import "./source.css";

export interface Source {
  readonly title: string;
  // Where it lies: a folder, a system, a site.
  readonly place: string;
  // The words the statement rests on.
  readonly excerpt?: string;
  readonly href?: string;
}

const useSourceText = (label: string | undefined) =>
  useUiText(
    {
      ja: { label: "出典" },
      zh: { label: "来源" },
      "zh-Hant": { label: "來源" },
      ko: { label: "출처" },
      en: { label: "Sources" },
    },
    { label },
  ).label;

export interface SourceMarkProps {
  readonly source: Source;
  // Its place in the list under the answer, from 1.
  readonly number: number;
  readonly side?: PreviewCardContentProps["side"];
  readonly label?: string;
  readonly className?: string;
  readonly style?: CSSProperties;
}

// The small number after a statement. It leads to the source; without an address a press shows the card.
export function SourceMark({
  source,
  number,
  side,
  label,
  className,
  style,
}: SourceMarkProps) {
  const [open, setOpen] = useState(false);
  const word = useUiText(
    {
      ja: { label: "出典" },
      zh: { label: "来源" },
      "zh-Hant": { label: "來源" },
      ko: { label: "출처" },
      en: { label: "Source" },
    },
    { label },
  ).label;
  const { title, place, excerpt, href } = source;
  return (
    <span className="ui-source-mark__hold ui-chrome" data-unspoken>
      {/* Keeps the number on the line of the word before it. */}
      {"\u2060"}
      <PreviewCard open={open} onOpenChange={setOpen}>
        <PreviewCardTrigger
          delay={200}
          href={href}
          render={
            href === undefined ? (
              <button type="button" onClick={() => setOpen(true)} />
            ) : undefined
          }
          aria-label={`${word} ${number} ${title}`}
          className={classes(
            "ui-source-mark ui-tabular",
            pressClass,
            className,
          )}
          style={style}
        >
          {number}
        </PreviewCardTrigger>
        <PreviewCardContent side={side}>
          <PreviewCardHead>
            <PreviewCardTitle>{title}</PreviewCardTitle>
            <PreviewCardDetail items={[place]} />
          </PreviewCardHead>
          {excerpt !== undefined && (
            <PreviewCardText className="ui-source-excerpt">
              {excerpt}
            </PreviewCardText>
          )}
        </PreviewCardContent>
      </PreviewCard>
    </span>
  );
}

export interface SourceListProps extends Omit<
  ComponentProps<"section">,
  "children"
> {
  readonly sources: readonly Source[];
  readonly label?: string;
}

// The sources under an answer, in the order of their numbers.
export function SourceList({
  sources,
  label,
  className,
  ...rest
}: SourceListProps) {
  const heading = useSourceText(label);
  return (
    <section
      aria-label={heading}
      {...rest}
      className={classes("ui-source-list", className)}
    >
      <span className="ui-label" aria-hidden>
        {heading}
      </span>
      <ol className="ui-source-list__items">
        {sources.map(({ title, place, href }, index) => {
          const content = (
            <>
              <span
                className="ui-source-list__number ui-tabular ui-chrome"
                aria-hidden
              >
                {index + 1}
              </span>
              <span className="ui-source-list__lines ui-ink-box">
                <span className="ui-source-list__title">{title}</span>{" "}
                <span className="ui-source-list__place">{place}</span>
              </span>
            </>
          );
          return (
            <li key={`${index} ${title}`}>
              {href === undefined ? (
                <span className="ui-source-list__row">{content}</span>
              ) : (
                <a className={`ui-source-list__row ${pressClass}`} href={href}>
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
