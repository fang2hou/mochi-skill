"use client";

import {
  type ComponentProps,
  createContext,
  type CSSProperties,
  type ReactNode,
  type Ref,
  use,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  PanelLine,
  type PanelLineProps,
  type PanelsOrientation,
} from "./panel-line";
import { type PanelOptions, PanelGroup } from "./panel-group";
import { classes } from "./part";
import { type UiTexts, useUiText } from "./ui-text";
import "./resizable.css";

export type { PanelSize } from "./panel-sizes";
export type { PanelsOrientation } from "./panel-line";

const texts: UiTexts<"horizontal" | "vertical"> = {
  ja: { horizontal: "幅を変更", vertical: "高さを変更" },
  zh: { horizontal: "调整宽度", vertical: "调整高度" },
  "zh-Hant": { horizontal: "調整寬度", vertical: "調整高度" },
  ko: { horizontal: "너비 조절", vertical: "높이 조절" },
  en: { horizontal: "Change the width", vertical: "Change the height" },
};

interface GroupFrame {
  readonly group: PanelGroup;
  readonly orientation: PanelsOrientation;
}

const GroupContext = createContext<GroupFrame | undefined>(undefined);

function useGroup(): GroupFrame {
  const frame = use(GroupContext);
  if (frame === undefined)
    throw new Error("A panel and its handle stand in a ResizablePanelGroup");
  return frame;
}

function assign<Target>(ref: Ref<Target> | undefined, element: Target | null) {
  if (typeof ref === "function") return ref(element);
  if (ref) ref.current = element;
  return undefined;
}

export interface ResizablePanelGroupProps extends ComponentProps<"div"> {
  // Side by side, or one above the other.
  readonly orientation?: PanelsOrientation;
  // Remembers the sizes in this browser under this name.
  readonly storageKey?: string;
}

// As large as the box around it, which says how high it is.
export function ResizablePanelGroup({
  orientation = "horizontal",
  storageKey,
  className,
  ref,
  ...rest
}: ResizablePanelGroupProps) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useMemo(
    () => ({ group: new PanelGroup(orientation, storageKey), orientation }),
    [orientation, storageKey],
  );
  useLayoutEffect(
    () => (root.current === null ? undefined : frame.group.watch(root.current)),
    [frame],
  );
  return (
    <GroupContext value={frame}>
      <div
        ref={(element) => {
          root.current = element;
          return assign(ref, element);
        }}
        data-panels={orientation}
        className={classes("ui-resizable", className)}
        {...rest}
      />
    </GroupContext>
  );
}

// Close to what the script works out, for the page before it has run.
function firstFlex({
  collapsible,
  collapsed,
  collapsedSize = 0,
  size: said,
  defaultSize,
}: PanelOptions): CSSProperties {
  const size = collapsible && collapsed ? collapsedSize : (said ?? defaultSize);
  if (size === undefined) return { flex: "1 1 0" };
  return { flex: `0 1 ${typeof size === "number" ? `${size}px` : size}` };
}

export interface ResizablePanelProps
  extends ComponentProps<"div">, PanelOptions {}

// Its props belong to the content. The box around it has the size and cuts off what goes past it.
export function ResizablePanel({
  defaultSize,
  minSize = 0,
  maxSize,
  collapsible = false,
  collapsedSize = 0,
  collapsed,
  onCollapsedChange,
  size,
  onSizeChange,
  onSizeCommitted,
  className,
  ...rest
}: ResizablePanelProps) {
  const { group, orientation } = useGroup();
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const options = {
    defaultSize,
    minSize,
    maxSize,
    collapsible,
    collapsedSize,
    collapsed,
    onCollapsedChange,
    size,
    onSizeChange,
    onSizeCommitted,
  };
  const latest = useRef(options);
  useLayoutEffect(() => {
    latest.current = options;
  });
  useLayoutEffect(
    () =>
      box.current === null
        ? undefined
        : group.addPanel(box.current, () => latest.current),
    [group],
  );
  useLayoutEffect(() => {
    if (box.current !== null) group.changePanel(box.current);
  }, [group, size, minSize, maxSize, collapsible, collapsedSize, collapsed]);
  // The group writes the size from then on, so the page never says it again.
  const [flex] = useState(() => firstFlex(options));
  const isRail =
    collapsible && collapsedSize > 0 && orientation === "horizontal";
  return (
    <div
      ref={box}
      id={id}
      className="ui-resizable__panel"
      data-rail={isRail || undefined}
      style={
        isRail
          ? ({ ...flex, "--panel-rail": `${collapsedSize}px` } as CSSProperties)
          : flex
      }
    >
      <div className={classes("ui-resizable__content", className)} {...rest} />
    </div>
  );
}

export interface ResizablePanelHeadProps extends ComponentProps<"div"> {
  // What stands at the end, such as the button that folds the panel.
  readonly action?: ReactNode;
}

// A name and a button at the top of a panel. Where the panel becomes a rail the name fades and the button, which keeps
// its distance to the line, comes to stand in the middle.
export function ResizablePanelHead({
  action,
  className,
  children,
  ...rest
}: ResizablePanelHeadProps) {
  return (
    <div className={classes("ui-resizable__head", className)} {...rest}>
      <div className="ui-resizable__name">
        <span className="ui-resizable__title">{children}</span>
      </div>
      {action !== undefined && (
        <div className="ui-resizable__action">{action}</div>
      )}
    </div>
  );
}

export interface ResizableHandleProps extends Omit<
  PanelLineProps,
  "hand" | "orientation"
> {
  // Its name for a screen reader.
  readonly label?: string;
}

// Between two panels. It is drawn by hand and by key; a double click brings the first size back.
export function ResizableHandle({
  label,
  ref,
  onHeldChange,
  ...rest
}: ResizableHandleProps) {
  const { group, orientation } = useGroup();
  const line = useRef<HTMLDivElement>(null);
  const text = useUiText(texts, { [orientation]: label });
  useLayoutEffect(
    () => (line.current === null ? undefined : group.addLine(line.current)),
    [group],
  );
  return (
    <PanelLine
      ref={(element) => {
        line.current = element;
        return assign(ref, element);
      }}
      hand={() =>
        line.current === null ? undefined : group.handOf(line.current)
      }
      onHeldChange={(held) => {
        if (line.current !== null) group.setHeld(line.current, held);
        onHeldChange?.(held);
      }}
      orientation={orientation}
      aria-label={text[orientation]}
      {...rest}
    />
  );
}
