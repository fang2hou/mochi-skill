"use client";

import { type LucideIcon, Wrench } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { FactList } from "./facts";
import { classes } from "./part";
import {
  RunLine,
  type RunOpenProps,
  useRunAnnouncement,
  useRunOpen,
} from "./run-line";
import type { RunState } from "./run-state";
import { ShimmerText } from "./shimmer-text";
import { useUiText } from "./ui-text";
import "./tool-call.css";

interface ToolCallContent {
  // What it was given: facts, or anything else such as a `CodeBlock`.
  readonly input?: readonly (readonly [name: string, value: ReactNode])[];
  readonly output?: ReactNode;
  // Why it failed, in the place of the output.
  readonly error?: ReactNode;
  readonly inputLabel?: string;
  readonly outputLabel?: string;
  readonly errorLabel?: string;
}

export interface ToolCallDetailProps extends ToolCallContent {
  readonly waitingLabel?: string;
}

// From input to output; also the `detail` of a step in `RunSteps`.
export function ToolCallDetail({
  input = [],
  output,
  error,
  inputLabel,
  outputLabel,
  errorLabel,
  waitingLabel,
}: ToolCallDetailProps) {
  const text = useUiText(
    {
      ja: {
        input: "渡した内容",
        output: "結果",
        error: "エラー",
        waiting: "結果を待っています",
      },
      zh: {
        input: "输入",
        output: "结果",
        error: "错误",
        waiting: "正在等待结果",
      },
      "zh-Hant": {
        input: "輸入",
        output: "結果",
        error: "錯誤",
        waiting: "正在等待結果",
      },
      ko: {
        input: "입력",
        output: "결과",
        error: "오류",
        waiting: "결과를 기다리고 있습니다",
      },
      en: {
        input: "Input",
        output: "Result",
        error: "Error",
        waiting: "Waiting for the result",
      },
    },
    {
      input: inputLabel,
      output: outputLabel,
      error: errorLabel,
      waiting: waitingLabel,
    },
  );
  const failed = error !== undefined;
  return (
    <div className="ui-tool-call__detail">
      {input.length > 0 && (
        <div className="ui-tool-call__part">
          <span className="ui-label">{text.input}</span>
          <FactList items={input} />
        </div>
      )}
      <div className="ui-tool-call__part" data-failed={failed || undefined}>
        <span className="ui-label">{failed ? text.error : text.output}</span>
        <div>
          {error ?? output ?? <ShimmerText>{text.waiting}</ShimmerText>}
        </div>
      </div>
    </div>
  );
}

export interface ToolCallProps
  extends
    Omit<ComponentProps<"div">, "children">,
    RunOpenProps,
    ToolCallContent {
  readonly state: RunState;
  // One sentence: what it looks up or changes.
  readonly text: string;
  readonly icon?: LucideIcon;
  readonly since?: number;
  readonly tookMs?: number;
}

// One use of a tool in a line. It opens by itself only when it fails.
export function ToolCall({
  state,
  text,
  icon = Wrench,
  since,
  tookMs,
  open,
  defaultOpen,
  onOpenChange,
  input,
  output,
  error,
  inputLabel,
  outputLabel,
  errorLabel,
  className,
  ...rest
}: ToolCallProps) {
  const [isOpen, setOpen] = useRunOpen(
    state,
    { open, defaultOpen, onOpenChange },
    false,
  );
  const region = useRunAnnouncement(state, text);
  return (
    <div {...rest} className={classes("ui-tool-call", className)}>
      <RunLine
        state={state}
        icon={icon}
        text={text}
        since={since}
        tookMs={tookMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={
          <ToolCallDetail
            input={input}
            output={output}
            error={error}
            inputLabel={inputLabel}
            outputLabel={outputLabel}
            errorLabel={errorLabel}
          />
        }
      />
      {region}
    </div>
  );
}
