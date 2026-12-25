import { useCallback, useEffect, useRef, useState } from "react";
import { Button, type ButtonProps } from "./button.tsx";

export type Feedback = "idle" | "working" | "done";

const doneHoldMs = 1600;

export function useFeedback(): {
  readonly state: Feedback;
  readonly run: (task: () => Promise<boolean | void>) => Promise<void>;
} {
  const [state, setState] = useState<Feedback>("idle");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const run = useCallback(async (task: () => Promise<boolean | void>) => {
    window.clearTimeout(timer.current);
    setState("working");
    let succeeded = false;
    try {
      succeeded = (await task()) !== false;
    } catch (error) {
      console.error(error);
    }
    setState(succeeded ? "done" : "idle");
    if (succeeded)
      timer.current = window.setTimeout(() => setState("idle"), doneHoldMs);
  }, []);
  return { state, run };
}

export function Thinking({ label }: { readonly label?: string }) {
  return (
    <span className="thinking">
      {label}
      <span className="thinking__dots" aria-hidden>
        <span />
        <span />
        <span />
      </span>
    </span>
  );
}

export function DrawnCheck({ size = 20 }: { readonly size?: 16 | 20 }) {
  return (
    <svg
      aria-hidden
      className="drawn-check icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={size === 20 ? 2.4 : 2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12.5 9 17.5 20 6.5" pathLength={1} />
    </svg>
  );
}

export function Spinner({ size = 16 }: { readonly size?: 16 | 20 }) {
  return (
    <svg
      aria-hidden
      className="spinner icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity={0.25}
        strokeWidth={2.5}
      />
      <path
        d="M12 3a9 9 0 0 1 9 9"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

interface FeedbackButtonProps extends ButtonProps {
  readonly feedback: Feedback;
  readonly workingLabel: string;
  readonly doneLabel: string;
}

export function FeedbackButton({
  feedback,
  workingLabel,
  doneLabel,
  leading,
  trailing,
  children,
  className,
  onClick,
  ...rest
}: FeedbackButtonProps) {
  const busy = feedback !== "idle";
  return (
    <Button
      {...rest}
      className={["feedback-button", className].filter(Boolean).join(" ")}
      data-feedback={feedback}
      aria-busy={feedback === "working" || undefined}
      aria-label={
        feedback === "working"
          ? workingLabel
          : feedback === "done"
            ? doneLabel
            : rest["aria-label"]
      }
      onClick={(event) => {
        if (!busy) onClick?.(event);
      }}
    >
      <span
        className="feedback-button__face"
        data-face="content"
        aria-hidden={busy || undefined}
      >
        {leading !== undefined && (
          <span className="feedback-button__lead">
            {leading}
            {feedback === "working" && <Spinner />}
          </span>
        )}
        {children !== undefined && (
          <span className="feedback-button__label">{children}</span>
        )}
        {trailing}
      </span>
      <span className="feedback-button__face" data-face="done" aria-hidden>
        {feedback === "done" && <DrawnCheck />}
      </span>
    </Button>
  );
}
