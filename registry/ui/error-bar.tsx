import type { ReactNode } from "react";
import { Badge } from "./badge";
import { type PartProps, usePart } from "./part";
import { useUiText } from "./ui-text";
import "./error-bar.css";

export interface ErrorBarProps extends PartProps<"div"> {
  readonly badge?: string;
  readonly action?: ReactNode;
}

export function ErrorBar({ badge, action, children, ...rest }: ErrorBarProps) {
  const text = useUiText({
    ja: { failed: "失敗" },
    zh: { failed: "失败" },
    "zh-Hant": { failed: "失敗" },
    ko: { failed: "실패" },
    en: { failed: "Failed" },
  });
  const props = {
    role: "alert",
    ...rest,
    children: (
      <>
        <Badge tone="danger-strong">{badge ?? text.failed}</Badge>
        <p className="ui-error-bar__text">{children}</p>
        {action}
      </>
    ),
  };
  return usePart("div", "ui-error-bar", props);
}
