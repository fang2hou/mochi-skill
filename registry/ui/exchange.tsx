"use client";

import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { type LayerStage, layerStage } from "./exchange-layers";
import { classes } from "./part";
import "./exchange.css";

export const layerClass = "ui-exchange__layer";

// What is there sooner needs no skeleton; the old content stays as long.
const patienceMs = 120;
// A skeleton that has come stays long enough to be seen as one.
const holdMs = 300;

const skeletonKey = "skeleton";

export interface ExchangeProps extends Omit<ComponentProps<"div">, "children"> {
  // Names the content. Another value exchanges it; under the same one it changes as ever.
  readonly value: string | number | boolean;
  readonly children?: ReactNode;
  // The content is on its way: the old one stays for a moment, then the skeleton comes.
  readonly loading?: boolean;
  readonly skeleton?: ReactNode;
  // Off where the box around it takes care of its own height.
  readonly glides?: boolean;
}

// Content that is exchanged fades over in its place, and the room glides to the new height. The layers add up their
// light, so what is the same in both stands still. A word, a figure or a command that changes is a `ChangingText`.
export function Exchange({
  value,
  children,
  loading = false,
  skeleton,
  glides = true,
  className,
  ...rest
}: ExchangeProps) {
  const target = `content ${String(value)}`;
  const hasSkeleton = skeleton !== undefined;
  const [front, setFront] = useState(
    loading && hasSkeleton ? skeletonKey : target,
  );
  const [kept, setKept] = useState<readonly string[]>([front]);
  const [skeletonIs, setSkeletonIs] = useState<"late" | "held" | "free">(
    "late",
  );
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<LayerStage>(undefined);
  const onSkeleton = front === skeletonKey;
  const unseen = onSkeleton && skeletonIs === "late";

  if (!loading && front !== target && !(onSkeleton && skeletonIs === "held"))
    setFront(target);
  if (!kept.includes(front)) setKept([...kept, front]);

  useEffect(() => {
    if (!loading || !hasSkeleton || (onSkeleton && skeletonIs !== "late"))
      return undefined;
    const timer = window.setTimeout(() => {
      setFront(skeletonKey);
      setSkeletonIs("held");
    }, patienceMs);
    return () => window.clearTimeout(timer);
  }, [loading, hasSkeleton, onSkeleton, skeletonIs]);
  useEffect(() => {
    if (skeletonIs !== "held") return undefined;
    const timer = window.setTimeout(() => setSkeletonIs("free"), holdMs);
    return () => window.clearTimeout(timer);
  }, [skeletonIs]);

  useLayoutEffect(() => {
    const own = layerStage();
    stage.current = own;
    return own.stop;
  }, []);
  useLayoutEffect(() => {
    const next = root.current?.querySelector<HTMLElement>(
      `:scope > .${layerClass}:not([data-away])`,
    );
    if (next) stage.current?.show(next, { glides, unseen });
  }, [front, glides, unseen]);

  return (
    <div
      {...rest}
      ref={root}
      className={classes("ui-exchange", className)}
      data-exchanging={kept.length > 1 || undefined}
    >
      {kept.map((key) => (
        <Layer
          key={key}
          away={key !== front}
          late={unseen}
          skeleton={key === skeletonKey}
          left={key !== front || (key !== target && key !== skeletonKey)}
          live={key === front && (onSkeleton || (key === target && !loading))}
          onGone={() => setKept((now) => now.filter((each) => each !== key))}
        >
          {key === skeletonKey ? skeleton : children}
        </Layer>
      ))}
    </div>
  );
}

interface LayerProps {
  readonly away: boolean;
  readonly late: boolean;
  readonly skeleton: boolean;
  // Nobody is to reach it any more, although it may still be seen.
  readonly left: boolean;
  readonly live: boolean;
  readonly onGone: () => void;
  readonly children: ReactNode;
}

function Layer({
  away,
  late,
  skeleton,
  left,
  live,
  onGone,
  children,
}: LayerProps) {
  const layer = useRef<HTMLDivElement>(null);
  const held = useRef<ReactNode>(null);
  const gone = useRef(onGone);
  useLayoutEffect(() => {
    if (live) held.current = children;
    gone.current = onGone;
  });
  useEffect(() => {
    if (!away || layer.current === null) return undefined;
    let current = true;
    const element = layer.current;
    // Sent back and away again it fades anew, so its end is asked for until nothing runs.
    const wait = async () => {
      for (;;) {
        // Out of sight, below `content-visibility`, an animation that has ended stays in the list.
        const running = element
          .getAnimations()
          .filter(({ playState }) => playState !== "finished");
        if (!current || running.length === 0) break;
        await Promise.allSettled(running.map(({ finished }) => finished));
      }
      if (current) gone.current();
    };
    void wait();
    return () => {
      current = false;
    };
  }, [away]);
  return (
    <div
      ref={layer}
      className={layerClass}
      data-away={away || undefined}
      data-late={late || undefined}
      data-skeleton={skeleton || undefined}
      aria-hidden={left || undefined}
      inert={left}
    >
      {live ? children : held.current}
    </div>
  );
}
