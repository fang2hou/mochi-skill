"use client";

import { Hand, MicOff, X } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { useAnnouncement } from "./announcement";
import { Button } from "./button";
import { Exchange } from "./exchange";
import { still } from "./glide";
import { Icon } from "./icon";
import { classes } from "./part";
import { tokenMs } from "./presence";
import { SpokenText } from "./spoken-text";
import { Toggle } from "./toggle";
import { useUiText } from "./ui-text";
import { useTakeover } from "./use-takeover";
import { VoiceFace, type VoiceState } from "./voice-face";
import { VoiceLevel } from "./voice-level";
import type { Loudness } from "./voice-motion";
import "./voice-conversation.css";

export type { VoiceState } from "./voice-face";

export interface VoiceCaption {
  // Another one fades over; under the same one the words go on.
  readonly id: string;
  readonly from: "user" | "agent";
  readonly text: string;
  // Of the user the words that are still uncertain, of the agent those it is about to say.
  readonly rest?: string;
}

export interface VoiceConversationProps extends Omit<
  ComponentProps<"section">,
  "children"
> {
  readonly state: VoiceState;
  // The user's voice while it listens, the agent's while it speaks.
  readonly level?: Loudness;
  // One sentence or two at a time, for it is read while it is spoken.
  readonly caption?: VoiceCaption;
  readonly muted: boolean;
  readonly onMutedChange: (muted: boolean) => void;
  // The user breaks in while it speaks. An app that hears them do so says it with `state` alone.
  readonly onInterrupt: () => void;
  // Escape does the same.
  readonly onEnd: () => void;
  // Stands in the place of the mochi.
  readonly face?: ReactNode;
  readonly label?: string;
  readonly muteLabel?: string;
  readonly interruptLabel?: string;
  readonly endLabel?: string;
  readonly connectingText?: string;
  readonly listeningText?: string;
  readonly thinkingText?: string;
  readonly speakingText?: string;
  readonly mutedText?: string;
}

// In the middle. The words of the user come one after another, so what is there glides aside for them.
function Caption({ from, text, rest }: VoiceCaption) {
  const words = useRef<HTMLParagraphElement>(null);
  const width = useRef<number>(undefined);
  useLayoutEffect(() => {
    const own = words.current;
    if (own === null || from !== "user") return;
    const now = own.offsetWidth;
    const aside = (now - (width.current ?? now)) / 2;
    width.current = now;
    if (aside === 0 || still()) return;
    const start = getComputedStyle(own).direction === "rtl" ? -aside : aside;
    own.animate(
      { translate: [`${start}px`, "0px"] },
      {
        duration: tokenMs("--duration-screen", document),
        easing: "ease-out",
        composite: "add",
      },
    );
  }, [from, text, rest]);
  return (
    <p ref={words} className="ui-voice-conversation__words" data-from={from}>
      <SpokenText text={text} rest={rest} />
    </p>
  );
}

// To talk with an agent instead of writing. It fills the box it stands in, such as the place of a `ChatThread`, and
// hears and says nothing itself.
export function VoiceConversation({
  state,
  level = 0,
  caption,
  muted,
  onMutedChange,
  onInterrupt,
  onEnd,
  face,
  label,
  muteLabel,
  interruptLabel,
  endLabel,
  connectingText,
  listeningText,
  thinkingText,
  speakingText,
  mutedText,
  className,
  ...rest
}: VoiceConversationProps) {
  const text = useUiText(
    {
      ja: {
        label: "音声での会話",
        mute: "ミュート",
        interrupt: "さえぎる",
        end: "終了",
        connecting: "つないでいます",
        listening: "聞いています",
        thinking: "考えています",
        speaking: "話しています",
        muted: "ミュート中です",
      },
      zh: {
        label: "语音对话",
        mute: "静音",
        interrupt: "打断",
        end: "结束",
        connecting: "正在连接",
        listening: "正在听",
        thinking: "正在思考",
        speaking: "正在说话",
        muted: "已静音",
      },
      "zh-Hant": {
        label: "語音對話",
        mute: "靜音",
        interrupt: "打斷",
        end: "結束",
        connecting: "正在連線",
        listening: "正在聽",
        thinking: "正在思考",
        speaking: "正在說話",
        muted: "已靜音",
      },
      ko: {
        label: "음성 대화",
        mute: "음소거",
        interrupt: "끼어들기",
        end: "종료",
        connecting: "연결하는 중",
        listening: "듣고 있습니다",
        thinking: "생각하고 있습니다",
        speaking: "말하고 있습니다",
        muted: "음소거되었습니다",
      },
      en: {
        label: "Voice conversation",
        mute: "Mute",
        interrupt: "Interrupt",
        end: "End",
        connecting: "Connecting",
        listening: "Listening",
        thinking: "Thinking",
        speaking: "Speaking",
        muted: "Muted",
      },
    },
    {
      label,
      mute: muteLabel,
      interrupt: interruptLabel,
      end: endLabel,
      connecting: connectingText,
      listening: listeningText,
      thinking: thinkingText,
      speaking: speakingText,
      muted: mutedText,
    },
  );
  const root = useRef<HTMLElement>(null);
  useTakeover(root, onEnd);
  const { region, announce } = useAnnouncement();
  const said = muted && state === "listening" ? text.muted : text[state];
  useEffect(() => announce(said), [announce, said]);
  return (
    <section
      aria-label={text.label}
      tabIndex={-1}
      {...rest}
      ref={root}
      className={classes("ui-voice-conversation", className)}
      data-state={state}
    >
      <div className="ui-voice-conversation__stage">
        {face ?? (
          <VoiceFace
            state={state}
            level={level}
            muted={muted}
            className="ui-voice-conversation__face"
          />
        )}
        <VoiceLevel
          level={state === "listening" && muted ? 0 : level}
          className="ui-voice-conversation__level"
        />
        <Exchange
          value={caption?.id ?? ""}
          glides={false}
          className="ui-voice-conversation__caption"
        >
          {caption !== undefined && <Caption {...caption} />}
        </Exchange>
      </div>
      <div className="ui-voice-conversation__controls">
        <Toggle
          tone="quiet"
          pressed={muted}
          onPressedChange={onMutedChange}
          leading={<Icon icon={MicOff} />}
        >
          {text.mute}
        </Toggle>
        <Button
          tone="quiet"
          disabled={state !== "speaking"}
          focusableWhenDisabled
          leading={<Icon icon={Hand} />}
          onClick={onInterrupt}
        >
          {text.interrupt}
        </Button>
        <Button tone="primary" leading={<Icon icon={X} />} onClick={onEnd}>
          {text.end}
        </Button>
      </div>
      {region}
    </section>
  );
}
