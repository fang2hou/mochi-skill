"use client";

import { Bookmark } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "./button";
import { Facts } from "./facts";
import { Icon } from "./icon";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import "./checkpoint.css";

export interface CheckpointProps extends Omit<
  ComponentProps<"div">,
  "children" | "role"
> {
  // What was done up to here, in a few words.
  readonly name: string;
  readonly at?: ReactNode;
  // Takes the conversation back to this point. Do it at once and offer the undo in a `toast`.
  readonly onReturn?: () => void;
  readonly returnLabel?: string;
}

// A point between two turns one can return to.
export function Checkpoint({
  name,
  at,
  onReturn,
  returnLabel,
  className,
  ...rest
}: CheckpointProps) {
  const text = useUiText(
    {
      ja: { return: "ここに戻る" },
      zh: { return: "回到这里" },
      "zh-Hant": { return: "回到這裡" },
      ko: { return: "여기로 돌아가기" },
      en: { return: "Return here" },
    },
    { return: returnLabel },
  );
  return (
    <div
      role="group"
      aria-label={name}
      {...rest}
      className={classes("ui-checkpoint", className)}
    >
      <span className="ui-checkpoint__name">
        <Icon icon={Bookmark} size={14} />
        <Facts items={at === undefined ? [name] : [name, at]} />
      </span>
      {onReturn !== undefined && (
        <Button
          tone="quiet"
          size="compact"
          aria-label={`${text.return} ${name}`}
          onClick={onReturn}
        >
          {text.return}
        </Button>
      )}
    </div>
  );
}
