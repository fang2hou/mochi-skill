"use client";

import { Check, ChevronDown, Circle, type LucideIcon, X } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { useAnnouncement } from "./announcement";
import { ChangingText } from "./changing-text";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { Exchange } from "./exchange";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import type { SeenText } from "./letter-passage";
import { classes } from "./part";
import { pressClass } from "./press";
import type { RunState, RunStepState } from "./run-state";
import { Spinner } from "./spinner";
import { StableText } from "./stable-text";
import { formatSeconds } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import { useNow } from "./use-now";
import "./run-line.css";

// The end of the work is seen before its detail closes.
const closeAfterMs = 900;
// What took less would read as no seconds at all.
const shortestMs = 500;

export interface RunOpenProps {
  // Open while it works and closed to one line once it is done, unless the user or this says otherwise.
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
}

export function useRunOpen(
  state: RunState,
  { open, defaultOpen, onOpenChange }: RunOpenProps,
  // Work of a second or two would only flicker; it opens when it fails.
  whileRunning = true,
): readonly [open: boolean, setOpen: (open: boolean) => void] {
  const done = state === "done";
  const [chosen, setChosen] = useState(defaultOpen);
  const [settled, setSettled] = useState(done);
  if (!done && settled) setSettled(false);
  useEffect(() => {
    if (!done) return undefined;
    const timer = window.setTimeout(() => setSettled(true), closeAfterMs);
    return () => window.clearTimeout(timer);
  }, [done]);
  return [
    open ?? chosen ?? (whileRunning ? !settled : state === "failed"),
    (next) => {
      setChosen(next);
      onOpenChange?.(next);
    },
  ];
}

// Says what is going on while it runs, and how it ended. What was over before it came into the page is not news.
export function useRunAnnouncement(
  state: RunStepState,
  said: string | undefined,
): ReactNode {
  const { region, announce } = useAnnouncement();
  const wasRunning = useRef(false);
  useEffect(() => {
    if (said !== undefined && (state === "running" || wasRunning.current))
      announce(said);
    if (state === "running") wasRunning.current = true;
  }, [said, state, announce]);
  return region;
}

interface RunIconProps {
  readonly state: RunStepState;
  // Stands in the place of the check, for a line whose kind matters more than its end.
  readonly icon?: LucideIcon;
}

// A state it already had when it came into the page is not drawn anew.
export function RunIcon({ state, icon }: RunIconProps) {
  const [first] = useState(state);
  const ofKind =
    icon !== undefined && state !== "running" && state !== "failed";
  return (
    <Exchange
      value={ofKind ? "kind" : state}
      glides={false}
      className="ui-run-line__icon"
    >
      <span
        className="ui-run-line__sign"
        data-state={state}
        data-kind={icon !== undefined || undefined}
      >
        {state === "running" ? (
          <Spinner />
        ) : state === "failed" ? (
          <Icon icon={X} />
        ) : icon !== undefined ? (
          <Icon icon={icon} />
        ) : state === "waiting" ? (
          <Icon icon={Circle} size={12} />
        ) : first === "done" ? (
          <Icon icon={Check} />
        ) : (
          <DrawnCheck size={16} />
        )}
      </span>
    </Exchange>
  );
}

function RunTime({ ms }: { readonly ms: number }) {
  return (
    <span className="ui-run-line__time ui-tabular">
      {formatSeconds(ms, useUiLocale())}
    </span>
  );
}

function RunClock({ since }: { readonly since: number }) {
  return <RunTime ms={useNow(1000) - since} />;
}

export interface RunLineProps
  extends Omit<ComponentProps<"div">, "children">, RunIconProps {
  // One sentence: what it does, or did.
  readonly text: string;
  // Before the sentence: who does it.
  readonly lead?: string;
  // The other forms the sentence takes, so the time after it does not move.
  readonly variants?: readonly string[];
  // Leads the lines under it.
  readonly strong?: boolean;
  // When it began; the clock runs from here until `tookMs` is known.
  readonly since?: number;
  readonly tookMs?: number;
  // Opens under the line.
  readonly detail?: ReactNode;
  readonly open?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
}

// The one shape of everything an agent does: an icon, a sentence, the time, and what lies behind it.
export function RunLine({
  state,
  icon,
  text,
  lead,
  variants = [],
  strong = false,
  since,
  tookMs,
  detail,
  open,
  onOpenChange,
  className,
  ...rest
}: RunLineProps) {
  const states = useUiText({
    ja: {
      done: "完了",
      running: "実行中",
      waiting: "待機中",
      failed: "失敗",
    },
    zh: {
      done: "已完成",
      running: "进行中",
      waiting: "等待中",
      failed: "失败",
    },
    "zh-Hant": {
      done: "已完成",
      running: "進行中",
      waiting: "等待中",
      failed: "失敗",
    },
    ko: {
      done: "완료",
      running: "진행 중",
      waiting: "대기 중",
      failed: "실패",
    },
    en: {
      done: "Done",
      running: "Running",
      waiting: "Waiting",
      failed: "Failed",
    },
  });
  const carried = useRef<SeenText>(null);
  const line = (
    <span className="ui-run-line__text">
      <span className="ui-spoken">{states[state]} </span>
      {lead !== undefined && (
        <>
          <span className="ui-run-line__lead">{lead}</span>{" "}
        </>
      )}
      {variants.length > 0 ? (
        <StableText
          className="ui-tabular"
          current={text}
          variants={variants}
          carried={carried}
        />
      ) : (
        <ChangingText text={text} carried={carried} />
      )}{" "}
      {tookMs !== undefined
        ? tookMs >= shortestMs && <RunTime ms={tookMs} />
        : since !== undefined &&
          state === "running" && <RunClock since={since} />}
      {detail !== undefined && (
        <span className="ui-run-line__chevron">
          <Icon icon={ChevronDown} size={14} />
        </span>
      )}
    </span>
  );
  // The icon stands outside the row: a detail that arrives together with the end of the work must not mount it anew,
  // or its check would not be drawn.
  return (
    <div
      {...rest}
      className={classes("ui-run-line", className)}
      data-state={state}
      data-strong={strong || undefined}
    >
      <RunIcon state={state} icon={icon} />
      {detail === undefined ? (
        <div className="ui-run-line__row">{line}</div>
      ) : (
        <Collapsible
          open={open}
          onOpenChange={onOpenChange}
          className="ui-chrome"
        >
          <CollapsibleTrigger
            render={
              <button
                type="button"
                className={`ui-run-line__row ${pressClass}`}
              />
            }
          >
            {line}
          </CollapsibleTrigger>
          <CollapsiblePanel className="ui-run-line__detail ui-content">
            {detail}
          </CollapsiblePanel>
        </Collapsible>
      )}
    </div>
  );
}
