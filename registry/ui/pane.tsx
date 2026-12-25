"use client";

import { Component, type ReactNode } from "react";
import { Button } from "./button";
import { Card } from "./card";
import { ErrorBar } from "./error-bar";
import { reportError } from "./error-reports";
import { EntryPage } from "./page";
import { Toast, ToastStack } from "./toast";
import { type UiTexts, useUiText } from "./ui-text";

const texts: UiTexts<"broken" | "retry"> = {
  ja: { broken: "{name}を表示できませんでした", retry: "再試行" },
  zh: { broken: "无法显示{name}", retry: "重试" },
  "zh-Hant": { broken: "無法顯示{name}", retry: "重試" },
  ko: { broken: "{name} 표시 중 문제가 발생했습니다", retry: "다시 시도" },
  en: { broken: "Couldn’t display {name}", retry: "Try again" },
};

export type PaneFrame =
  "bar" | "card" | "dialog" | "screen" | ((notice: ReactNode) => ReactNode);

interface BrokenPaneProps {
  // Names it to the user: 「…を表示できませんでした」.
  readonly name: string;
  // What stands around the notice: nothing where the pane lies in a card, or the frame the pane itself would have drawn.
  // A dialog leaves a toast, and opening it again tries again. A function draws a frame only the app has.
  readonly frame: PaneFrame;
  // Replaces the whole sentence.
  readonly message?: string | undefined;
  readonly retryLabel?: string | undefined;
}

export interface PaneProps extends BrokenPaneProps {
  // Names the pane in the log.
  readonly id: string;
  // A function, so that what is worked out for this pane alone breaks this pane alone.
  readonly children: () => ReactNode;
  readonly onBroken?: () => void;
  readonly onRetry?: () => void;
}

// Keeps an error in one part of a screen from taking the others down.
export class Pane extends Component<PaneProps, { readonly broken: boolean }> {
  override state = { broken: false };

  static getDerivedStateFromError() {
    return { broken: true };
  }

  override componentDidCatch(error: unknown): void {
    const { id, onBroken } = this.props;
    reportError("pane", error, id);
    onBroken?.();
  }

  readonly #retry = () => {
    this.props.onRetry?.();
    this.setState({ broken: false });
  };

  override render(): ReactNode {
    const { name, frame, message, retryLabel, children } = this.props;
    if (!this.state.broken) return <Drawn draw={children} />;
    return (
      <BrokenPane
        name={name}
        frame={frame}
        message={message}
        retryLabel={retryLabel}
        onRetry={this.#retry}
      />
    );
  }
}

function Drawn({ draw }: { readonly draw: () => ReactNode }) {
  return draw();
}

function BrokenPane({
  name,
  frame,
  message,
  retryLabel,
  onRetry,
}: BrokenPaneProps & { readonly onRetry: () => void }) {
  const text = useUiText(texts, { broken: message, retry: retryLabel });
  const sentence = text.broken.replace("{name}", () => name);
  if (frame === "dialog")
    return (
      <ToastStack>
        <Toast urgent onClose={onRetry}>
          {sentence}
        </Toast>
      </ToastStack>
    );
  const notice = (
    <ErrorBar
      action={
        <Button tone="ghost" size="compact" onClick={onRetry}>
          {text.retry}
        </Button>
      }
    >
      {sentence}
    </ErrorBar>
  );
  if (typeof frame === "function") return frame(notice);
  switch (frame) {
    case "bar":
      return notice;
    case "card":
      return <Card>{notice}</Card>;
    case "screen":
      return (
        <EntryPage>
          <Card size="large">{notice}</Card>
        </EntryPage>
      );
  }
}
