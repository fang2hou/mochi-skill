"use client";

import { ArrowUp } from "lucide-react";
import {
  type ClipboardEvent,
  type DragEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useRef,
  useState,
} from "react";
import { IconButton } from "./button";
import { sendsMessage } from "./composer-keys";
import { Icon, StopGlyph } from "./icon";
import { classes } from "./part";
import { Textarea, type TextareaProps } from "./textarea";
import { useUiText } from "./ui-text";
import "./composer.css";

export interface ComposerProps extends Omit<
  TextareaProps,
  "head" | "foot" | "onSubmit" | "aria-label"
> {
  // Enter or the button. Text of its own is cleared by the composer; with `value` the caller clears it.
  readonly onSend: (value: string) => void;
  // The agent works: the button stops it, and Enter waits.
  readonly working?: boolean;
  readonly onStop?: () => void;
  // An `AttachmentList` over the text.
  readonly attachments?: ReactNode;
  // Files pasted into the text or dropped on the box. Without it the browser does what it always does.
  readonly onFiles?: (files: readonly File[]) => void;
  // At the start of the row below: attach a file, a menu.
  readonly tools?: ReactNode;
  // Says whether there is something to send when it is not the text, such as a file, or when a file is still on its way.
  readonly sendable?: boolean;
  readonly label?: string;
  readonly sendLabel?: string;
  readonly stopLabel?: string;
  readonly dropLabel?: string;
}

export function Composer({
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  working = false,
  onStop,
  attachments,
  onFiles,
  tools,
  sendable,
  label,
  sendLabel,
  stopLabel,
  dropLabel,
  placeholder,
  disabled = false,
  minRows = 1,
  maxRows = 8,
  className,
  style,
  onKeyDown,
  onPaste,
  ref,
  ...rest
}: ComposerProps) {
  const text = useUiText(
    {
      ja: {
        label: "エージェントへのメッセージ",
        placeholder: "依頼したいことを入力",
        send: "送信",
        stop: "停止",
        drop: "ここにドロップして添付",
      },
      zh: {
        label: "发给智能体的消息",
        placeholder: "输入想交代的事",
        send: "发送",
        stop: "停止",
        drop: "松开即可添加文件",
      },
      "zh-Hant": {
        label: "傳給智慧代理的訊息",
        placeholder: "輸入想交代的事",
        send: "傳送",
        stop: "停止",
        drop: "放開即可加入檔案",
      },
      ko: {
        label: "에이전트에게 보내는 메시지",
        placeholder: "부탁할 일을 입력하세요",
        send: "보내기",
        stop: "중지",
        drop: "여기에 놓아 첨부",
      },
      en: {
        label: "Message to the agent",
        placeholder: "Ask for something",
        send: "Send",
        stop: "Stop",
        drop: "Drop to attach",
      },
    },
    { label, placeholder, send: sendLabel, stop: stopLabel, drop: dropLabel },
  );
  const [own, setOwn] = useState(defaultValue);
  const written = value ?? own;
  const field = useRef<HTMLTextAreaElement>(null);
  const canSend = !disabled && !working && (sendable ?? written.trim() !== "");

  const change = (next: string) => {
    setOwn(next);
    onValueChange?.(next);
  };
  const send = () => {
    if (!canSend) return;
    onSend(written.trim());
    if (value === undefined) change("");
    field.current?.focus();
  };
  const sendOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || !sendsMessage(event)) return;
    event.preventDefault();
    send();
  };
  // The second click of a double click on send would land on stop.
  const press = (event: MouseEvent) => {
    if (!working) send();
    else if (event.detail <= 1) onStop?.();
  };
  // The button that removed a file by key is gone, and the focus with it.
  const keepFocus = (event: MouseEvent) => {
    if (
      event.detail === 0 &&
      event.target instanceof Element &&
      event.target.closest("[data-attachment-remove]") !== null
    )
      field.current?.focus();
  };
  const [dropping, setDropping] = useState(false);
  const takesFiles = onFiles !== undefined && !disabled;
  // A cell copied from a sheet comes as text and as a picture of it; the text is what was meant.
  const pasteFiles = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    onPaste?.(event);
    const { files, types } = event.clipboardData;
    if (!takesFiles || files.length === 0 || types.includes("text/plain"))
      return;
    event.preventDefault();
    onFiles([...files]);
  };
  const dragOver = (event: DragEvent) => {
    if (!takesFiles || !event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    setDropping(true);
  };
  const dragLeave = (event: DragEvent) => {
    const to = event.relatedTarget;
    if (!(to instanceof Node && event.currentTarget.contains(to)))
      setDropping(false);
  };
  const drop = (event: DragEvent) => {
    setDropping(false);
    if (!takesFiles || event.dataTransfer.files.length === 0) return;
    event.preventDefault();
    onFiles([...event.dataTransfer.files]);
    field.current?.focus();
  };
  return (
    <div
      className={classes("ui-composer", className)}
      style={style}
      data-dropping={dropping || undefined}
      onDragOver={dragOver}
      onDragLeave={dragLeave}
      onDrop={drop}
    >
      <Textarea
        {...rest}
        ref={(element) => {
          field.current = element;
          if (typeof ref === "function") return ref(element);
          if (ref) ref.current = element;
          return undefined;
        }}
        className="ui-composer__box"
        aria-label={text.label}
        placeholder={text.placeholder}
        enterKeyHint="send"
        value={written}
        onValueChange={change}
        onKeyDown={sendOnEnter}
        onPaste={pasteFiles}
        disabled={disabled}
        minRows={minRows}
        maxRows={maxRows}
        head={
          attachments !== undefined && (
            <div className="ui-composer__attachments" onClick={keepFocus}>
              {attachments}
            </div>
          )
        }
        foot={
          <>
            <span className="ui-composer__tools">{tools}</span>
            <IconButton
              label={working ? text.stop : text.send}
              tone="primary"
              size="small"
              tooltipSide="top"
              tooltipAlign="end"
              className="ui-composer__send"
              data-working={working || undefined}
              disabled={!working && !canSend}
              focusableWhenDisabled
              onClick={press}
            >
              <Icon icon={ArrowUp} />
              <StopGlyph size={16} />
            </IconButton>
          </>
        }
      />
      <span className="ui-composer__drop" aria-hidden>
        {text.drop}
      </span>
    </div>
  );
}
