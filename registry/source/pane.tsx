import { Component, type ReactNode } from "react";
import { reportError } from "./error-reports.ts";
import { Button } from "./button.tsx";
import { ErrorBar } from "./error-bar.tsx";
import { Toast, ToastStack } from "./toast.tsx";

interface PaneProps {
  // Names the pane in the log.
  readonly id: string;
  // Names it to the user: 「…を表示できませんでした」.
  readonly name: string;
  // What stands around the notice: nothing where the pane lies in a card, or the frame the pane itself would have drawn.
  // A dialog leaves a toast, and opening it again tries again. A function draws a frame only the app has.
  readonly frame:
    "bar" | "card" | "dialog" | "screen" | ((notice: ReactNode) => ReactNode);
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
    const { name, frame, children } = this.props;
    if (!this.state.broken) return <Drawn draw={children} />;
    const text = `${name}を表示できませんでした`;
    if (frame === "dialog")
      return (
        <ToastStack>
          <Toast urgent onClose={this.#retry}>
            {text}
          </Toast>
        </ToastStack>
      );
    const notice = (
      <ErrorBar
        action={
          <Button tone="ghost" size="compact" onClick={this.#retry}>
            再試行
          </Button>
        }
      >
        {text}
      </ErrorBar>
    );
    if (typeof frame === "function") return frame(notice);
    switch (frame) {
      case "bar":
        return notice;
      case "card":
        return <section className="card side-card surface">{notice}</section>;
      case "screen":
        return (
          <main className="entry">
            <section className="card entry-card surface">{notice}</section>
          </main>
        );
    }
  }
}

function Drawn({ draw }: { readonly draw: () => ReactNode }) {
  return draw();
}
