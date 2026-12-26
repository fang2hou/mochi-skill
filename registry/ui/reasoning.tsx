"use client";

import type { ComponentProps, ReactNode } from "react";
import { ThinkingIcon } from "./agent-icons";
import { classes } from "./part";
import {
  RunLine,
  type RunOpenProps,
  useRunAnnouncement,
  useRunOpen,
} from "./run-line";
import { ScrollArea } from "./scroll-area";
import { useUiText } from "./ui-text";
import { useFollowEnd } from "./use-follow-end";
import "./reasoning.css";

export interface ReasoningProps
  extends Omit<ComponentProps<"div">, "children">, RunOpenProps {
  // It still thinks: open while the words come, one line afterwards.
  readonly thinking?: boolean;
  readonly since?: number;
  readonly tookMs?: number;
  readonly thinkingLabel?: string;
  readonly doneLabel?: string;
  // Its thoughts, as text or as what your renderer makes of them. Until there are any, the line stands alone.
  readonly children?: ReactNode;
}

export function Reasoning({
  thinking = false,
  since,
  tookMs,
  open,
  defaultOpen,
  onOpenChange,
  thinkingLabel,
  doneLabel,
  className,
  children,
  ...rest
}: ReasoningProps) {
  const text = useUiText(
    {
      ja: { thinking: "考えをまとめています", done: "考えをまとめました" },
      zh: { thinking: "正在思考", done: "思考完毕" },
      ko: { thinking: "생각을 정리하고 있습니다", done: "생각을 정리했습니다" },
      en: { thinking: "Thinking it through", done: "Thought it through" },
    },
    { thinking: thinkingLabel, done: doneLabel },
  );
  const state = thinking ? "running" : "done";
  const label = thinking ? text.thinking : text.done;
  const [isOpen, setOpen] = useRunOpen(state, {
    open,
    defaultOpen,
    onOpenChange,
  });
  const region = useRunAnnouncement(state, label);
  const follow = useFollowEnd();
  const isEmpty = children === undefined || children === "";
  return (
    <div {...rest} className={classes("ui-reasoning", className)}>
      <RunLine
        strong
        state={state}
        icon={ThinkingIcon}
        text={label}
        variants={thinking ? [text.done] : []}
        since={since}
        tookMs={tookMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={
          isEmpty ? undefined : (
            <ScrollArea viewportRef={follow} className="ui-reasoning__scroll">
              <div className="ui-reasoning__text ui-content">{children}</div>
            </ScrollArea>
          )
        }
      />
      {region}
    </div>
  );
}
