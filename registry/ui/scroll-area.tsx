"use client";

import {
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type Ref,
  useCallback,
  useLayoutEffect,
  useRef,
} from "react";
import { classes } from "./part";
import "./scroll-area.css";

const minThumb = 32;
const trackInset = 6;
const idleHideMs = 800;

// A bounce at either end reports places outside the content; the bar stays in its track.
const shareOf = (scrolled: number, overflow: number) =>
  Math.min(1, Math.max(0, scrolled / overflow));

const toDevicePixel = (length: number) =>
  Math.round(length * devicePixelRatio) / devicePixelRatio;

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  readonly viewportRef?: Ref<HTMLDivElement>;
  readonly viewportClassName?: string;
  readonly viewportProps?: HTMLAttributes<HTMLDivElement>;
  // Lies above the content and outside what scrolls vertically, so a bounce at either end leaves it in place.
  readonly header?: ReactNode;
  readonly horizontal?: boolean;
  readonly steady?: boolean;
  readonly children: ReactNode;
}

type Axis = "x" | "y";

export function ScrollArea({
  viewportRef,
  viewportClassName,
  viewportProps,
  header,
  horizontal = false,
  steady = false,
  className,
  children,
  ...rest
}: ScrollAreaProps) {
  const hasHeader = header !== undefined && header !== false;
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const lane = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const thumbX = useRef<HTMLDivElement>(null);
  const setViewport = useCallback(
    (element: HTMLDivElement | null) => {
      viewport.current = element;
      if (typeof viewportRef === "function") viewportRef(element);
      else if (viewportRef !== undefined && viewportRef !== null)
        viewportRef.current = element;
    },
    [viewportRef],
  );

  // Measured before the first paint and on every resize or mutation in the same frame, so a list shown again
  // after a tab switch already carries its fades; only scrolling fades them.
  useLayoutEffect(() => {
    const area = root.current;
    const view = viewport.current;
    const bar = thumb.current;
    if (area === null || view === null || bar === null) return undefined;
    let frame = 0;
    let idle = 0;

    const measure = () => {
      frame = 0;
      measureX();
      const { scrollTop, scrollHeight, clientHeight } = view;
      const overflow = scrollHeight - clientHeight;
      const scrollable = overflow > 1;
      area.toggleAttribute("data-scrollable", scrollable);
      area.toggleAttribute("data-more-above", scrollable && scrollTop > 1);
      area.toggleAttribute(
        "data-more-below",
        scrollable && scrollTop < overflow - 1,
      );
      if (!scrollable) return;
      const track =
        bar.parentElement?.clientHeight ?? clientHeight - trackInset * 2;
      const size = toDevicePixel(
        Math.max(minThumb, (track * clientHeight) / scrollHeight),
      );
      const offset = toDevicePixel(
        (track - size) * shareOf(scrollTop, overflow),
      );
      bar.style.height = `${size}px`;
      bar.style.transform = `translateY(${offset}px)`;
    };
    const measureX = () => {
      const barX = thumbX.current;
      const across = lane.current;
      if (barX === null || across === null) return;
      const { scrollLeft, scrollWidth, clientWidth } = across;
      const overflow = scrollWidth - clientWidth;
      const scrollable = overflow > 1;
      area.toggleAttribute("data-scrollable-x", scrollable);
      area.toggleAttribute("data-more-left", scrollable && scrollLeft > 1);
      area.toggleAttribute(
        "data-more-right",
        scrollable && scrollLeft < overflow - 1,
      );
      if (!scrollable) return;
      const track =
        barX.parentElement?.clientWidth ?? clientWidth - trackInset * 2;
      const size = toDevicePixel(
        Math.max(minThumb, (track * clientWidth) / scrollWidth),
      );
      const offset = toDevicePixel(
        (track - size) * shareOf(scrollLeft, overflow),
      );
      barX.style.width = `${size}px`;
      barX.style.transform = `translateX(${offset}px)`;
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(measure);
    };
    const onScroll = () => {
      schedule();
      // Only the first event says so: writing it again would have the styles worked out anew in every frame.
      area.toggleAttribute("data-scrolling", true);
      window.clearTimeout(idle);
      idle = window.setTimeout(
        () => area.removeAttribute("data-scrolling"),
        idleHideMs,
      );
    };

    const resize = new ResizeObserver(measure);
    const across = lane.current;
    resize.observe(view);
    if (across !== null) resize.observe(across);
    const mutation = new MutationObserver((records) => {
      for (const { target, addedNodes } of records)
        if (target === view)
          for (const node of addedNodes)
            if (node instanceof Element) resize.observe(node);
      measure();
    });
    mutation.observe(view, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    for (const child of view.children) resize.observe(child);
    view.addEventListener("scroll", onScroll, { passive: true });
    across?.addEventListener("scroll", onScroll, { passive: true });
    measure();
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
      resize.disconnect();
      mutation.disconnect();
      view.removeEventListener("scroll", onScroll);
      across?.removeEventListener("scroll", onScroll);
    };
  }, []);

  const drag = (axis: Axis) => (event: ReactPointerEvent<HTMLDivElement>) => {
    const view = (axis === "y" ? viewport : lane).current;
    const bar = (axis === "y" ? thumb : thumbX).current;
    if (view === null || bar === null || event.button !== 0) return;
    event.preventDefault();
    const vertical = axis === "y";
    const start = vertical ? event.clientY : event.clientX;
    const startScroll = vertical ? view.scrollTop : view.scrollLeft;
    const rail = bar.parentElement;
    const track = vertical
      ? (rail?.clientHeight ?? view.clientHeight - trackInset * 2) -
        bar.offsetHeight
      : (rail?.clientWidth ?? view.clientWidth - trackInset * 2) -
        bar.offsetWidth;
    const overflow = vertical
      ? view.scrollHeight - view.clientHeight
      : view.scrollWidth - view.clientWidth;
    const ratio = track <= 0 ? 0 : overflow / track;
    const area = root.current;
    area?.setAttribute("data-dragging", "");
    const move = (moved: PointerEvent) => {
      const delta =
        ((vertical ? moved.clientY : moved.clientX) - start) * ratio;
      if (vertical) view.scrollTop = startScroll + delta;
      else view.scrollLeft = startScroll + delta;
    };
    const stop = () => {
      area?.removeAttribute("data-dragging");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  };

  const content = (
    <>
      {hasHeader && <div className="ui-scroll-area__header">{header}</div>}
      <div
        ref={setViewport}
        {...viewportProps}
        className={classes("ui-scroll-area__viewport", viewportClassName)}
      >
        {children}
      </div>
    </>
  );

  return (
    <div
      ref={root}
      className={classes(
        "ui-scroll-area",
        (hasHeader || horizontal) && "ui-scroll-area--grid",
        steady && "ui-scroll-area--steady",
        className,
      )}
      {...rest}
    >
      {horizontal ? (
        <div ref={lane} className="ui-scroll-area__lane">
          {content}
        </div>
      ) : (
        content
      )}
      <div
        className="ui-scroll-area__fade ui-scroll-area__fade--top"
        aria-hidden
      />
      <div
        className="ui-scroll-area__fade ui-scroll-area__fade--bottom"
        aria-hidden
      />
      <div className="ui-scroll-area__track" aria-hidden>
        <div
          ref={thumb}
          className="ui-scroll-area__thumb"
          onPointerDown={drag("y")}
        />
      </div>
      {horizontal && (
        <>
          <div
            className="ui-scroll-area__fade ui-scroll-area__fade--left"
            aria-hidden
          />
          <div
            className="ui-scroll-area__fade ui-scroll-area__fade--right"
            aria-hidden
          />
          <div
            className="ui-scroll-area__track ui-scroll-area__track--x"
            aria-hidden
          >
            <div
              ref={thumbX}
              className="ui-scroll-area__thumb"
              onPointerDown={drag("x")}
            />
          </div>
        </>
      )}
    </div>
  );
}
