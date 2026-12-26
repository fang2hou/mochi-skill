"use client";

import { RotateCw, ThumbsDown, ThumbsUp } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type RefObject,
  use,
  useEffect,
  useId,
  useMemo,
  useRef,
} from "react";
import { useAnnouncement } from "./announcement";
import { IconButton } from "./button";
import { CopyButton, type CopyButtonProps } from "./copy-button";
import { Thinking } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { StateIcon } from "./state-icon";
import { ThumbsDownFilledIcon, ThumbsUpFilledIcon } from "./thumb-icons";
import { useUiText } from "./ui-text";
import "./message.css";

export type MessageFrom = "user" | "agent";

interface MessageState {
  readonly writing: boolean;
  readonly content: RefObject<HTMLDivElement | null>;
}

const MessageContext = createContext<MessageState | undefined>(undefined);

function useMessage(): MessageState {
  const state = use(MessageContext);
  if (state === undefined)
    throw new Error("The parts of a message stand inside <Message>");
  return state;
}

const blocks = "p, li, h1, h2, h3, h4, h5, h6, pre, tr, dt, dd";

// What is said and copied: the words, without the marks of the sources between them.
function wordsOf(element: Element): string {
  const words = [...element.childNodes].map((node) => {
    if (!(node instanceof Element)) return node.textContent ?? "";
    if (node.matches("[data-unspoken], [aria-hidden='true'], button"))
      return "";
    return node.matches(blocks) ? `${wordsOf(node)}\n` : wordsOf(node);
  });
  return words.join("");
}

// The turns of a conversation under each other.
export function Conversation({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={classes("ui-conversation", className)} />;
}

export interface MessageProps extends ComponentProps<"article"> {
  readonly from: MessageFrom;
  // The answer is on its way. It is read out once it is whole, not letter by letter.
  readonly writing?: boolean;
  // Who speaks, for a screen reader.
  readonly speaker?: string;
  readonly writingLabel?: string;
}

// One turn. Files (`AttachmentList`) go above its content, `MessageActions` below.
export function Message({
  from,
  writing = false,
  speaker,
  writingLabel,
  className,
  children,
  ...rest
}: MessageProps) {
  const text = useUiText(
    {
      ja: {
        user: "あなた",
        agent: "エージェント",
        writing: "回答を作成しています",
      },
      zh: { user: "你", agent: "智能体", writing: "正在撰写回答" },
      "zh-Hant": { user: "你", agent: "智慧代理", writing: "正在撰寫回答" },
      ko: {
        user: "나",
        agent: "에이전트",
        writing: "답변을 작성하고 있습니다",
      },
      en: { user: "You", agent: "Agent", writing: "Writing the answer" },
    },
    { writing: writingLabel },
  );
  const speakerId = useId();
  const content = useRef<HTMLDivElement>(null);
  const { region, announce } = useAnnouncement();
  const wasWriting = useRef(false);
  useEffect(() => {
    if (writing) announce(text.writing);
    else if (wasWriting.current && content.current !== null)
      announce(wordsOf(content.current).trim());
    wasWriting.current = writing;
  }, [writing, announce, text.writing]);
  const state = useMemo(() => ({ writing, content }), [writing]);
  return (
    <article
      aria-labelledby={speakerId}
      aria-busy={writing || undefined}
      {...rest}
      className={classes("ui-message", className)}
      data-from={from}
      data-writing={writing || undefined}
    >
      <span id={speakerId} className="ui-spoken">
        {speaker ?? text[from]}
      </span>
      <MessageContext value={state}>{children}</MessageContext>
      {region}
    </article>
  );
}

// The words, or whatever your Markdown renderer makes of them. Until the first one arrives, three dots hold the line.
export function MessageContent({
  className,
  children,
  ref,
  ...rest
}: ComponentProps<"div">) {
  const { writing, content } = useMessage();
  const isEmpty =
    children === undefined ||
    children === null ||
    children === false ||
    children === "";
  return (
    <div
      {...rest}
      ref={(element) => {
        content.current = element;
        if (typeof ref === "function") return ref(element);
        if (ref) ref.current = element;
        return undefined;
      }}
      className={classes("ui-message__content ui-content", className)}
    >
      {isEmpty && writing ? (
        <p>
          <Thinking aria-hidden />
        </p>
      ) : typeof children === "string" ? (
        <p>{children}</p>
      ) : (
        children
      )}
    </div>
  );
}

// Keeps its room while the answer is written and fades in once it is whole.
export function MessageActions({ className, ...rest }: ComponentProps<"div">) {
  const { writing } = useMessage();
  return (
    <div
      {...rest}
      className={classes("ui-message__actions", className)}
      inert={writing}
    />
  );
}

export type MessageCopyProps = Omit<CopyButtonProps, "text"> & {
  // Without it the words of the message are copied as they stand.
  readonly text?: CopyButtonProps["text"];
};

export function MessageCopy({ text, ...rest }: MessageCopyProps) {
  const { content } = useMessage();
  return (
    <CopyButton
      {...rest}
      text={
        text ??
        (() =>
          content.current === null ? "" : wordsOf(content.current).trim())
      }
    />
  );
}

export type MessageRetryProps = Omit<
  ComponentProps<typeof IconButton>,
  "label" | "children"
> & { readonly label?: string };

export function MessageRetry({ label, ...rest }: MessageRetryProps) {
  const text = useUiText(
    {
      ja: { label: "回答をやり直す" },
      zh: { label: "重新回答" },
      ko: { label: "다시 답변받기" },
      en: { label: "Try again" },
    },
    { label },
  );
  return (
    <IconButton label={text.label} size="compact" tone="plain" {...rest}>
      <Icon icon={RotateCw} />
    </IconButton>
  );
}

export type Rating = "good" | "bad";

export interface MessageRatingProps {
  readonly value: Rating | undefined;
  // A second press takes the rating back.
  readonly onValueChange: (value: Rating | undefined) => void;
  readonly goodLabel?: string;
  readonly badLabel?: string;
}

const ratings = [
  ["good", ThumbsUp, ThumbsUpFilledIcon],
  ["bad", ThumbsDown, ThumbsDownFilledIcon],
] as const;

export function MessageRating({
  value,
  onValueChange,
  goodLabel,
  badLabel,
}: MessageRatingProps) {
  const text = useUiText(
    {
      ja: { good: "良い回答", bad: "良くない回答" },
      zh: { good: "回答得好", bad: "回答得不好" },
      ko: { good: "좋은 답변", bad: "아쉬운 답변" },
      en: { good: "Good answer", bad: "Bad answer" },
    },
    { good: goodLabel, bad: badLabel },
  );
  return ratings.map(([rating, icon, filled]) => (
    <IconButton
      key={rating}
      label={text[rating]}
      size="compact"
      tone="plain"
      aria-pressed={value === rating}
      onClick={() => onValueChange(value === rating ? undefined : rating)}
    >
      <StateIcon off={<Icon icon={icon} />} on={<Icon icon={filled} />} />
    </IconButton>
  ));
}
