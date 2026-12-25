import { type ReactNode, useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { DemoRow } from "./demo";
import { defineTexts, useTexts } from "./language";

const texts = defineTexts({
  ja: { again: "もう一度見る" },
  zh: { again: "再看一遍" },
  en: { again: "Play again" },
});

// Counts from 0 to `last`, one step each `ms`, and stays there.
export function useStage(last: number, ms: number): number {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setStage((value) => Math.min(value + 1, last)),
      ms,
    );
    return () => window.clearInterval(timer);
  }, [last, ms]);
  return stage;
}

// A scene that plays by itself, with a button that starts it anew.
export function Replay({ children }: { readonly children: ReactNode }) {
  const t = useTexts(texts);
  const [round, setRound] = useState(0);
  return (
    <>
      <div key={round}>{children}</div>
      <DemoRow>
        <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
          {t.again}
        </Button>
      </DemoRow>
    </>
  );
}
