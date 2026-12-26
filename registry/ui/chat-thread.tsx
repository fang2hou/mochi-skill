"use client";

import { ArrowDown } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  type Ref,
  type RefObject,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Button } from "./button";
import {
  type ChatScroll,
  type ChatThreadStart,
  followChat,
} from "./chat-scroll";
import { Icon } from "./icon";
import { classes, type PartProps, usePart } from "./part";
import { ScrollArea } from "./scroll-area";
import { Spinner } from "./spinner";
import { useUiText } from "./ui-text";
import "./chat-thread.css";

export type { ChatThreadStart } from "./chat-scroll";

export interface ChatThreadActions {
  // To the last line, and from there on along with the text.
  readonly toEnd: () => void;
  // Brings a message to the top and marks it for a moment. False when it is not in the thread.
  readonly toMessage: (id: string) => boolean;
  // Said before a change the reader has asked for in the middle of the text, such as another version of a message:
  // what they are looking at keeps its place, also at the end.
  readonly stay: () => void;
}

export interface ChatThreadProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  // One `ChatThreadItem` for each message or marker, as direct children.
  readonly children?: ReactNode;
  // Below the scrolling part and as wide as its column: suggestions, a `Composer`.
  readonly foot?: ReactNode;
  // Where a saved conversation opens.
  readonly openAt?: ChatThreadStart;
  // Goes along with the text while the reader is at its end.
  readonly follows?: boolean;
  // An answer is on its way; the button back to it says so.
  readonly writing?: boolean;
  // There are earlier messages: asked for shortly before the reader gets to the first one, and by a button.
  readonly onLoadEarlier?: () => void;
  readonly loadingEarlier?: boolean;
  readonly actionsRef?: Ref<ChatThreadActions>;
  readonly label?: string;
  readonly latestLabel?: string;
  readonly earlierLabel?: string;
}

// The scrolling conversation. What is new in it is read out by the messages themselves, so the thread stays silent.
export function ChatThread({
  children,
  foot,
  openAt = "last-turn",
  follows = true,
  writing = false,
  onLoadEarlier,
  loadingEarlier = false,
  actionsRef,
  label,
  latestLabel,
  earlierLabel,
  className,
  ...rest
}: ChatThreadProps) {
  const text = useUiText(
    {
      ja: {
        thread: "やり取り",
        latest: "最新へ",
        earlier: "以前のやり取りを表示",
      },
      zh: {
        thread: "对话内容",
        latest: "回到最新",
        earlier: "显示更早的对话",
      },
      "zh-Hant": {
        thread: "對話內容",
        latest: "回到最新",
        earlier: "顯示更早的對話",
      },
      ko: {
        thread: "대화 내용",
        latest: "최신으로",
        earlier: "이전 대화 보기",
      },
      en: {
        thread: "Conversation",
        latest: "Latest",
        earlier: "Show earlier messages",
      },
    },
    { thread: label, latest: latestLabel, earlier: earlierLabel },
  );
  const view = useRef<HTMLDivElement>(null);
  const column = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const scroll = useRef<ChatScroll>(undefined);
  const [away, setAway] = useState(false);
  const wish = useRef({ openAt, follows });
  useLayoutEffect(() => {
    wish.current = { openAt, follows };
  });
  useLayoutEffect(() => {
    if (!view.current || !column.current || !room.current) return undefined;
    const chat = followChat({
      view: view.current,
      column: column.current,
      room: room.current,
      openAt: wish.current.openAt,
      follows: () => wish.current.follows,
      onAway: setAway,
    });
    scroll.current = chat;
    return chat.stop;
  }, []);
  useImperativeHandle(
    actionsRef,
    () => ({
      toEnd: () => scroll.current?.toEnd(),
      toMessage: (id) => scroll.current?.toMessage(id) ?? false,
      stay: () => scroll.current?.stay(),
    }),
    [],
  );
  return (
    <div {...rest} className={classes("ui-chat-thread", className)}>
      <div className="ui-chat-thread__stage">
        <ScrollArea
          viewportRef={view}
          className="ui-chat-thread__scroll"
          viewportClassName="ui-chat-thread__view"
          viewportProps={{
            role: "region",
            "aria-label": text.thread,
            tabIndex: 0,
          }}
        >
          <div ref={column} className="ui-chat-thread__column">
            {onLoadEarlier !== undefined && (
              <Earlier
                view={view}
                column={column}
                loading={loadingEarlier}
                onLoad={onLoadEarlier}
              >
                {text.earlier}
              </Earlier>
            )}
            {children}
          </div>
          <div ref={room} className="ui-chat-thread__room" />
        </ScrollArea>
        <div
          className="ui-chat-thread__latest"
          data-shown={away || undefined}
          inert={!away}
        >
          <Button
            tone="surface"
            size="small"
            leading={writing ? <Spinner /> : <Icon icon={ArrowDown} />}
            onClick={() => {
              scroll.current?.toEnd();
              view.current?.focus({ preventScroll: true });
            }}
          >
            {text.latest}
          </Button>
        </div>
      </div>
      {foot !== undefined && <div className="ui-chat-thread__foot">{foot}</div>}
    </div>
  );
}

interface EarlierProps {
  readonly view: RefObject<HTMLElement | null>;
  readonly column: RefObject<HTMLElement | null>;
  readonly loading: boolean;
  readonly onLoad: () => void;
  readonly children: ReactNode;
}

function Earlier({ view, column, loading, onLoad, children }: EarlierProps) {
  const row = useRef<HTMLDivElement>(null);
  const asked = useRef<string>(undefined);
  const load = useRef(onLoad);
  useLayoutEffect(() => {
    load.current = onLoad;
  });
  // The first message tells whether the last request has brought anything; if not, only the button asks again.
  useEffect(() => {
    if (loading || row.current === null) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const first =
          column.current?.querySelector<HTMLElement>("[data-message]")?.dataset[
            "message"
          ];
        if (entry?.isIntersecting !== true || first === asked.current) return;
        asked.current = first;
        load.current();
      },
      { root: view.current, rootMargin: "400px 0px 0px" },
    );
    observer.observe(row.current);
    return () => observer.disconnect();
  }, [loading, view, column]);
  // It goes once there is nothing earlier, and the focus must not go with it.
  useLayoutEffect(() => {
    const own = row.current;
    const frame = view.current;
    return () => {
      if (own?.contains(document.activeElement))
        frame?.focus({ preventScroll: true });
    };
  }, [view]);
  return (
    <div ref={row} className="ui-chat-thread__earlier">
      <Button
        tone="plain"
        size="compact"
        leading={loading ? <Spinner size={14} /> : undefined}
        disabled={loading}
        focusableWhenDisabled
        aria-busy={loading || undefined}
        onClick={onLoad}
      >
        {children}
      </Button>
    </div>
  );
}

export interface ChatThreadItemProps extends Omit<PartProps<"div">, "id"> {
  // The name of the message, for `toMessage`; it stays the same while an answer is written.
  readonly message: string;
  // The reader's own question: once sent, it goes to the top and its answer grows below it.
  readonly startsTurn?: boolean;
}

// Around each message and marker. All of them are laid out: with `content-visibility` the heights would be guesses that
// turn real while a finger scrolls past.
export function ChatThreadItem({
  message,
  startsTurn = false,
  ...rest
}: ChatThreadItemProps) {
  const props = {
    ...rest,
    "data-message": message,
    "data-starts-turn": startsTurn || undefined,
  };
  return usePart("div", "ui-chat-thread__item", props);
}
