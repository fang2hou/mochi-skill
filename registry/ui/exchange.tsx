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

// For a title or another short word inside exchanged content: it is gone before the next one comes in its place.
export const exchangedWord = "ui-exchange__word";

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
  // For a word, a figure or a label: the old one is gone before the new one comes, so the two are never read as one.
  readonly inTurn?: boolean;
  // Off where the box around it takes care of its own height.
  readonly glides?: boolean;
}

// Content that is exchanged fades over in its place, and the room glides to the new height. A ground belongs to the
// element around it, never to this one: the layers add up their light.
export function Exchange({
  value,
  children,
  loading = false,
  skeleton,
  inTurn = false,
  glides = true,
  className,
  ...rest
}: ExchangeProps) {
  const target = `content ${String(value)}`;
  const hasSkeleton = skeleton !== undefined;
  const [front, setFront] = useState(
    loading && hasSkeleton ? skeletonKey : target,
  );
  // The first paint has no motion; whatever comes after it fades in.
  const [painted, setPainted] = useState(false);
  const [kept, setKept] = useState<readonly string[]>([front]);
  const [skeletonIs, setSkeletonIs] = useState<"late" | "held" | "free">(
    "late",
  );
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<LayerStage>(undefined);
  const onSkeleton = front === skeletonKey;

  if (!loading && front !== target && !(onSkeleton && skeletonIs === "held"))
    setFront(target);
  if (!kept.includes(front)) {
    setKept([...kept, front]);
    setPainted(true);
  }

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
    if (next) stage.current?.show(next, glides);
  }, [front, glides]);

  return (
    <div
      {...rest}
      ref={root}
      className={classes("ui-exchange", className)}
      data-in-turn={inTurn || undefined}
      data-exchanging={kept.length > 1 || undefined}
    >
      {kept.map((key) => (
        <Layer
          key={key}
          away={key !== front}
          late={onSkeleton && skeletonIs === "late"}
          comes={
            !painted
              ? undefined
              : key !== skeletonKey && kept.includes(skeletonKey)
                ? "after-skeleton"
                : "after-content"
          }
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
  // Counts at the moment the layer comes.
  readonly comes: "after-content" | "after-skeleton" | undefined;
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
  comes,
  skeleton,
  left,
  live,
  onGone,
  children,
}: LayerProps) {
  const [added] = useState(comes);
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
    void Promise.allSettled(
      layer.current.getAnimations().map(({ finished }) => finished),
    ).then(() => {
      if (current) gone.current();
      return undefined;
    });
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
      data-added={added}
      data-skeleton={skeleton || undefined}
      aria-hidden={left || undefined}
      inert={left}
    >
      {live ? children : held.current}
    </div>
  );
}
