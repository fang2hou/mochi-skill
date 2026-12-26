"use client";

import { Play, Volume2 } from "lucide-react";
import { type ComponentProps, useEffect, useRef } from "react";
import { useAnnouncement } from "./announcement";
import { IconButton } from "./button";
import { Icon, PauseGlyph, StopGlyph } from "./icon";
import { classes } from "./part";
import { presenceProps, usePresence } from "./presence";
import { useUiText } from "./ui-text";
import "./read-aloud.css";

export type Reading = "stopped" | "playing" | "paused";

export interface ReadAloudProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly state: Reading;
  readonly onStateChange: (state: Reading) => void;
  readonly disabled?: boolean;
  readonly readLabel?: string;
  readonly pauseLabel?: string;
  readonly resumeLabel?: string;
  readonly stopLabel?: string;
}

// The last of the `MessageActions`: reads the answer aloud, pauses and goes on. Stop comes beside it, where nothing has
// to make room for it. The voice itself belongs to the app.
export function ReadAloud({
  state,
  onStateChange,
  disabled = false,
  readLabel,
  pauseLabel,
  resumeLabel,
  stopLabel,
  className,
  ...rest
}: ReadAloudProps) {
  const text = useUiText(
    {
      ja: {
        read: "読み上げる",
        pause: "一時停止",
        resume: "続きを読み上げる",
        stop: "読み上げを止める",
        playing: "読み上げています",
        paused: "一時停止しました",
        stopped: "読み上げが終わりました",
      },
      zh: {
        read: "朗读",
        pause: "暂停朗读",
        resume: "继续朗读",
        stop: "停止朗读",
        playing: "正在朗读",
        paused: "已暂停朗读",
        stopped: "朗读结束",
      },
      "zh-Hant": {
        read: "朗讀",
        pause: "暫停朗讀",
        resume: "繼續朗讀",
        stop: "停止朗讀",
        playing: "正在朗讀",
        paused: "已暫停朗讀",
        stopped: "朗讀結束",
      },
      ko: {
        read: "소리 내어 읽기",
        pause: "읽기 일시 정지",
        resume: "이어서 읽기",
        stop: "읽기 중지",
        playing: "읽고 있습니다",
        paused: "일시 정지했습니다",
        stopped: "읽기를 마쳤습니다",
      },
      en: {
        read: "Read aloud",
        pause: "Pause reading",
        resume: "Go on reading",
        stop: "Stop reading",
        playing: "Reading aloud",
        paused: "Paused",
        stopped: "Stopped reading",
      },
    },
    {
      read: readLabel,
      pause: pauseLabel,
      resume: resumeLabel,
      stop: stopLabel,
    },
  );
  const { region, announce } = useAnnouncement();
  const before = useRef(state);
  const said = text[state];
  useEffect(() => {
    if (before.current !== state) announce(said);
    before.current = state;
  }, [state, said, announce]);
  const main = useRef<HTMLButtonElement>(null);
  const isOn = state !== "stopped";
  const { mounted, closing } = usePresence(isOn, "--duration-fade-out");
  return (
    <span {...rest} className={classes("ui-read-aloud", className)}>
      <IconButton
        ref={main}
        label={
          state === "playing"
            ? text.pause
            : state === "paused"
              ? text.resume
              : text.read
        }
        size="compact"
        tone="plain"
        className="ui-read-aloud__main"
        data-reading={state}
        data-pressed={isOn || undefined}
        disabled={disabled}
        onClick={() =>
          onStateChange(state === "playing" ? "paused" : "playing")
        }
      >
        <Icon icon={Volume2} />
        <PauseGlyph size={16} />
        <Icon icon={Play} />
      </IconButton>
      {mounted && (
        <IconButton
          label={text.stop}
          size="compact"
          tone="plain"
          className="ui-read-aloud__stop"
          {...presenceProps(closing)}
          onClick={() => {
            main.current?.focus({ preventScroll: true });
            onStateChange("stopped");
          }}
        >
          <StopGlyph size={14} />
        </IconButton>
      )}
      {region}
    </span>
  );
}
