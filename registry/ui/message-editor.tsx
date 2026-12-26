"use client";

import { ChevronLeft, ChevronRight, Pencil } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { useAnnouncement } from "./announcement";
import { Button, IconButton } from "./button";
import { sendsMessage } from "./composer-keys";
import { Exchange } from "./exchange";
import { Icon } from "./icon";
import { isComposing } from "./is-composing";
import { MessageContent } from "./message";
import { classes } from "./part";
import { Textarea } from "./textarea";
import { useUiText } from "./ui-text";
import "./message-editor.css";

export interface MessageEditorProps {
  readonly initial: string;
  // Enter or the button; never without a word.
  readonly onSend: (text: string) => void;
  // Escape or the button.
  readonly onCancel: () => void;
  readonly label?: string;
  readonly sendLabel?: string;
  readonly cancelLabel?: string;
  readonly className?: string;
  readonly style?: CSSProperties;
}

// A message in a field, in the place where it stood.
export function MessageEditor({
  initial,
  onSend,
  onCancel,
  label,
  sendLabel,
  cancelLabel,
  className,
  style,
}: MessageEditorProps) {
  const text = useUiText(
    {
      ja: { label: "メッセージを編集", send: "送信", cancel: "キャンセル" },
      zh: { label: "编辑消息", send: "发送", cancel: "取消" },
      "zh-Hant": { label: "編輯訊息", send: "傳送", cancel: "取消" },
      ko: { label: "메시지 편집", send: "보내기", cancel: "취소" },
      en: { label: "Edit the message", send: "Send", cancel: "Cancel" },
    },
    { label, send: sendLabel, cancel: cancelLabel },
  );
  const [value, setValue] = useState(initial);
  const field = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const own = field.current;
    own?.focus({ preventScroll: true });
    own?.setSelectionRange(own.value.length, own.value.length);
  }, []);
  const words = value.trim();
  const send = () => {
    if (words !== "") onSend(words);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && !isComposing(event)) {
      event.preventDefault();
      onCancel();
    } else if (sendsMessage(event)) {
      event.preventDefault();
      send();
    }
  };
  return (
    <Textarea
      ref={field}
      className={classes("ui-message-editor", className)}
      style={style}
      aria-label={text.label}
      enterKeyHint="send"
      minRows={1}
      maxRows={8}
      value={value}
      onValueChange={setValue}
      onKeyDown={onKeyDown}
      foot={
        <>
          <Button tone="plain" size="compact" onClick={onCancel}>
            {text.cancel}
          </Button>
          <Button
            tone="secondary"
            size="compact"
            disabled={words === ""}
            focusableWhenDisabled
            onClick={send}
          >
            {text.send}
          </Button>
        </>
      }
    />
  );
}

export interface EditableContentProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  readonly text: string;
  // The message as it was changed. What came after it is up to the app; `MessageVersions` leads back to it.
  readonly onSend: (text: string) => void;
  readonly editLabel?: string;
  readonly sendLabel?: string;
  readonly cancelLabel?: string;
}

// In the place of `MessageContent`, for a message of the user's own that can be changed and sent again.
export function EditableContent({
  text: message,
  onSend,
  editLabel,
  sendLabel,
  cancelLabel,
  className,
  ...rest
}: EditableContentProps) {
  const text = useUiText(
    {
      ja: { edit: "編集" },
      zh: { edit: "编辑" },
      "zh-Hant": { edit: "編輯" },
      ko: { edit: "편집" },
      en: { edit: "Edit" },
    },
    { edit: editLabel },
  );
  const [editing, setEditing] = useState(false);
  const pencil = useRef<HTMLButtonElement>(null);
  const wasEditing = useRef(false);
  useEffect(() => {
    if (wasEditing.current && !editing)
      pencil.current?.focus({ preventScroll: true });
    wasEditing.current = editing;
  }, [editing]);
  return (
    <Exchange
      value={editing}
      {...rest}
      className={classes("ui-editable-content", className)}
    >
      {editing ? (
        <MessageEditor
          initial={message}
          sendLabel={sendLabel}
          cancelLabel={cancelLabel}
          onCancel={() => setEditing(false)}
          onSend={(next) => {
            setEditing(false);
            if (next !== message) onSend(next);
          }}
        />
      ) : (
        <div className="ui-editable-content__row">
          <IconButton
            ref={pencil}
            label={text.edit}
            size="compact"
            tone="plain"
            className="ui-editable-content__edit"
            onClick={() => setEditing(true)}
          >
            <Icon icon={Pencil} />
          </IconButton>
          <MessageContent>{message}</MessageContent>
        </div>
      )}
    </Exchange>
  );
}

export interface MessageVersionsProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  // Counted from 1.
  readonly current: number;
  readonly count: number;
  readonly onCurrentChange: (current: number) => void;
  readonly label?: string;
  readonly previousLabel?: string;
  readonly nextLabel?: string;
}

// Under a message that was changed: leads to what it was before, and to what followed then.
export function MessageVersions({
  current,
  count,
  onCurrentChange,
  label,
  previousLabel,
  nextLabel,
  className,
  ...rest
}: MessageVersionsProps) {
  const text = useUiText(
    {
      ja: { label: "メッセージの版", previous: "前の版", next: "次の版" },
      zh: { label: "消息的版本", previous: "上一版", next: "下一版" },
      "zh-Hant": { label: "訊息的版本", previous: "上一版", next: "下一版" },
      ko: { label: "메시지 버전", previous: "이전 버전", next: "다음 버전" },
      en: {
        label: "Versions of the message",
        previous: "Previous version",
        next: "Next version",
      },
    },
    { label, previous: previousLabel, next: nextLabel },
  );
  const { region, announce } = useAnnouncement();
  const go = (to: number) => {
    if (to < 1 || to > count) return;
    announce(`${text.label} ${to}/${count}`);
    onCurrentChange(to);
  };
  return (
    <div
      role="group"
      aria-label={`${text.label} ${current}/${count}`}
      {...rest}
      className={classes("ui-message-versions ui-chrome", className)}
    >
      <IconButton
        label={text.previous}
        size="compact"
        tone="plain"
        disabled={current <= 1}
        focusableWhenDisabled
        onClick={() => go(current - 1)}
      >
        <Icon icon={ChevronLeft} />
      </IconButton>
      <span className="ui-message-versions__count ui-tabular" aria-hidden>
        {current}/{count}
      </span>
      <IconButton
        label={text.next}
        size="compact"
        tone="plain"
        tooltipAlign="end"
        disabled={current >= count}
        focusableWhenDisabled
        onClick={() => go(current + 1)}
      >
        <Icon icon={ChevronRight} />
      </IconButton>
      {region}
    </div>
  );
}
