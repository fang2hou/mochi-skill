"use client";

import { Check, ChevronDown, Circle, X } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { useAnnouncement } from "./announcement";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import {
  finishedText,
  type RunState,
  runStateOf,
  type RunStepState,
  underWayText,
} from "./run-state";
import { Spinner } from "./spinner";
import { StableText } from "./stable-text";
import { formatSeconds } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import { useNow } from "./use-now";
import "./run-steps.css";

export type { RunStepState } from "./run-state";

export interface RunStep {
  readonly id: string;
  readonly state: RunStepState;
  // One sentence: what it does, or did.
  readonly text: string;
  // Opens under the sentence: what was found, a command, an error.
  readonly detail?: ReactNode;
  readonly tookMs?: number;
}

export interface RunStepsProps extends Omit<ComponentProps<"div">, "children"> {
  readonly steps: readonly RunStep[];
  // When the work began; the clock runs from here until `tookMs` is known.
  readonly since?: number;
  readonly tookMs?: number;
  // Open while it works and closed to one line once all is done, unless the user or this says otherwise.
  readonly open?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
  readonly runningLabel?: string;
  readonly doneLabel?: string;
  readonly failedLabel?: string;
}

// The last check is seen before the steps close.
const closeAfterMs = 900;

const time = (ms: number, locale: string) => (
  <span className="ui-run-steps__time ui-tabular">
    {formatSeconds(ms, locale)}
  </span>
);

function Clock({ since, locale }: { since: number; locale: string }) {
  return time(useNow(1000) - since, locale);
}

// A state it already had when it came into the page is not drawn anew.
function StateIcon({ state }: { readonly state: RunStepState }) {
  const [first] = useState(state);
  return (
    <span className="ui-run-steps__icon" data-state={state}>
      {state === "running" ? (
        <Spinner />
      ) : state === "failed" ? (
        <Icon icon={X} />
      ) : state === "waiting" ? (
        <Icon icon={Circle} size={12} />
      ) : first === "done" ? (
        <Icon icon={Check} />
      ) : (
        <DrawnCheck size={16} />
      )}
    </span>
  );
}

function Step({
  step,
  stateText,
  locale,
}: {
  readonly step: RunStep;
  readonly stateText: string;
  readonly locale: string;
}) {
  const { state, text, detail, tookMs } = step;
  const line = (
    <span className="ui-run-steps__text">
      <span className="ui-spoken">{stateText} </span>
      {text}
      {tookMs !== undefined && <> {time(tookMs, locale)}</>}
      {detail !== undefined && (
        <span className="ui-run-steps__chevron">
          <Icon icon={ChevronDown} size={14} />
        </span>
      )}
    </span>
  );
  // The icon stands outside the row: a detail that arrives together with the end of the step must not mount it anew,
  // or its check would not be drawn.
  return (
    <li className="ui-run-steps__step" data-state={state}>
      <StateIcon state={state} />
      {detail === undefined ? (
        <div className="ui-run-steps__row">{line}</div>
      ) : (
        <Collapsible>
          <CollapsibleTrigger
            render={<button type="button" className="ui-run-steps__row" />}
          >
            {line}
          </CollapsibleTrigger>
          <CollapsiblePanel className="ui-run-steps__detail">
            {detail}
          </CollapsiblePanel>
        </Collapsible>
      )}
    </li>
  );
}

function useSettled(state: RunState): boolean {
  const done = state === "done";
  const [settled, setSettled] = useState(done);
  if (!done && settled) setSettled(false);
  useEffect(() => {
    if (!done) return undefined;
    const timer = window.setTimeout(() => setSettled(true), closeAfterMs);
    return () => window.clearTimeout(timer);
  }, [done]);
  return settled;
}

export function RunSteps({
  steps,
  since,
  tookMs,
  open,
  onOpenChange,
  runningLabel,
  doneLabel,
  failedLabel,
  className,
  ...rest
}: RunStepsProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: {
        failed: "途中で止まりました",
        stepDone: "完了",
        stepRunning: "実行中",
        stepWaiting: "待機中",
        stepFailed: "失敗",
      },
      zh: {
        failed: "中途停下了",
        stepDone: "已完成",
        stepRunning: "进行中",
        stepWaiting: "等待中",
        stepFailed: "失败",
      },
      "zh-Hant": {
        failed: "中途停下了",
        stepDone: "已完成",
        stepRunning: "進行中",
        stepWaiting: "等待中",
        stepFailed: "失敗",
      },
      ko: {
        failed: "도중에 멈췄습니다",
        stepDone: "완료",
        stepRunning: "진행 중",
        stepWaiting: "대기 중",
        stepFailed: "실패",
      },
      en: {
        failed: "Stopped partway",
        stepDone: "Done",
        stepRunning: "Running",
        stepWaiting: "Waiting",
        stepFailed: "Failed",
      },
    },
    { failed: failedLabel },
  );
  const stateTexts: Readonly<Record<RunStepState, string>> = {
    done: text.stepDone,
    running: text.stepRunning,
    waiting: text.stepWaiting,
    failed: text.stepFailed,
  };
  const states = steps.map((step) => step.state);
  const state = runStateOf(states);
  const at = states.findIndex(
    (each) => each === "running" || each === "waiting",
  );
  const runningText =
    runningLabel ??
    underWayText(at === -1 ? steps.length || 1 : at + 1, locale);
  const labels: Readonly<Record<RunState, string>> = {
    running: runningText,
    done:
      doneLabel ??
      finishedText(states.filter((each) => each === "done").length, locale),
    failed: text.failed,
  };
  const [chosen, setChosen] = useState<boolean>();
  const settled = useSettled(state);
  const isOpen = open ?? chosen ?? !settled;

  const { region, announce } = useAnnouncement();
  const said =
    state === "running"
      ? steps.find((step) => step.state === "running")?.text
      : tookMs === undefined
        ? labels[state]
        : `${labels[state]} ${formatSeconds(tookMs, locale)}`;
  const wasRunning = useRef(false);
  useEffect(() => {
    if (said !== undefined && (state === "running" || wasRunning.current))
      announce(said);
    if (state === "running") wasRunning.current = true;
  }, [said, state, announce]);

  return (
    <div {...rest} className={classes("ui-run-steps", className)}>
      <Collapsible
        open={isOpen}
        onOpenChange={(next) => {
          setChosen(next);
          onOpenChange?.(next);
        }}
      >
        <CollapsibleTrigger
          render={
            <button
              type="button"
              className="ui-run-steps__head"
              data-state={state}
            />
          }
        >
          <StateIcon state={state} />
          <StableText
            current={labels[state]}
            className="ui-tabular"
            variants={
              state === "running"
                ? [doneLabel ?? finishedText(steps.length, locale)]
                : []
            }
          />
          {tookMs !== undefined
            ? time(tookMs, locale)
            : since !== undefined &&
              state === "running" && <Clock since={since} locale={locale} />}
          <span className="ui-run-steps__chevron">
            <Icon icon={ChevronDown} size={14} />
          </span>
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <ol className="ui-run-steps__list">
            {steps.map((step) => (
              <Step
                key={step.id}
                step={step}
                stateText={stateTexts[step.state]}
                locale={locale}
              />
            ))}
          </ol>
        </CollapsiblePanel>
      </Collapsible>
      {region}
    </div>
  );
}
