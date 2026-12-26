"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { CopyButton } from "./copy-button";
import { classes } from "./part";
import { ScrollArea } from "./scroll-area";
import { useUiText } from "./ui-text";
import "./code-block.css";

interface CodeLabels {
  // For a screen reader, where no file name says what it is.
  readonly label?: string;
  readonly copyLabel?: string;
}

export interface CodeBlockProps
  extends Omit<ComponentProps<"figure">, "children">, CodeLabels {
  // What is shown and copied.
  readonly code: string;
  readonly fileName?: string;
  // The same code painted by a highlighter of yours; `data-kind` on its spans (keyword, string, comment, constant,
  // name) takes the colours of the tokens.
  readonly children?: ReactNode;
  // Higher code scrolls inside.
  readonly maxRows?: number;
}

export function CodeBlock({
  code,
  fileName,
  children,
  maxRows = 20,
  label,
  copyLabel,
  className,
  style,
  ...rest
}: CodeBlockProps) {
  const text = useUiText(
    {
      ja: { label: "コード" },
      zh: { label: "代码" },
      "zh-Hant": { label: "程式碼" },
      ko: { label: "코드" },
      en: { label: "Code" },
    },
    { label },
  );
  const name = fileName ?? text.label;
  return (
    <figure
      aria-label={name}
      {...rest}
      className={classes("ui-code-block ui-lined", className)}
      style={{ "--code-max-rows": maxRows, ...style } as CSSProperties}
    >
      <figcaption className="ui-code-block__head">
        <span
          className={classes(
            "ui-code-block__name",
            fileName === undefined && "ui-chrome",
          )}
        >
          {name}
        </span>
        <CopyButton text={code} label={copyLabel} />
      </figcaption>
      <ScrollArea horizontal className="ui-code-block__scroll">
        <pre className="ui-code-block__code" translate="no">
          <code>{children ?? code}</code>
        </pre>
      </ScrollArea>
    </figure>
  );
}

export interface CodeCommandProps
  extends Omit<ComponentProps<"div">, "children">, CodeLabels {
  readonly command: string;
}

// A command in one line, however long: it scrolls sideways and is never broken.
export function CodeCommand({
  command,
  label,
  copyLabel,
  className,
  ...rest
}: CodeCommandProps) {
  const text = useUiText(
    {
      ja: { label: "コマンド" },
      zh: { label: "命令" },
      ko: { label: "명령어" },
      en: { label: "Command" },
    },
    { label },
  );
  return (
    <div
      role="group"
      aria-label={text.label}
      {...rest}
      className={classes("ui-code-command ui-lined ui-holder", className)}
    >
      <ScrollArea horizontal className="ui-code-command__scroll">
        <code className="ui-code-command__text" translate="no">
          {command.trim().replaceAll(/\s*\\?\n\s*/g, " ")}
        </code>
      </ScrollArea>
      <CopyButton text={command.trim()} label={copyLabel} />
    </div>
  );
}
