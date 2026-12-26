import { Check, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Icon } from "./icon";
import { classes } from "./part";
import { popMotion } from "./presence";
import { ScrollArea } from "./scroll-area";
import "./option-list.css";

export type OptionSide = "top" | "bottom" | "left" | "right";
export type OptionAlign = "start" | "center" | "end";

export const optionPopupClass = (className?: string) =>
  classes("ui-option-popup ui-chrome ui-holder", popMotion, className);

export const optionClass = (className?: string) =>
  classes("ui-option ui-hover-fade ui-touch", className);

// Names the figures in the cells of the rows below it.
export interface OptionColumnsProps {
  // What the figures are per, over the labels.
  readonly unit?: string;
  readonly names: readonly string[];
}

export function OptionColumns({ unit, names }: OptionColumnsProps) {
  return (
    <div className="ui-option-columns" aria-hidden>
      <span className="ui-option-columns__unit">{unit}</span>
      {names.map((name) => (
        <strong key={name} className="ui-option__cell">
          {name}
        </strong>
      ))}
    </div>
  );
}

interface OptionScrollProps {
  // Stays above the rows while they scroll.
  readonly head?: ReactNode;
  readonly children: ReactNode;
}

export function OptionScroll({ head, children }: OptionScrollProps) {
  return (
    <ScrollArea className="ui-option-scroll" header={head}>
      {children}
    </ScrollArea>
  );
}

export interface OptionFaceProps {
  readonly icon?: LucideIcon;
  // A badge or a short text after the label.
  readonly tag?: ReactNode;
  // A second line under the label.
  readonly description?: ReactNode;
  // One figure for each column of the head.
  readonly cells?: readonly string[];
}

interface OptionRowProps extends OptionFaceProps {
  // The label, wrapped in the part that names the option for the library.
  readonly label: ReactNode;
  // The same label as plain text, which holds the width of its bold form.
  readonly text: string | undefined;
}

export function OptionRow({
  icon,
  tag,
  description,
  cells,
  label,
  text,
}: OptionRowProps) {
  const check = <Icon icon={Check} className="ui-option__check" />;
  return (
    <>
      {cells !== undefined && check}
      {icon !== undefined && <Icon icon={icon} />}
      <span className="ui-option__text ui-ink-box">
        <span className="ui-option__line">
          <span className="ui-option__label ui-bold-room" data-text={text}>
            {label}
          </span>
          {tag}
        </span>
        {description !== undefined && (
          <span className="ui-option__description">{description}</span>
        )}
      </span>
      {cells?.map((cell, column) => (
        <span key={column} className="ui-option__cell ui-tabular">
          {cell}
        </span>
      ))}
      {cells === undefined && check}
    </>
  );
}

export const plainText = (children: ReactNode) =>
  typeof children === "string" ? children : undefined;
