"use client";

import { Check, Mic, RotateCcw, X } from "lucide-react";
import { type ComponentProps, useEffect, useRef } from "react";
import { useAnnouncement } from "./announcement";
import { Button, IconButton } from "./button";
import { ChangingText } from "./changing-text";
import { ElapsedTime } from "./elapsed-time";
import { Exchange } from "./exchange";
import { Icon } from "./icon";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import { useTakeover } from "./use-takeover";
import { VoiceLevel } from "./voice-level";
import type { Loudness } from "./voice-motion";
import "./dictation.css";

// `asking`: the browser asks the user for the microphone. `refused`: there is none. `silent`: nothing was heard.
// `broken`: it ended by itself, and the words that came until then are still there.
export type DictationPhase =
  "asking" | "listening" | "refused" | "silent" | "broken";

export type DictationButtonProps = Omit<
  ComponentProps<typeof IconButton>,
  "label" | "children"
> & { readonly label?: string };

// The way in, for `voice` of a `Composer`.
export function DictationButton({ label, ...rest }: DictationButtonProps) {
  const text = useUiText(
    {
      ja: { label: "音声で入力" },
      zh: { label: "语音输入" },
      "zh-Hant": { label: "語音輸入" },
      ko: { label: "음성으로 입력" },
      en: { label: "Dictate" },
    },
    { label },
  );
  return (
    <IconButton
      label={text.label}
      tone="plain"
      size="small"
      tooltipSide="top"
      {...rest}
    >
      <Icon icon={Mic} />
    </IconButton>
  );
}

export interface DictationProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  readonly phase: DictationPhase;
  readonly level?: Loudness;
  // When it began to listen; the clock runs from here.
  readonly since?: number;
  // Keeps the words, to be changed and sent.
  readonly onAccept: () => void;
  // Leaves the text as it was before. Escape does the same.
  readonly onCancel: () => void;
  readonly onRetry: () => void;
  // Words have come, so that they can be kept although it broke off.
  readonly heard?: boolean;
  readonly label?: string;
  readonly cancelLabel?: string;
  readonly acceptLabel?: string;
  readonly retryLabel?: string;
  readonly askingText?: string;
  readonly refusedText?: string;
  readonly silentText?: string;
  readonly brokenText?: string;
}

// The row of a `Composer` while it listens: cancel, the voice, the time and accept. It hears nothing itself.
export function Dictation({
  phase,
  level = 0,
  since,
  onAccept,
  onCancel,
  onRetry,
  heard = false,
  label,
  cancelLabel,
  acceptLabel,
  retryLabel,
  askingText,
  refusedText,
  silentText,
  brokenText,
  className,
  onKeyDown,
  ...rest
}: DictationProps) {
  const text = useUiText(
    {
      ja: {
        label: "音声入力",
        cancel: "音声入力をやめる",
        accept: "文章にする",
        retry: "もう一度",
        asking: "マイクの許可を待っています",
        listening: "聞き取っています",
        refused: "マイクが許可されていません",
        silent: "声が聞こえませんでした",
        broken: "途中で切れました",
      },
      zh: {
        label: "语音输入",
        cancel: "取消语音输入",
        accept: "转成文字",
        retry: "重试",
        asking: "正在等待麦克风授权",
        listening: "正在聆听",
        refused: "没有麦克风权限",
        silent: "没有听到声音",
        broken: "语音输入中断了",
      },
      "zh-Hant": {
        label: "語音輸入",
        cancel: "取消語音輸入",
        accept: "轉成文字",
        retry: "重試",
        asking: "正在等待麥克風授權",
        listening: "正在聆聽",
        refused: "沒有麥克風權限",
        silent: "沒有聽到聲音",
        broken: "語音輸入中斷了",
      },
      ko: {
        label: "음성 입력",
        cancel: "음성 입력 취소",
        accept: "글로 옮기기",
        retry: "다시 시도",
        asking: "마이크 권한을 기다리는 중",
        listening: "듣고 있습니다",
        refused: "마이크 권한이 없습니다",
        silent: "목소리가 들리지 않았습니다",
        broken: "도중에 끊겼습니다",
      },
      en: {
        label: "Dictation",
        cancel: "Cancel dictation",
        accept: "Keep the text",
        retry: "Try again",
        asking: "Waiting for the microphone",
        listening: "Listening",
        refused: "The microphone is blocked",
        silent: "Nothing was heard",
        broken: "Dictation broke off",
      },
    },
    {
      label,
      cancel: cancelLabel,
      accept: acceptLabel,
      retry: retryLabel,
      asking: askingText,
      refused: refusedText,
      silent: silentText,
      broken: brokenText,
    },
  );
  const root = useRef<HTMLDivElement>(null);
  useTakeover(root, onCancel);
  const { region, announce } = useAnnouncement();
  const said = text[phase];
  useEffect(() => announce(said), [announce, said]);
  // A button that goes with its phase must not take the focus with it.
  useEffect(() => {
    const { activeElement } = document;
    if (activeElement === document.body || activeElement?.closest("[inert]"))
      root.current?.focus({ preventScroll: true });
  }, [phase]);

  const isOn = phase === "asking" || phase === "listening";
  const canAccept = phase === "listening" || heard;
  const accept = (
    <IconButton
      label={text.accept}
      tone="secondary"
      size="small"
      tooltipSide="top"
      tooltipAlign="end"
      disabled={!canAccept}
      focusableWhenDisabled
      onClick={onAccept}
    >
      <Icon icon={Check} />
    </IconButton>
  );
  return (
    <div
      role="group"
      aria-label={text.label}
      tabIndex={-1}
      {...rest}
      ref={root}
      className={classes("ui-dictation", className)}
      data-phase={phase}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          event.key !== "Enter" ||
          event.target !== event.currentTarget ||
          event.defaultPrevented
        )
          return;
        event.preventDefault();
        if (canAccept) onAccept();
        else if (!isOn) onRetry();
      }}
    >
      <IconButton
        label={text.cancel}
        tone="plain"
        size="small"
        tooltipSide="top"
        onClick={onCancel}
      >
        <Icon icon={X} />
      </IconButton>
      <Exchange value={isOn} glides={false} className="ui-dictation__middle">
        {isOn ? (
          <div className="ui-dictation__run ui-chrome">
            <span className="ui-dictation__voice">
              <VoiceLevel level={phase === "listening" ? level : 0} />
              <span className="ui-dictation__asking">{text.asking}</span>
            </span>
            <span className="ui-dictation__time">
              {since !== undefined && <ElapsedTime since={since} />}
            </span>
            {accept}
          </div>
        ) : (
          <div className="ui-dictation__run">
            <ChangingText className="ui-dictation__end" text={text[phase]} />
            <Button
              tone="quiet"
              size="small"
              leading={<Icon icon={RotateCcw} size={14} />}
              onClick={onRetry}
            >
              {text.retry}
            </Button>
            {heard && accept}
          </div>
        )}
      </Exchange>
      {region}
    </div>
  );
}
