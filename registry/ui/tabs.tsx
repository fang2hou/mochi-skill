"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { useRender } from "@base-ui/react/use-render";
import {
  type ComponentProps,
  createContext,
  type RefObject,
  use,
  useLayoutEffect,
  useRef,
} from "react";
import { layerClass } from "./exchange";
import { type LayerStage, layerStage } from "./exchange-layers";
import { plainText } from "./option-list";
import { classes } from "./part";
import { segmentRowClass } from "./segment-room";
import { segmentClass, segmentedClass, type SegmentedSize } from "./segmented";
import { SelectionThumb } from "./selection-thumb";
import "./tabs.css";

type Styled<Props> = Omit<Props, "className"> & { readonly className?: string };

const StageContext = createContext<RefObject<LayerStage | null> | undefined>(
  undefined,
);

export interface TabsProps<Value extends string> extends Styled<
  Omit<
    ComponentProps<typeof BaseTabs.Root>,
    "value" | "defaultValue" | "onValueChange"
  >
> {
  readonly value?: Value;
  readonly defaultValue?: Value;
  readonly onValueChange?: (value: Value) => void;
}

export function Tabs<Value extends string>({
  className,
  onValueChange,
  ...rest
}: TabsProps<Value>) {
  const stage = useRef<LayerStage>(null);
  useLayoutEffect(
    () => () => {
      stage.current?.stop();
      stage.current = null;
    },
    [],
  );
  return (
    <StageContext value={stage}>
      <BaseTabs.Root
        className={classes("ui-tabs", className)}
        onValueChange={(next: Value | null) => {
          if (next !== null) onValueChange?.(next);
        }}
        {...rest}
      />
    </StageContext>
  );
}

export interface TabsListProps extends Styled<
  ComponentProps<typeof BaseTabs.List>
> {
  readonly label: string;
  readonly size?: SegmentedSize;
  readonly fill?: boolean;
  // Lists with the same name on different screens let the background glide from one to the other.
  readonly thumbGroup?: string;
}

export function TabsList({
  label,
  size,
  fill,
  thumbGroup,
  activateOnFocus = true,
  className,
  children,
  ...rest
}: TabsListProps) {
  return (
    <BaseTabs.List
      className={segmentedClass({ size, fill, className })}
      aria-label={label}
      activateOnFocus={activateOnFocus}
      {...rest}
    >
      <div className={segmentRowClass}>
        <SelectionThumb group={thumbGroup} />
        {children}
      </div>
    </BaseTabs.List>
  );
}

export type TabsTabProps = Styled<ComponentProps<typeof BaseTabs.Tab>>;

export function TabsTab({ className, children, ...rest }: TabsTabProps) {
  const text = plainText(children);
  return (
    <BaseTabs.Tab className={segmentClass(className)} {...rest}>
      {text === undefined ? (
        children
      ) : (
        <span className="ui-segmented__label ui-bold-room" data-text={text}>
          {text}
        </span>
      )}
    </BaseTabs.Tab>
  );
}

export type TabsPanelProps = Styled<ComponentProps<typeof BaseTabs.Panel>>;

interface PanelLayerProps extends useRender.ComponentProps<"div"> {
  readonly shown: boolean;
}

// The effects of a panel run before those of the tabs around it, so the first one makes the stage.
function PanelLayer({ shown, render, ref, ...rest }: PanelLayerProps) {
  const stage = use(StageContext);
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!shown || panel.current === null || stage === undefined) return;
    stage.current ??= layerStage();
    stage.current.show(panel.current);
  }, [shown, stage]);
  return useRender({
    defaultTagName: "div",
    render,
    ref: ref === undefined ? panel : [ref, panel],
    props: rest,
  });
}

// The panel that goes fades out over the one that comes.
export function TabsPanel({ className, render, ...rest }: TabsPanelProps) {
  return (
    <BaseTabs.Panel
      className={classes("ui-tabs__panel", layerClass, className)}
      render={(props, { hidden, transitionStatus }) => (
        <PanelLayer
          {...props}
          render={render as useRender.RenderProp | undefined}
          shown={!hidden && transitionStatus !== "ending"}
        />
      )}
      {...rest}
    />
  );
}
