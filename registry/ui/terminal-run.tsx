"use client";

import { SquareTerminal } from "lucide-react";
import type { ComponentProps, CSSProperties } from "react";
import { CodeCommand } from "./code-block";
import { classes } from "./part";
import {
  RunLine,
  type RunOpenProps,
  useRunAnnouncement,
  useRunOpen,
} from "./run-line";
import type { RunState } from "./run-state";
import { ScrollArea } from "./scroll-area";
import { useUiText } from "./ui-text";
import { useFollowEnd } from "./use-follow-end";
import "./terminal-run.css";

interface TerminalContent {
  readonly command: string;
  // As plain text; what is added at the end is followed.
  readonly output?: string;
  readonly state?: RunState;
  readonly exitCode?: number;
  // Longer output scrolls inside.
  readonly maxRows?: number;
}

// The command with what it prints; also the `detail` of a step in `RunSteps`.
export function TerminalOutput({
  command,
  output = "",
  state = "done",
  exitCode,
  maxRows = 10,
}: TerminalContent) {
  const text = useUiText({
    ja: { output: "出力", none: "出力はありません", exit: "終了コード" },
    zh: { output: "输出", none: "没有输出", exit: "退出代码" },
    "zh-Hant": { output: "輸出", none: "沒有輸出", exit: "結束代碼" },
    ko: { output: "출력", none: "출력이 없습니다", exit: "종료 코드" },
    en: { output: "Output", none: "No output", exit: "Exit code" },
  });
  const follow = useFollowEnd();
  const printed = output.replace(/\s+$/, "");
  return (
    <div
      className="ui-terminal ui-lined"
      style={{ "--terminal-max-rows": maxRows } as CSSProperties}
    >
      <CodeCommand command={command} className="ui-terminal__command" />
      <ScrollArea
        horizontal
        viewportRef={follow}
        className="ui-terminal__scroll"
      >
        <pre
          className="ui-terminal__output"
          aria-label={text.output}
          translate="no"
          data-running={state === "running" || undefined}
        >
          {printed === "" && state !== "running" ? (
            <span className="ui-terminal__none ui-chrome">{text.none}</span>
          ) : (
            <samp>{printed}</samp>
          )}
        </pre>
      </ScrollArea>
      {exitCode !== undefined && exitCode !== 0 && (
        <p className="ui-terminal__exit ui-tabular">
          {text.exit} {exitCode}
        </p>
      )}
    </div>
  );
}

export interface TerminalRunProps
  extends
    Omit<ComponentProps<"div">, "children">,
    RunOpenProps,
    TerminalContent {
  readonly state: RunState;
  // What the command is for, in one sentence.
  readonly text?: string;
  readonly since?: number;
  readonly tookMs?: number;
}

export function TerminalRun({
  command,
  output,
  state,
  exitCode,
  maxRows,
  text,
  since,
  tookMs,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ...rest
}: TerminalRunProps) {
  const words = useUiText({
    ja: {
      running: "コマンドを実行しています",
      done: "コマンドを実行しました",
      failed: "コマンドが途中で失敗しました",
    },
    zh: {
      running: "正在运行命令",
      done: "命令已运行完毕",
      failed: "命令运行失败",
    },
    "zh-Hant": {
      running: "正在執行命令",
      done: "命令已執行完畢",
      failed: "命令執行失敗",
    },
    ko: {
      running: "명령을 실행하고 있습니다",
      done: "명령을 실행했습니다",
      failed: "명령이 실패했습니다",
    },
    en: {
      running: "Running a command",
      done: "Ran a command",
      failed: "The command failed",
    },
  });
  const label = text ?? words[state];
  const [isOpen, setOpen] = useRunOpen(state, {
    open,
    defaultOpen,
    onOpenChange,
  });
  const region = useRunAnnouncement(state, label);
  return (
    <div {...rest} className={classes("ui-terminal-run", className)}>
      <RunLine
        state={state}
        icon={SquareTerminal}
        text={label}
        since={since}
        tookMs={tookMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={
          <TerminalOutput
            command={command}
            output={output}
            state={state}
            exitCode={exitCode}
            maxRows={maxRows}
          />
        }
      />
      {region}
    </div>
  );
}
