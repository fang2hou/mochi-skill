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
import { fadeShown, hiddenEnds } from "./scroll-fade";
import { type Step, together, watchSize } from "./together";
import "./scroll-area.css";

const minThumb = 32;
const trackInset = 6;
const idleHideMs = 800;

const toDevicePixel = (length: number) =>
  Math.round(length * devicePixelRatio) / devicePixelRatio;

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  readonly viewportRef?: Ref<HTMLDivElement>;
  readonly viewportClassName?: string;
  readonly viewportProps?: HTMLAttributes<HTMLDivElement>;
  // Lies above the content and outside what scrolls vertically, so a bounce at either end leaves it in place.
  readonly header?: ReactNode;
  readonly horizontal?: boolean;
  readonly children: ReactNode;
}

type Axis = "x" | "y";

export function ScrollArea({
  viewportRef,
  viewportClassName,
  viewportProps,
  header,
  horizontal = false,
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
  const fadeTop = useRef<HTMLDivElement>(null);
  const fadeBottom = useRef<HTMLDivElement>(null);
  const fadeLeft = useRef<HTMLDivElement>(null);
  const fadeRight = useRef<HTMLDivElement>(null);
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
  // after a tab switch already carries its fades. How much of a fade shows depends on the content behind it alone.
  useLayoutEffect(() => {
    const area = root.current;
    const view = viewport.current;
    const bar = thumb.current;
    if (area === null || view === null || bar === null) return undefined;
    let frame = 0;
    let idle = 0;
    let laying = 0;
    let shown = false;
    const written = new Map<HTMLElement, string>();

    // What was hidden stands there as it is; only what changes after its first frame moves.
    const appear = (visible: boolean) => {
      if (visible === shown) return;
      shown = visible;
      cancelAnimationFrame(laying);
      area.removeAttribute("data-laid");
      if (!visible) return;
      laying = requestAnimationFrame(() => {
        laying = requestAnimationFrame(() =>
          area.toggleAttribute("data-laid", true),
        );
      });
    };
    const showFade = (
      fade: HTMLElement | null,
      hidden: number,
      size: number,
    ) => {
      if (fade === null || size === 0) return;
      const opacity = `${fadeShown(hidden, size)}`;
      if (written.get(fade) === opacity) return;
      written.set(fade, opacity);
      fade.style.opacity = opacity;
    };
    const placeThumb = (
      part: HTMLElement,
      axis: Axis,
      track: number,
      inView: number,
      whole: number,
      before: number,
    ) => {
      const size = toDevicePixel(Math.max(minThumb, (track * inView) / whole));
      const offset = toDevicePixel(
        ((track - size) * before) / (whole - inView),
      );
      const place = `${size} ${offset}`;
      if (written.get(part) === place) return;
      written.set(part, place);
      part.style[axis === "y" ? "height" : "width"] = `${size}px`;
      part.style.transform = `translate${axis.toUpperCase()}(${offset}px)`;
    };

    // Everything is read before anything is written, so scrolling never has the page laid out twice in a frame.
    const read: Step = () => {
      const { scrollTop, scrollHeight, clientHeight } = view;
      const [above, below] = hiddenEnds(scrollTop, scrollHeight - clientHeight);
      const topSize = fadeTop.current?.offsetHeight ?? 0;
      const bottomSize = fadeBottom.current?.offsetHeight ?? 0;
      const across = lane.current;
      const barX = thumbX.current;
      const { scrollLeft, scrollWidth, clientWidth } = across ?? view;
      const overflowX = across === null ? 0 : scrollWidth - clientWidth;
      const [left, right] = hiddenEnds(
        scrollLeft,
        overflowX,
        overflowX > 1 && getComputedStyle(across ?? view).direction === "rtl",
      );
      const leftSize = fadeLeft.current?.offsetWidth ?? 0;
      const rightSize = fadeRight.current?.offsetWidth ?? 0;
      const scrollable = above + below > 1;
      const scrollableX = left + right > 1;
      const tracks = () => ({
        y: bar.parentElement?.clientHeight ?? clientHeight - trackInset * 2,
        x: barX?.parentElement?.clientWidth ?? clientWidth - trackInset * 2,
      });
      const known = tracks();
      const wasSaid =
        area.hasAttribute("data-scrollable") === scrollable &&
        area.hasAttribute("data-scrollable-x") === scrollableX;

      const show = (track: typeof known): undefined => {
        area.toggleAttribute("data-more-above", scrollable && above > 1);
        area.toggleAttribute("data-more-below", scrollable && below > 1);
        area.toggleAttribute("data-more-left", scrollableX && left > 1);
        area.toggleAttribute("data-more-right", scrollableX && right > 1);
        showFade(fadeTop.current, above, topSize);
        showFade(fadeBottom.current, below, bottomSize);
        showFade(fadeLeft.current, left, leftSize);
        showFade(fadeRight.current, right, rightSize);
        if (scrollable)
          placeThumb(bar, "y", track.y, clientHeight, scrollHeight, above);
        if (scrollableX && barX !== null)
          placeThumb(barX, "x", track.x, clientWidth, scrollWidth, left);
      };
      return () => {
        appear(clientHeight > 0);
        if (wasSaid) return show(known);
        area.toggleAttribute("data-scrollable", scrollable);
        area.toggleAttribute("data-scrollable-x", scrollableX);
        // A track has a length only once the area is said to scroll, which seldom changes.
        return () => {
          const track = tracks();
          return () => show(track);
        };
      };
    };
    const measure = () => {
      frame = 0;
      together([read]);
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

    const resize = watchSize(read);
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
      cancelAnimationFrame(laying);
      area.removeAttribute("data-laid");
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
        data-plain={viewportClassName === undefined ? "" : undefined}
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
        ref={fadeTop}
        className="ui-scroll-area__fade ui-scroll-area__fade--top"
        aria-hidden
      />
      <div
        ref={fadeBottom}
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
            ref={fadeLeft}
            className="ui-scroll-area__fade ui-scroll-area__fade--left"
            aria-hidden
          />
          <div
            ref={fadeRight}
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
