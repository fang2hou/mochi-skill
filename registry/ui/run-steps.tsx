"use client";

import type { ComponentProps, ReactNode } from "react";
import { classes } from "./part";
import {
  RunLine,
  type RunOpenProps,
  useRunAnnouncement,
  useRunOpen,
} from "./run-line";
import {
  finishedText,
  type RunState,
  runStateOf,
  type RunStepState,
  underWayText,
} from "./run-state";
import { formatSeconds } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import "./run-steps.css";

export type { RunStepState } from "./run-state";

export interface RunStep {
  readonly id: string;
  readonly state: RunStepState;
  // One sentence: what it does, or did.
  readonly text: string;
  // Opens under the sentence: what was found, `ToolCallDetail`, `TerminalOutput`, an error.
  readonly detail?: ReactNode;
  readonly tookMs?: number;
}

export interface RunStepListProps extends Omit<
  ComponentProps<"ol">,
  "children"
> {
  readonly steps: readonly RunStep[];
}

// The steps alone, for a place that has a heading of its own.
export function RunStepList({ steps, className, ...rest }: RunStepListProps) {
  return (
    <ol {...rest} className={classes("ui-run-steps__list", className)}>
      {steps.map(({ id, ...step }) => (
        <li key={id} className="ui-run-steps__step">
          <RunLine {...step} />
        </li>
      ))}
    </ol>
  );
}

export interface RunStepsProps
  extends Omit<ComponentProps<"div">, "children">, RunOpenProps {
  readonly steps: readonly RunStep[];
  // When the work began; the clock runs from here until `tookMs` is known.
  readonly since?: number;
  readonly tookMs?: number;
  readonly runningLabel?: string;
  readonly doneLabel?: string;
  readonly failedLabel?: string;
}

export function RunSteps({
  steps,
  since,
  tookMs,
  open,
  defaultOpen,
  onOpenChange,
  runningLabel,
  doneLabel,
  failedLabel,
  className,
  ...rest
}: RunStepsProps) {
  const locale = useUiLocale();
  const { failed } = useUiText(
    {
      ja: { failed: "途中で止まりました" },
      zh: { failed: "中途停下了" },
      ko: { failed: "도중에 멈췄습니다" },
      en: { failed: "Stopped partway" },
    },
    { failed: failedLabel },
  );
  const states = steps.map((step) => step.state);
  const state = runStateOf(states);
  const at = states.findIndex(
    (each) => each === "running" || each === "waiting",
  );
  const labels: Readonly<Record<RunState, string>> = {
    running:
      runningLabel ??
      underWayText(at === -1 ? steps.length || 1 : at + 1, locale),
    done:
      doneLabel ??
      finishedText(states.filter((each) => each === "done").length, locale),
    failed,
  };
  const [isOpen, setOpen] = useRunOpen(state, {
    open,
    defaultOpen,
    onOpenChange,
  });
  const region = useRunAnnouncement(
    state,
    state === "running"
      ? steps.find((step) => step.state === "running")?.text
      : tookMs === undefined
        ? labels[state]
        : `${labels[state]} ${formatSeconds(tookMs, locale)}`,
  );
  return (
    <div {...rest} className={classes("ui-run-steps", className)}>
      <RunLine
        strong
        state={state}
        text={labels[state]}
        variants={
          state === "running"
            ? [doneLabel ?? finishedText(steps.length, locale)]
            : []
        }
        since={since}
        tookMs={tookMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={<RunStepList steps={steps} />}
      />
      {region}
    </div>
  );
}
