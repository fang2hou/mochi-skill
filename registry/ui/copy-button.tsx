"use client";

import type { CSSProperties } from "react";
import { Copy } from "lucide-react";
import { FeedbackButton, useFeedback } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { Tooltip } from "./tooltip";
import { useUiText } from "./ui-text";
import "./copy-button.css";

export interface CopyButtonProps {
  // What lands in the clipboard; a function is asked at the press.
  readonly text: string | (() => string);
  readonly tone?: "plain" | "quiet";
  // Shows the word beside the icon.
  readonly labelled?: boolean;
  readonly label?: string;
  readonly copyingLabel?: string;
  readonly copiedLabel?: string;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export function CopyButton({
  text,
  tone = "plain",
  labelled = false,
  label,
  copyingLabel,
  copiedLabel,
  className,
  style,
}: CopyButtonProps) {
  const words = useUiText(
    {
      ja: { label: "コピー", copying: "コピー中", copied: "コピーしました" },
      zh: { label: "复制", copying: "正在复制", copied: "已复制" },
      "zh-Hant": { label: "複製", copying: "正在複製", copied: "已複製" },
      ko: { label: "복사", copying: "복사 중", copied: "복사했습니다" },
      en: { label: "Copy", copying: "Copying", copied: "Copied" },
    },
    { label, copying: copyingLabel, copied: copiedLabel },
  );
  const { state, run } = useFeedback();
  const button = (
    <FeedbackButton
      tone={tone}
      size="compact"
      className={classes(!labelled && "ui-copy-button", className)}
      style={style}
      aria-label={labelled ? undefined : words.label}
      feedback={state}
      workingLabel={words.copying}
      doneLabel={words.copied}
      leading={<Icon icon={Copy} size={labelled ? 14 : 16} />}
      onClick={() =>
        void run(async () =>
          navigator.clipboard.writeText(
            typeof text === "string" ? text : text(),
          ),
        )
      }
    >
      {labelled ? words.label : undefined}
    </FeedbackButton>
  );
  return labelled ? button : <Tooltip label={words.label}>{button}</Tooltip>;
}
