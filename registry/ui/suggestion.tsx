"use client";

import type { LucideIcon } from "lucide-react";
import {
  Children,
  type ComponentProps,
  createContext,
  use,
  useMemo,
} from "react";
import { Button, type ButtonProps } from "./button";
import { Icon } from "./icon";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import "./suggestion.css";

interface SuggestionState {
  readonly send: ((prompt: string) => void) | undefined;
  readonly disabled: boolean;
}

const SuggestionContext = createContext<SuggestionState>({
  send: undefined,
  disabled: false,
});

export interface SuggestionListProps extends ComponentProps<"ul"> {
  // One press sends the words; the same function as `onSend` of the `Composer`.
  readonly onSend?: (prompt: string) => void;
  // While the agent works.
  readonly disabled?: boolean;
  // Equal columns for the start of a conversation, or one after the other below an answer.
  readonly layout?: "wrap" | "grid";
  readonly label?: string;
}

export function SuggestionList({
  onSend,
  disabled = false,
  layout = "wrap",
  label,
  className,
  children,
  ...rest
}: SuggestionListProps) {
  const text = useUiText(
    {
      ja: { label: "質問の候補" },
      zh: { label: "可以这样问" },
      "zh-Hant": { label: "可以這樣問" },
      ko: { label: "추천 질문" },
      en: { label: "Suggestions" },
    },
    { label },
  );
  const state = useMemo(() => ({ send: onSend, disabled }), [onSend, disabled]);
  return (
    <SuggestionContext value={state}>
      <ul
        aria-label={text.label}
        {...rest}
        className={classes(
          "ui-suggestion-list",
          layout === "grid" && "ui-suggestion-list--grid",
          className,
        )}
      >
        {Children.map(children, (child) => (
          <li>{child}</li>
        ))}
      </ul>
    </SuggestionContext>
  );
}

export interface SuggestionProps extends Omit<
  ButtonProps,
  "tone" | "size" | "leading" | "trailing" | "children"
> {
  readonly icon?: LucideIcon;
  // What is sent when it is more than what the button says.
  readonly prompt?: string;
  readonly children: string;
}

export function Suggestion({
  icon,
  prompt,
  children,
  disabled,
  className,
  onClick,
  ...rest
}: SuggestionProps) {
  const list = use(SuggestionContext);
  return (
    <Button
      tone="ghost"
      className={classes("ui-suggestion", className)}
      disabled={disabled ?? list.disabled}
      leading={icon === undefined ? undefined : <Icon icon={icon} />}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) list.send?.(prompt ?? children);
      }}
      {...rest}
    >
      {children}
    </Button>
  );
}
