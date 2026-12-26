"use client";

import { type LucideIcon, Menu, PanelLeft } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type Ref,
  type RefObject,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import { IconButton, type IconButtonProps } from "./button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./drawer";
import { FollowingPlate } from "./following-plate";
import { still } from "./glide";
import { Icon } from "./icon";
import { Shortcut } from "./kbd";
import { type LineHand, lineHand } from "./line-hand";
import { plainText } from "./option-list";
import { PanelLine, sayPlace } from "./panel-line";
import { type LineLimits, mostGiven } from "./panel-sizes";
import { classes, type PartProps, usePart } from "./part";
import { usePortalContainer } from "./portal-host";
import { pressClass } from "./press";
import { useRemembered } from "./remembered";
import { ScrollArea } from "./scroll-area";
import { SearchField, type SearchFieldProps } from "./search-field";
import { type PageMove, pageMove } from "./sidebar-page";
import { type PeekHand, watchPeek } from "./sidebar-peek";
import { Tooltip } from "./tooltip";
import { type UiTexts, useUiText } from "./ui-text";
import "./sidebar.css";

type SidebarWord =
  "navigation" | "open" | "sidebar" | "hide" | "show" | "width";

const texts: UiTexts<SidebarWord> = {
  ja: {
    navigation: "ナビゲーション",
    open: "ナビゲーションを開く",
    sidebar: "サイドバー",
    hide: "サイドバーを隠す",
    show: "サイドバーを表示",
    width: "サイドバーの幅",
  },
  zh: {
    navigation: "导航",
    open: "打开导航",
    sidebar: "侧边栏",
    hide: "隐藏侧边栏",
    show: "显示侧边栏",
    width: "侧边栏宽度",
  },
  "zh-Hant": {
    navigation: "導覽",
    open: "開啟導覽選單",
    sidebar: "側邊欄",
    hide: "隱藏側邊欄",
    show: "顯示側邊欄",
    width: "側邊欄寬度",
  },
  ko: {
    navigation: "탐색",
    open: "탐색 메뉴 열기",
    sidebar: "사이드바",
    hide: "사이드바 숨기기",
    show: "사이드바 표시",
    width: "사이드바 너비",
  },
  en: {
    navigation: "Navigation",
    open: "Open navigation",
    sidebar: "Sidebar",
    hide: "Hide sidebar",
    show: "Show sidebar",
    width: "Width of the sidebar",
  },
};

export interface SidebarState {
  // The window is too narrow for a sidebar beside the page: it is a drawer now.
  readonly narrow: boolean;
  // It lies over the page: as a drawer, or as the sheet of a hidden sidebar.
  readonly open: boolean;
  readonly setOpen: (open: boolean) => void;
  // It does not stand beside the page.
  readonly hidden: boolean;
  readonly setHidden: (hidden: boolean) => void;
}

type SidebarStand = "beside" | "over" | "hidden";

interface SidebarFrame extends SidebarState {
  readonly collapsible: boolean;
  readonly resizable: boolean;
  readonly stand: SidebarStand;
  readonly stoodAs: SidebarStand;
  readonly shortcut: string | undefined;
  readonly trigger: RefObject<HTMLButtonElement | null>;
  readonly places: Set<HTMLElement>;
  readonly width: number;
  readonly limits: WidthLimits;
  readonly setWidth: (width: number) => void;
  // For the time a hand holds the line: whether it was drawn so far that the sidebar has gone.
  readonly setDrawn: (drawn: "wide" | "away" | undefined) => void;
  // Brings it in for the keyboard, in the same frame.
  readonly call: () => void;
}

interface WidthLimits {
  readonly normal: number;
  readonly least: number;
  readonly most: number;
}

const nothing = () => undefined;

const SidebarContext = createContext<SidebarFrame | undefined>(undefined);

const alone: SidebarFrame = {
  narrow: false,
  open: false,
  setOpen: nothing,
  hidden: false,
  setHidden: nothing,
  collapsible: false,
  resizable: false,
  stand: "beside",
  stoodAs: "beside",
  shortcut: undefined,
  trigger: { current: null },
  places: new Set(),
  width: 272,
  limits: { normal: 272, least: 200, most: 420 },
  setWidth: nothing,
  setDrawn: nothing,
  call: nothing,
};

const useFrame = () => use(SidebarContext) ?? alone;

export function useSidebar(): SidebarState {
  return useFrame();
}

function useNarrow(breakpoint: number): boolean {
  const query = `(width < ${breakpoint}px)`;
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

const isWritten = (target: EventTarget | null) =>
  target instanceof Element &&
  target.closest(
    'input, textarea, select, [contenteditable]:not([contenteditable="false"])',
  ) !== null;

// A key on the page itself, not one that writes.
function useKey(
  matches: ((event: globalThis.KeyboardEvent) => boolean) | undefined,
  onKey: () => void,
) {
  const latest = useRef({ matches, onKey });
  useEffect(() => {
    latest.current = { matches, onKey };
  });
  const isOn = matches !== undefined;
  useEffect(() => {
    if (!isOn) return undefined;
    const answer = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing || event.altKey) return;
      if (isWritten(event.target) || !latest.current.matches?.(event)) return;
      event.preventDefault();
      if (!event.repeat) latest.current.onKey();
    };
    window.addEventListener("keydown", answer);
    return () => window.removeEventListener("keydown", answer);
  }, [isOn]);
}

interface Kept {
  readonly width?: number;
  readonly hidden?: boolean;
}

function keptIn(text: string | undefined): Kept {
  try {
    const kept = JSON.parse(text ?? "{}") as Kept | null;
    return {
      ...(Number.isFinite(kept?.width) && { width: kept?.width }),
      ...(typeof kept?.hidden === "boolean" && { hidden: kept.hidden }),
    };
  } catch {
    return {};
  }
}

export interface SidebarProviderProps {
  // In windows narrower than this, in pixels, the sidebar is a drawer; 0 keeps it beside the page at every width.
  readonly breakpoint?: number;
  // Its button and a key hide it, and it comes in at the edge. Without this the button is there in narrow windows alone.
  readonly collapsible?: boolean;
  // Its width is drawn at the edge.
  readonly resizable?: boolean;
  // A sidebar that is neither hidden nor drawn takes its width from `--sidebar-width` in the sheet.
  readonly defaultWidth?: number;
  readonly minWidth?: number;
  readonly maxWidth?: number;
  readonly defaultHidden?: boolean;
  readonly hidden?: boolean;
  readonly onHiddenChange?: (hidden: boolean) => void;
  // Remembers in this browser, under this name, how wide it is and whether it is hidden.
  readonly storageKey?: string;
  // Hides and shows it together with Cmd or Ctrl. One sidebar inside the page of another leaves the key to that one.
  readonly shortcut?: string | false;
  readonly children: ReactNode;
}

// Around the page, so that the button of the sidebar can stand in its header.
export function SidebarProvider({
  breakpoint = 900,
  collapsible = false,
  resizable = false,
  defaultWidth = 272,
  minWidth = 200,
  maxWidth = 420,
  defaultHidden = false,
  hidden: hiddenByPage,
  onHiddenChange,
  storageKey,
  shortcut: key = "b",
  children,
}: SidebarProviderProps) {
  const narrow = useNarrow(breakpoint);
  const isInner = use(SidebarContext) !== undefined;
  // In a small picture of a page nothing comes in.
  const isPicture = usePortalContainer() === null;
  const shortcut = isInner || !collapsible || key === false ? undefined : key;

  const [text, keep] = useRemembered(storageKey);
  const kept = useMemo(() => keptIn(text), [text]);
  const width = Math.min(
    Math.max(kept.width ?? defaultWidth, minWidth),
    maxWidth,
  );
  const hidden = collapsible && (hiddenByPage ?? kept.hidden ?? defaultHidden);
  const [wanted, setWanted] = useState(false);
  const [peeks, setPeeks] = useState(false);
  const [drawn, setDrawnTo] = useState<"wide" | "away">();
  const trigger = useRef<HTMLButtonElement>(null);
  const [places] = useState(() => new Set<HTMLElement>());
  const peek = useRef<PeekHand>(undefined);
  if (wanted && !narrow) setWanted(false);

  const isOff = hidden && !narrow;
  const stand: SidebarStand =
    drawn === "away"
      ? "hidden"
      : !hidden
        ? "beside"
        : peeks
          ? "over"
          : "hidden";
  const [stood, setStood] = useState({ now: stand, before: stand });
  if (stood.now !== stand) setStood({ now: stand, before: stood.now });

  const wasBeside = useRef(!hidden);
  useEffect(() => {
    if (!isOff || isPicture) return undefined;
    const hand = watchPeek(
      {
        places: () => [...places],
        triggers: () => (trigger.current === null ? [] : [trigger.current]),
        onChange: (shown) => flushSync(() => setPeeks(shown)),
      },
      wasBeside.current,
    );
    peek.current = hand;
    return () => {
      hand.stop();
      peek.current = undefined;
      setPeeks(false);
    };
  }, [isOff, isPicture, places]);
  useEffect(() => {
    wasBeside.current = !hidden;
  }, [hidden]);

  const latest = useRef({ kept, onHiddenChange, isSaidByPage: false });
  useLayoutEffect(() => {
    latest.current = {
      kept,
      onHiddenChange,
      isSaidByPage: hiddenByPage !== undefined,
    };
  });
  const actions = useMemo(() => {
    const change = (next: Kept) => {
      const { kept: before } = latest.current;
      latest.current = { ...latest.current, kept: { ...before, ...next } };
      keep(JSON.stringify(latest.current.kept));
    };
    return {
      setHidden: (next: boolean) => {
        if (next) peek.current?.sendAway();
        latest.current.onHiddenChange?.(next);
        if (!latest.current.isSaidByPage) change({ hidden: next });
        // The focus would be lost with it.
        const { activeElement } = document;
        if (next && [...places].some((place) => place.contains(activeElement)))
          trigger.current?.focus({ preventScroll: true });
      },
      setWidth: (next: number) => change({ width: Math.round(next) }),
      setDrawn: (next: "wide" | "away" | undefined) => {
        peek.current?.setDrawn(next !== undefined);
        setDrawnTo(next);
      },
      call: () => peek.current?.call(),
    };
  }, [keep, places]);

  useKey(
    shortcut === undefined
      ? undefined
      : (event) =>
          event.key.toLowerCase() === shortcut &&
          event.metaKey !== event.ctrlKey &&
          !event.shiftKey,
    () => (narrow ? setWanted(!wanted) : actions.setHidden(!hidden)),
  );

  const open = narrow ? wanted : stand === "over";
  const frame = useMemo<SidebarFrame>(
    () => ({
      ...actions,
      narrow,
      open,
      setOpen: (next) => {
        if (narrow) setWanted(next);
        else if (next) peek.current?.call();
        else peek.current?.letGo();
      },
      hidden: isOff,
      collapsible,
      resizable,
      stand,
      stoodAs: stood.before,
      shortcut,
      trigger,
      places,
      width,
      limits: { normal: defaultWidth, least: minWidth, most: maxWidth },
    }),
    [
      actions,
      narrow,
      open,
      isOff,
      collapsible,
      resizable,
      stand,
      stood.before,
      shortcut,
      places,
      width,
      defaultWidth,
      minWidth,
      maxWidth,
    ],
  );
  return <SidebarContext value={frame}>{children}</SidebarContext>;
}

export type SidebarTriggerProps = Omit<
  IconButtonProps,
  "label" | "children" | "ref"
> & {
  readonly label?: string;
  readonly children?: ReactNode;
};

// Hides and shows the sidebar beside the page; in a narrow window it opens the drawer.
export function SidebarTrigger({
  label,
  tone = "plain",
  className,
  children,
  onClick,
  ...rest
}: SidebarTriggerProps) {
  const text = useUiText(texts, { open: label, sidebar: label });
  const frame = useFrame();
  const { narrow, open, setOpen, hidden, setHidden, trigger } = frame;
  if (narrow)
    return (
      <IconButton
        ref={trigger}
        label={text.open}
        tone={tone}
        className={className}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(event) => {
          onClick?.(event);
          setOpen(true);
        }}
        {...rest}
      >
        {children ?? <Icon icon={Menu} size={20} />}
      </IconButton>
    );
  if (!frame.collapsible) return null;
  return (
    <Tooltip
      label={hidden ? text.show : text.hide}
      shortcut={
        frame.shortcut !== undefined && (
          <Shortcut keys={["mod", frame.shortcut]} />
        )
      }
      align="start"
    >
      <IconButton
        ref={trigger}
        label={text.sidebar}
        tone={tone}
        tooltip={false}
        className={classes("ui-sidebar-trigger", className)}
        aria-expanded={!hidden}
        onClick={(event) => {
          onClick?.(event);
          setHidden(!hidden);
        }}
        {...rest}
      >
        {children ?? (
          <Icon icon={PanelLeft} size={20} className="ui-sidebar__sign" />
        )}
      </IconButton>
    </Tooltip>
  );
}

// Its width is drawn at the edge. Nothing renders meanwhile: the width is a property of the box around it.
function useWidth(place: RefObject<HTMLElement | null>) {
  const frame = useFrame();
  const latest = useRef(frame);
  const line = useRef<HTMLDivElement>(null);
  const hand = useRef<LineHand>(undefined);
  const isAway = useRef(false);
  const isHeld = useRef(false);

  const limitsNow = (): LineLimits => {
    const { limits, collapsible, trigger } = latest.current;
    // Without its button nobody would find it again.
    const goes = collapsible && trigger.current !== null;
    return {
      least: limits.least,
      most: limits.most,
      ...(goes && { foldsAt: { before: 0 } }),
    };
  };
  const placeNow = () => ({ size: latest.current.width, folded: undefined });
  const write = (width: number) => {
    for (const each of latest.current.places)
      for (const part of [each, each.firstElementChild])
        if (part instanceof HTMLElement)
          part.style.setProperty("--sidebar-size", `${width}px`);
  };

  const handNow = () => {
    hand.current ??= lineHand({
      place: placeNow,
      limits: limitsNow,
      normal: () => latest.current.limits.normal,
      opened: () => latest.current.width,
      show: (size, { folded }) => {
        const away = folded !== undefined;
        if (isHeld.current && away !== isAway.current) {
          isAway.current = away;
          latest.current.setDrawn(away ? "away" : "wide");
        }
        // The one that goes is moved out as it is.
        if (!away) write(Math.max(size, limitsNow().least - mostGiven));
      },
      settle: ({ size, folded }) => {
        if (folded === undefined) latest.current.setWidth(size);
        else {
          write(latest.current.width);
          latest.current.setHidden(true);
        }
      },
    });
    return hand.current;
  };

  useLayoutEffect(() => {
    latest.current = frame;
    if (hand.current?.isMoving() !== true) write(frame.width);
    if (line.current !== null) sayPlace(line.current, limitsNow(), placeNow());
  });
  useLayoutEffect(() => {
    const own = place.current;
    const { places } = latest.current;
    if (own === null) return undefined;
    places.add(own);
    return () => {
      places.delete(own);
      hand.current?.stop();
    };
  }, [place]);
  const hold = (held: boolean) => {
    isHeld.current = held;
    isAway.current = false;
    latest.current.setDrawn(held ? "wide" : undefined);
  };
  return { line, hand: handNow, hold };
}

export interface SidebarProps extends ComponentProps<"nav"> {
  // Its name, which is also the title of the drawer.
  readonly label?: string;
}

export function Sidebar(props: SidebarProps) {
  const { narrow, collapsible, resizable } = useFrame();
  if (narrow) return <SidebarDrawer {...props} />;
  return collapsible || resizable ? (
    <SidebarBeside {...props} />
  ) : (
    <SidebarFixed {...props} />
  );
}

function SidebarFixed({ label, className, ...rest }: SidebarProps) {
  const text = useUiText(texts, { navigation: label });
  return (
    <nav
      className={classes("ui-sidebar ui-chrome", className)}
      aria-label={text.navigation}
      {...rest}
    />
  );
}

function SidebarDrawer({ label, className, ...rest }: SidebarProps) {
  const text = useUiText(texts, { navigation: label });
  const { open, setOpen, trigger } = useFrame();
  return (
    <Drawer side="left" open={open} onOpenChange={setOpen}>
      <DrawerContent className="ui-sidebar-drawer" finalFocus={trigger}>
        <DrawerHeader>
          <DrawerTitle className="ui-chrome">{text.navigation}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <nav
          className={classes("ui-sidebar ui-chrome", className)}
          aria-label={text.navigation}
          {...rest}
        />
      </DrawerContent>
    </Drawer>
  );
}

// One and the same sheet beside the page, hidden and over the page, so it goes from each to each from where it is.
function SidebarBeside({ label, className, ...rest }: SidebarProps) {
  const text = useUiText(texts, { navigation: label });
  const { stand, stoodAs, resizable, width } = useFrame();
  const place = useRef<HTMLDivElement>(null);
  const { line, hand, hold } = useWidth(place);
  const [firstWidth] = useState(
    () => ({ "--sidebar-size": `${width}px` }) as CSSProperties,
  );
  const id = useId();
  const [held, setHeld] = useState(false);
  return (
    <div
      ref={place}
      className="ui-sidebar-place"
      data-stand={stand}
      data-stood={stoodAs}
      data-drawn={held || undefined}
      style={firstWidth}
    >
      <div
        className="ui-sidebar-sheet ui-lined"
        style={firstWidth}
        inert={stand === "hidden" && !held}
      >
        <nav
          id={id}
          className={classes("ui-sidebar ui-chrome", className)}
          aria-label={text.navigation}
          {...rest}
        />
        {resizable && (
          <PanelLine
            ref={line}
            hand={hand}
            ruled={false}
            aria-label={text.width}
            aria-controls={id}
            onHeldChange={(next) => {
              setHeld(next);
              hold(next);
            }}
          />
        )}
      </div>
    </div>
  );
}

export type SidebarPageProps = ComponentProps<"main">;

// The page beside a sidebar that hides or is drawn, next to it in a row and as wide as the sidebar leaves it. However long
// it is, it goes along without being laid out in every frame.
export function SidebarPage({
  className,
  children,
  ref,
  ...rest
}: SidebarPageProps) {
  const { stand, places } = useFrame();
  const page = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const move = useRef<PageMove>(undefined);
  useLayoutEffect(() => {
    if (page.current === null || content.current === null) return undefined;
    const made = pageMove(page.current, content.current, places);
    move.current = made;
    return made.stop;
  }, [places]);
  const isBeside = stand === "beside";
  const wasBeside = useRef(isBeside);
  useLayoutEffect(() => {
    if (wasBeside.current === isBeside) return;
    wasBeside.current = isBeside;
    move.current?.turn();
  }, [isBeside]);
  return (
    <main
      ref={(element) => {
        page.current = element;
        if (typeof ref === "function") return ref(element);
        if (ref) ref.current = element;
        return undefined;
      }}
      className={classes("ui-sidebar-page", className)}
      {...rest}
    >
      <div ref={content} className="ui-sidebar-page__content">
        {children}
      </div>
    </main>
  );
}

// Above the search, for the name of the app. In the drawer the title of the drawer stands in its place.
export function SidebarHeader({ className, ...rest }: ComponentProps<"div">) {
  const { narrow } = useFrame();
  if (narrow) return null;
  return <div className={classes("ui-sidebar__header", className)} {...rest} />;
}

export interface SidebarSearchProps extends SearchFieldProps {
  readonly ref?: Ref<HTMLDivElement>;
  // Another control in the place of the search field.
  readonly children?: ReactNode;
  // A key such as "/" that leads into the field from anywhere on the page, and brings a hidden sidebar in for it.
  readonly focusKey?: string;
}

// A search field above the list, larger in the drawer.
export function SidebarSearch({
  ref,
  className,
  children,
  focusKey,
  ...rest
}: SidebarSearchProps) {
  const { narrow, hidden, call } = useFrame();
  const own = useRef<HTMLDivElement>(null);
  useKey(
    focusKey === undefined
      ? undefined
      : (event) => event.key === focusKey && !event.metaKey && !event.ctrlKey,
    () => {
      if (hidden) call();
      own.current?.querySelector("input")?.focus({ preventScroll: true });
    },
  );
  return (
    <div
      ref={(element) => {
        own.current = element;
        if (typeof ref === "function") return ref(element);
        if (ref) ref.current = element;
        return undefined;
      }}
      className={classes("ui-sidebar__search", className)}
    >
      {children ?? (
        <SearchField size={narrow ? "large" : "regular"} {...rest} />
      )}
    </div>
  );
}

export function SidebarFooter({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classes("ui-sidebar__footer", className)} {...rest} />;
}

const steps: Readonly<Record<string, (at: number, last: number) => number>> = {
  ArrowDown: (at, last) => Math.min(at + 1, last),
  ArrowUp: (at) => Math.max(at - 1, 0),
  Home: () => 0,
  End: (_, last) => last,
};

// Tab goes through the items as through any links; the arrow keys are the shorter way.
function moveFocus(event: KeyboardEvent<HTMLElement>) {
  const step = steps[event.key];
  if (step === undefined || event.defaultPrevented) return;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const items = [
    ...event.currentTarget.querySelectorAll<HTMLElement>(
      ".ui-sidebar__item:not(:disabled)",
    ),
  ];
  const at = items.findIndex((item) => item === event.target);
  if (at === -1) return;
  event.preventDefault();
  items[step(at, items.length - 1)]?.focus();
}

export type SidebarContentProps = ComponentProps<"div">;

// The groups, in a scroll area with fades at both ends.
export function SidebarContent({
  className,
  children,
  onKeyDown,
  ...rest
}: SidebarContentProps) {
  return (
    <ScrollArea
      className="ui-sidebar__scroll"
      viewportClassName="ui-sidebar__content"
    >
      <div
        className={classes("ui-sidebar__list", className)}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          moveFocus(event);
        }}
        {...rest}
      >
        <FollowingPlate />
        {children}
      </div>
    </ScrollArea>
  );
}

export interface SidebarGroupProps extends ComponentProps<"section"> {
  readonly heading?: ReactNode;
}

export function SidebarGroup({
  heading,
  className,
  children,
  ...rest
}: SidebarGroupProps) {
  const id = useId();
  return (
    <section
      className={classes("ui-sidebar__group", className)}
      aria-labelledby={heading === undefined ? undefined : id}
      {...rest}
    >
      {heading !== undefined && (
        <h2 id={id} className="ui-sidebar__heading">
          {heading}
        </h2>
      )}
      {children}
    </section>
  );
}

// What stands in the list when a search finds nothing.
export function SidebarNone({ className, ...rest }: ComponentProps<"p">) {
  return <p className={classes("ui-sidebar__none", className)} {...rest} />;
}

const fadeRoom = 56;

// By hand, because `scrollIntoView` would also scroll the frame of a drawer that is still on its way in.
function reveal(item: HTMLElement, arrives: boolean) {
  const view = item.closest(".ui-scroll-area__viewport");
  if (view === null) return;
  const box = item.getBoundingClientRect();
  const frame = view.getBoundingClientRect();
  const above = box.top - frame.top - fadeRoom;
  const below = box.bottom - frame.bottom + fadeRoom;
  const way = above < 0 ? above : Math.max(below, 0);
  if (way === 0) return;
  if (arrives)
    view.scrollTop += (box.top + box.bottom - frame.top - frame.bottom) / 2;
  else view.scrollBy({ top: way, behavior: still() ? "auto" : "smooth" });
}

export interface SidebarItemProps extends PartProps<"a"> {
  readonly current?: boolean;
  readonly icon?: LucideIcon;
  // A short text or a count at the end of the row, there whole or not at all: the name comes first. A badge or a spinner
  // says a state and stays; there the name gives way.
  readonly trailing?: ReactNode;
}

// A link with `href`, a button without; `render` draws it as the link of a router.
export function SidebarItem({
  current = false,
  icon,
  trailing,
  href,
  render,
  children,
  onClick,
  ...rest
}: SidebarItemProps) {
  const { narrow, setOpen } = useFrame();
  const label = useRef<HTMLSpanElement>(null);
  const arrived = useRef(false);
  useLayoutEffect(() => {
    const item = label.current?.closest<HTMLElement>(".ui-sidebar__item");
    if (current && item) reveal(item, !arrived.current);
    arrived.current = true;
  }, [current]);
  return usePart("a", `ui-sidebar__item ui-plate-row ${pressClass}`, {
    href,
    "aria-current": current ? "page" : undefined,
    ...rest,
    render:
      render ?? (href === undefined ? <button type="button" /> : undefined),
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      const elsewhere = event.metaKey || event.ctrlKey || event.shiftKey;
      if (narrow && !elsewhere) setOpen(false);
    },
    children: (
      <>
        {icon !== undefined && <Icon icon={icon} />}
        <span className="ui-sidebar__words">
          <span
            ref={label}
            className="ui-sidebar__label ui-bold-room"
            data-text={plainText(children)}
          >
            {children}
          </span>
          {trailing !== undefined && (
            <span className="ui-sidebar__trailing ui-tabular">{trailing}</span>
          )}
        </span>
      </>
    ),
  } as PartProps<"a">);
}
