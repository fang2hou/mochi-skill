"use client";

import type { ComponentProps, ReactNode } from "react";
import { SubAgentIcon } from "./agent-icons";
import { classes } from "./part";
import {
  RunLine,
  type RunOpenProps,
  useRunAnnouncement,
  useRunOpen,
} from "./run-line";
import type { RunState } from "./run-state";
import { type RunStep, RunStepList } from "./run-steps";
import { useUiText } from "./ui-text";
import "./sub-agent.css";

export interface SubAgentProps
  extends Omit<ComponentProps<"div">, "children">, RunOpenProps {
  // What it is called by its task: 経費の確認担当.
  readonly name: string;
  // What it was asked to do, in one sentence.
  readonly text: string;
  readonly state: RunState;
  readonly steps?: readonly RunStep[];
  // What it reported back.
  readonly result?: ReactNode;
  readonly resultLabel?: string;
  readonly since?: number;
  readonly tookMs?: number;
}

export function SubAgent({
  name,
  text,
  state,
  steps = [],
  result,
  resultLabel,
  since,
  tookMs,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ...rest
}: SubAgentProps) {
  const words = useUiText(
    {
      ja: { result: "報告" },
      zh: { result: "汇报" },
      "zh-Hant": { result: "回報" },
      ko: { result: "보고" },
      en: { result: "Report" },
    },
    { result: resultLabel },
  );
  const [isOpen, setOpen] = useRunOpen(state, {
    open,
    defaultOpen,
    onOpenChange,
  });
  const region = useRunAnnouncement(state, `${name} ${text}`);
  const hasDetail = steps.length > 0 || result !== undefined;
  return (
    <div {...rest} className={classes("ui-sub-agent", className)}>
      <RunLine
        state={state}
        icon={SubAgentIcon}
        lead={name}
        text={text}
        since={since}
        tookMs={tookMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={
          hasDetail ? (
            <div className="ui-sub-agent__detail">
              {steps.length > 0 && <RunStepList steps={steps} />}
              {result !== undefined && (
                <div className="ui-sub-agent__result">
                  <span className="ui-label">{words.result}</span>
                  <div>{result}</div>
                </div>
              )}
            </div>
          ) : undefined
        }
      />
      {region}
    </div>
  );
}
