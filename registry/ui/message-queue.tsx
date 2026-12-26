"use client";

import { ArrowUp, CornerDownRight, Pencil, X } from "lucide-react";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { useAnnouncement } from "./announcement";
import { IconButton } from "./button";
import { Exchange } from "./exchange";
import { Icon } from "./icon";
import { MessageEditor } from "./message-editor";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import "./message-queue.css";

export interface QueuedMessage {
  readonly id: string;
  readonly text: string;
}

// A little longer than the row takes to fade and close.
const leaveMs = 280;

export interface MessageQueueProps extends Omit<
  ComponentProps<"ul">,
  "children"
> {
  // In the order in which they will be sent. Keep the list there while it is empty, so that the first one opens its
  // room and the last one closes it.
  readonly messages: readonly QueuedMessage[];
  readonly onEdit: (id: string, text: string) => void;
  readonly onRemove: (id: string) => void;
  // Does not wait for the answer.
  readonly onSendNow: (id: string) => void;
  readonly label?: string;
  readonly editLabel?: string;
  readonly removeLabel?: string;
  readonly sendNowLabel?: string;
  readonly saveLabel?: string;
}

interface Row extends QueuedMessage {
  readonly leaving: boolean;
}

// Rows that are gone stay where they were until their room has closed.
function withLeaving(
  rows: readonly Row[],
  messages: readonly QueuedMessage[],
): readonly Row[] {
  const next: Row[] = messages.map((message) => ({
    ...message,
    leaving: false,
  }));
  for (const [at, row] of rows.entries())
    if (!messages.some(({ id }) => id === row.id))
      next.splice(Math.min(at, next.length), 0, { ...row, leaving: true });
  return next;
}

const isSame = (one: readonly Row[], other: readonly Row[]) =>
  one.length === other.length &&
  one.every(
    (row, at) =>
      row.id === other[at]?.id &&
      row.text === other[at]?.text &&
      row.leaving === other[at]?.leaving,
  );

// Above a `Composer`: what was written while the agent still answers, and is sent after it.
export function MessageQueue({
  messages,
  onEdit,
  onRemove,
  onSendNow,
  label,
  editLabel,
  removeLabel,
  sendNowLabel,
  saveLabel,
  className,
  ...rest
}: MessageQueueProps) {
  const text = useUiText(
    {
      ja: {
        label: "このあと送るメッセージ",
        edit: "編集",
        remove: "取り消す",
        sendNow: "今すぐ送る",
        save: "保存",
      },
      zh: {
        label: "稍后发送的消息",
        edit: "编辑",
        remove: "移除",
        sendNow: "立即发送",
        save: "保存",
      },
      "zh-Hant": {
        label: "稍後傳送的訊息",
        edit: "編輯",
        remove: "移除",
        sendNow: "立即傳送",
        save: "儲存",
      },
      ko: {
        label: "이어서 보낼 메시지",
        edit: "편집",
        remove: "취소",
        sendNow: "지금 보내기",
        save: "저장",
      },
      en: {
        label: "Messages to send next",
        edit: "Edit",
        remove: "Remove",
        sendNow: "Send now",
        save: "Save",
      },
    },
    {
      label,
      edit: editLabel,
      remove: removeLabel,
      sendNow: sendNowLabel,
      save: saveLabel,
    },
  );
  const [rows, setRows] = useState<readonly Row[]>(() =>
    withLeaving([], messages),
  );
  const next = withLeaving(rows, messages);
  if (!isSame(rows, next)) setRows(next);
  const hasLeaving = rows.some((row) => row.leaving);
  useEffect(() => {
    if (!hasLeaving) return undefined;
    const timer = window.setTimeout(
      () => setRows((now) => now.filter((row) => !row.leaving)),
      leaveMs,
    );
    return () => window.clearTimeout(timer);
  }, [hasLeaving, rows]);

  const { region, announce } = useAnnouncement();
  const count = useRef(messages.length);
  const said = `${text.label} ${messages.length}`;
  useEffect(() => {
    if (messages.length > count.current) announce(said);
    count.current = messages.length;
  }, [messages.length, said, announce]);

  // The button that was pressed goes with its row; the same one of a neighbour takes the focus.
  const list = useRef<HTMLUListElement>(null);
  const passFocus = (id: string, what: string) => {
    const at = messages.findIndex((message) => message.id === id);
    const neighbour = messages[at + 1] ?? messages[at - 1];
    if (neighbour === undefined) return;
    list.current
      ?.querySelector<HTMLElement>(
        `[data-queued="${CSS.escape(neighbour.id)}"] [data-does="${what}"]`,
      )
      ?.focus({ preventScroll: true });
  };
  const [edited, setEdited] = useState<string>();
  const stopEditing = (id: string) => {
    setEdited(undefined);
    requestAnimationFrame(() =>
      list.current
        ?.querySelector<HTMLElement>(
          `[data-queued="${CSS.escape(id)}"] :not([inert]) > * [data-does="edit"]`,
        )
        ?.focus({ preventScroll: true }),
    );
  };
  return (
    <>
      <ul
        aria-label={text.label}
        {...rest}
        ref={list}
        className={classes("ui-message-queue", className)}
      >
        {rows.map(({ id, text: message, leaving }) => (
          <li
            key={id}
            className="ui-message-queue__item"
            data-queued={id}
            data-leaving={leaving || undefined}
            inert={leaving}
          >
            <Exchange value={edited === id}>
              {edited === id ? (
                <MessageEditor
                  initial={message}
                  label={text.edit}
                  sendLabel={text.save}
                  onCancel={() => stopEditing(id)}
                  onSend={(changed) => {
                    onEdit(id, changed);
                    stopEditing(id);
                  }}
                />
              ) : (
                <div className="ui-message-queue__row ui-lined ui-holder">
                  <Icon
                    icon={CornerDownRight}
                    className="ui-message-queue__icon"
                  />
                  <span className="ui-message-queue__text ui-ink-box">
                    <span className="ui-message-queue__line">{message}</span>
                  </span>
                  <span className="ui-message-queue__actions">
                    <IconButton
                      label={text.edit}
                      size="compact"
                      tone="plain"
                      tooltipSide="top"
                      data-does="edit"
                      onClick={() => setEdited(id)}
                    >
                      <Icon icon={Pencil} />
                    </IconButton>
                    <IconButton
                      label={text.remove}
                      size="compact"
                      tone="plain"
                      tooltipSide="top"
                      data-does="remove"
                      onClick={() => {
                        passFocus(id, "remove");
                        onRemove(id);
                      }}
                    >
                      <Icon icon={X} />
                    </IconButton>
                    <IconButton
                      label={text.sendNow}
                      size="compact"
                      tone="plain"
                      tooltipSide="top"
                      tooltipAlign="end"
                      data-does="send"
                      onClick={() => {
                        passFocus(id, "send");
                        onSendNow(id);
                      }}
                    >
                      <Icon icon={ArrowUp} />
                    </IconButton>
                  </span>
                </div>
              )}
            </Exchange>
          </li>
        ))}
      </ul>
      {region}
    </>
  );
}
