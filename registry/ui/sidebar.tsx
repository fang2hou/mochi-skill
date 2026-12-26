"use client";

import { type LucideIcon, Menu } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type Ref,
  type RefObject,
  use,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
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
import { plainText } from "./option-list";
import { classes, type PartProps, usePart } from "./part";
import { pressClass } from "./press";
import { ScrollArea } from "./scroll-area";
import { SearchField, type SearchFieldProps } from "./search-field";
import { type UiTexts, useUiText } from "./ui-text";
import "./sidebar.css";

const texts: UiTexts<"navigation" | "open"> = {
  ja: { navigation: "ナビゲーション", open: "ナビゲーションを開く" },
  zh: { navigation: "导航", open: "打开导航" },
  "zh-Hant": { navigation: "導覽", open: "開啟導覽選單" },
  ko: { navigation: "탐색", open: "탐색 메뉴 열기" },
  en: { navigation: "Navigation", open: "Open navigation" },
};

export interface SidebarState {
  // The window is too narrow for a sidebar beside the page: it is a drawer now.
  readonly narrow: boolean;
  readonly open: boolean;
  readonly setOpen: (open: boolean) => void;
}

interface SidebarFrame extends SidebarState {
  readonly trigger: RefObject<HTMLButtonElement | null>;
}

const SidebarContext = createContext<SidebarFrame>({
  narrow: false,
  open: false,
  setOpen: () => undefined,
  trigger: { current: null },
});

export function useSidebar(): SidebarState {
  return use(SidebarContext);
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

export interface SidebarProviderProps {
  // In windows narrower than this, in pixels, the sidebar is a drawer; 0 keeps it beside the page at every width.
  readonly breakpoint?: number;
  readonly children: ReactNode;
}

// Around the page, so that the button that opens the drawer can stand in its header.
export function SidebarProvider({
  breakpoint = 900,
  children,
}: SidebarProviderProps) {
  const narrow = useNarrow(breakpoint);
  const [wanted, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  if (wanted && !narrow) setOpen(false);
  const open = wanted && narrow;
  const frame = useMemo(
    () => ({ narrow, open, setOpen, trigger }),
    [narrow, open],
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

// The button that opens the drawer. It is not there while the sidebar stands beside the page.
export function SidebarTrigger({
  label,
  tone = "plain",
  children,
  onClick,
  ...rest
}: SidebarTriggerProps) {
  const text = useUiText(texts, { open: label });
  const { narrow, open, setOpen, trigger } = use(SidebarContext);
  if (!narrow) return null;
  return (
    <IconButton
      ref={trigger}
      label={text.open}
      tone={tone}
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
}

export interface SidebarProps extends ComponentProps<"nav"> {
  // Its name, which is also the title of the drawer.
  readonly label?: string;
}

export function Sidebar({ label, className, ...rest }: SidebarProps) {
  const text = useUiText(texts, { navigation: label });
  const { narrow, open, setOpen, trigger } = use(SidebarContext);
  const navigation = (
    <nav
      className={classes("ui-sidebar ui-chrome", className)}
      aria-label={text.navigation}
      {...rest}
    />
  );
  if (!narrow) return navigation;
  return (
    <Drawer side="left" open={open} onOpenChange={setOpen}>
      <DrawerContent className="ui-sidebar-drawer" finalFocus={trigger}>
        <DrawerHeader>
          <DrawerTitle className="ui-chrome">{text.navigation}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        {navigation}
      </DrawerContent>
    </Drawer>
  );
}

// Above the search, for the name of the app. In the drawer the title of the drawer stands in its place.
export function SidebarHeader({ className, ...rest }: ComponentProps<"div">) {
  const { narrow } = use(SidebarContext);
  if (narrow) return null;
  return <div className={classes("ui-sidebar__header", className)} {...rest} />;
}

export interface SidebarSearchProps extends SearchFieldProps {
  readonly ref?: Ref<HTMLDivElement>;
  // Another control in the place of the search field.
  readonly children?: ReactNode;
}

// A search field above the list, larger in the drawer.
export function SidebarSearch({
  ref,
  className,
  children,
  ...rest
}: SidebarSearchProps) {
  const { narrow } = use(SidebarContext);
  return (
    <div ref={ref} className={classes("ui-sidebar__search", className)}>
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
  // A short text or a count at the end of the row.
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
  const { narrow, setOpen } = use(SidebarContext);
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
      </>
    ),
  } as PartProps<"a">);
}
