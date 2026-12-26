"use client";

import {
  File,
  FileArchive,
  FileAudio,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  type LucideIcon,
  Presentation,
  RotateCw,
  X,
} from "lucide-react";
import {
  Children,
  type ComponentProps,
  useEffect,
  useRef,
  useState,
} from "react";
import { IconButton } from "./button";
import {
  cutFileName,
  type FileKind,
  fileKindOf,
  formatFileSize,
} from "./file-name";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { ProgressBar } from "./progress-bar";
import { useUiLocale, useUiText } from "./ui-text";
import "./attachment.css";

export type { FileKind } from "./file-name";

export type AttachmentSize = "regular" | "compact";

const icons: Readonly<Record<FileKind, LucideIcon>> = {
  document: FileText,
  sheet: FileSpreadsheet,
  slides: Presentation,
  image: FileImage,
  audio: FileAudio,
  video: FileVideo,
  archive: FileArchive,
  code: FileCode,
  other: File,
};

const leaveMs = 240;

export interface AttachmentProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  readonly name: string;
  readonly size?: AttachmentSize;
  readonly bytes?: number;
  // Worked out from the extension; say it where the name does not tell.
  readonly kind?: FileKind;
  // The address of a small picture in the place of the icon.
  readonly thumbnail?: string;
  // From 0 to 100 while it is sent; null as long as the end is not known.
  readonly progress?: number | null;
  // It could not be sent: true, or a few words that say why.
  readonly failed?: boolean | string;
  readonly onOpen?: () => void;
  readonly onRetry?: () => void;
  // Called once the file has faded out.
  readonly onRemove?: () => void;
  readonly removeLabel?: string;
  readonly retryLabel?: string;
  readonly uploadingLabel?: string;
}

export function Attachment({
  name,
  size = "regular",
  bytes,
  kind = fileKindOf(name),
  thumbnail,
  progress,
  failed = false,
  onOpen,
  onRetry,
  onRemove,
  removeLabel,
  retryLabel,
  uploadingLabel,
  className,
  ...rest
}: AttachmentProps) {
  const text = useUiText(
    {
      ja: {
        remove: "添付を外す",
        retry: "もう一度送る",
        uploading: "アップロード中",
        failed: "アップロード失敗",
      },
      zh: {
        remove: "移除附件",
        retry: "重新上传",
        uploading: "正在上传",
        failed: "上传失败",
      },
      "zh-Hant": {
        remove: "移除附件",
        retry: "重新上傳",
        uploading: "正在上傳",
        failed: "上傳失敗",
      },
      ko: {
        remove: "첨부 파일 제거",
        retry: "다시 업로드",
        uploading: "업로드 중",
        failed: "업로드 실패",
      },
      en: {
        remove: "Remove attachment",
        retry: "Upload again",
        uploading: "Uploading",
        failed: "Upload failed",
      },
    },
    { remove: removeLabel, retry: retryLabel, uploading: uploadingLabel },
  );
  const locale = useUiLocale();
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const hasFailed = failed !== false;
  const uploading = !hasFailed && progress !== undefined;
  const [start, end] = cutFileName(name);
  const shownName = (
    <>
      <span className="ui-spoken">{name}</span>
      <span className="ui-attachment__start" aria-hidden>
        {start}
      </span>
      <span className="ui-attachment__end" aria-hidden>
        {end}
      </span>
    </>
  );
  const detail = hasFailed ? (
    <span className="ui-attachment__error">
      {typeof failed === "string" ? failed : text.failed}
    </span>
  ) : uploading ? (
    <>
      <ProgressBar
        value={progress}
        tone="accent"
        label={`${text.uploading} ${name}`}
      />
      {progress !== null && (
        <span className="ui-attachment__share ui-tabular ui-chrome" aria-hidden>
          {Math.round(progress)}%
        </span>
      )}
    </>
  ) : (
    bytes !== undefined && formatFileSize(bytes, locale)
  );
  return (
    <div
      {...rest}
      className={classes(
        "ui-attachment ui-lined ui-holder",
        `ui-attachment--${size}`,
        onOpen !== undefined && `ui-attachment--opens ui-chrome ${pressClass}`,
        className,
      )}
      data-state={hasFailed ? "failed" : uploading ? "uploading" : "ready"}
      data-leaving={leaving || undefined}
      inert={leaving}
    >
      {thumbnail === undefined ? (
        <Icon
          icon={icons[kind]}
          size={size === "regular" ? 20 : 16}
          className="ui-attachment__icon"
        />
      ) : (
        <img src={thumbnail} alt="" className="ui-attachment__picture" />
      )}
      <span
        className={classes(
          "ui-attachment__text",
          size === "regular" && "ui-ink-box",
        )}
      >
        {onOpen === undefined ? (
          <span className="ui-attachment__name">{shownName}</span>
        ) : (
          <button
            type="button"
            className="ui-attachment__name ui-attachment__open"
            onClick={onOpen}
          >
            {shownName}
          </button>
        )}
        {detail !== false && (
          <span className="ui-attachment__detail">{detail}</span>
        )}
      </span>
      {((hasFailed && onRetry !== undefined) || onRemove !== undefined) && (
        <span className="ui-attachment__actions">
          {hasFailed && onRetry !== undefined && (
            <IconButton
              label={text.retry}
              size="compact"
              tone="plain"
              tooltipSide="top"
              onClick={onRetry}
            >
              <Icon icon={RotateCw} />
            </IconButton>
          )}
          {onRemove !== undefined && (
            <IconButton
              label={text.remove}
              size="compact"
              tone="plain"
              tooltipSide="top"
              data-attachment-remove
              onClick={() => {
                setLeaving(true);
                timer.current = window.setTimeout(onRemove, leaveMs);
              }}
            >
              <Icon icon={X} />
            </IconButton>
          )}
        </span>
      )}
    </div>
  );
}

// Several files side by side, over a turn of a conversation or in a composer. Keep it there while it is empty, so the
// first file opens its room and the last one closes it.
export function AttachmentList({
  className,
  children,
  ...rest
}: ComponentProps<"ul">) {
  return (
    <ul {...rest} className={classes("ui-attachment-list", className)}>
      {Children.map(children, (child) => (
        <li>{child}</li>
      ))}
    </ul>
  );
}
