"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type Ref,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { isComposing } from "./is-composing";
import { classes } from "./part";
import "./inline-field.css";

export interface InlineFieldProps {
  readonly id?: string;
  readonly label?: string;
  readonly initial: string;
  readonly placeholder?: string;
  readonly maxLength?: number;
  readonly focusOnMount?: boolean;
  readonly selectAll?: boolean;
  readonly singleLine?: boolean;
  readonly saveOnBlur?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly ref?: Ref<HTMLTextAreaElement>;
  readonly onValueChange?: (value: string) => void;
  readonly onSave?: (value: string) => void;
  readonly onCancel?: () => void;
}

interface Band {
  readonly line: number;
  left: number;
  right: number;
}

const selectionOutset = 2;

// One band for each line the selection touches, as high as the line, as a native selection has it.
function bandsOf(
  rects: Iterable<DOMRect>,
  top: number,
  lineHeight: number,
): Band[] {
  const bands: Band[] = [];
  for (const rect of rects) {
    if (rect.width === 0) continue;
    const line = Math.round(
      (rect.top + rect.height / 2 - top) / lineHeight - 0.5,
    );
    const band = bands.find((each) => each.line === line);
    if (band === undefined)
      bands.push({ line, left: rect.left, right: rect.right });
    else {
      band.left = Math.min(band.left, rect.left);
      band.right = Math.max(band.right, rect.right);
    }
  }
  return bands.sort((one, other) => one.line - other.line);
}

// A corner is round where no neighbouring band continues the edge.
function cornersOf(band: Band, above?: Band, below?: Band): string {
  const open = [
    above === undefined || above.left > band.left + 0.5,
    above === undefined || above.right < band.right - 0.5,
    below === undefined || below.right < band.right - 0.5,
    below === undefined || below.left > band.left + 0.5,
  ];
  return open
    .map((round) => (round ? "var(--inline-field-selection-radius)" : "0"))
    .join(" ");
}

function selectionMarks(
  text: HTMLElement,
  layer: HTMLElement,
  start: number,
  end: number,
): HTMLElement[] {
  const node = text.firstChild;
  if (node === null) return [];
  const length = node.textContent?.length ?? 0;
  const range = text.ownerDocument.createRange();
  range.setStart(node, Math.min(start, length));
  range.setEnd(node, Math.min(end, length));
  const rects = [...range.getClientRects()];
  const first = rects[0];
  if (first === undefined) return [];
  const frame = layer.getBoundingClientRect();
  // The field may stand in something that is scaled while it opens.
  const scale = frame.width / layer.offsetWidth || 1;
  const view = text.ownerDocument.defaultView ?? window;
  const lineHeight =
    Number.parseFloat(view.getComputedStyle(text).lineHeight) ||
    first.height / scale;
  const top = text.getBoundingClientRect().top;
  const bands = bandsOf(rects, top, lineHeight * scale);
  const snap = (value: number) =>
    Math.round(value * view.devicePixelRatio) / view.devicePixelRatio;
  return bands.map((band, index) => {
    const left = snap((band.left - frame.left) / scale - selectionOutset);
    const right = snap((band.right - frame.left) / scale + selectionOutset);
    const mark = text.ownerDocument.createElement("span");
    mark.className = "ui-inline-field__selection";
    Object.assign(mark.style, {
      left: `${left}px`,
      top: `${snap((top - frame.top) / scale + band.line * lineHeight)}px`,
      width: `${right - left}px`,
      height: `${lineHeight}px`,
      borderRadius: cornersOf(band, bands[index - 1], bands[index + 1]),
    });
    return mark;
  });
}

// The field paints its own selection behind the text, because a native selection cannot have rounded corners.
// The mirror holds the same text with the same wrapping, so it sets the field's height and says where the lines are.
export function InlineField({
  id,
  label,
  initial,
  placeholder,
  maxLength,
  focusOnMount = true,
  selectAll = false,
  singleLine = false,
  saveOnBlur = true,
  className,
  style,
  ref,
  onValueChange,
  onSave,
  onCancel,
}: InlineFieldProps) {
  const field = useRef<HTMLTextAreaElement>(null);
  const mirror = useRef<HTMLSpanElement>(null);
  const marks = useRef<HTMLSpanElement>(null);
  const painted = useRef<string>(undefined);
  const settled = useRef(false);
  const [value, setValue] = useState(initial);

  // Written straight into the page, so the selection is there in the frame in which it changes.
  const paint = useCallback(() => {
    const element = field.current;
    const text = mirror.current;
    const layer = marks.current;
    if (element === null || text === null || layer === null) return;
    text.scrollLeft = element.scrollLeft;
    const { selectionStart: start, selectionEnd: end } = element;
    const shown = start !== end && element.matches(":focus");
    const key = shown
      ? `${start} ${end} ${text.scrollLeft} ${text.clientWidth} ${element.value}`
      : "";
    if (key === painted.current) return;
    painted.current = key;
    layer.replaceChildren(
      ...(shown ? selectionMarks(text, layer, start, end) : []),
    );
  }, []);
  const repaint = useCallback(() => {
    painted.current = undefined;
    paint();
  }, [paint]);

  useLayoutEffect(() => {
    const element = field.current;
    if (element === null || !focusOnMount) return;
    element.focus();
    if (selectAll) element.select();
    else element.setSelectionRange(element.value.length, element.value.length);
    repaint();
  }, [focusOnMount, selectAll, repaint]);

  useLayoutEffect(repaint, [repaint, value, singleLine]);

  useEffect(() => {
    const element = field.current;
    const text = mirror.current;
    if (element === null || text === null) return undefined;
    const page = element.ownerDocument;
    const view = page.defaultView ?? window;
    let frame = 0;
    let held = false;
    // A pointer move changes the selection in the frame it arrives in, and its event only after that frame.
    const watch = () => {
      paint();
      frame = held ? view.requestAnimationFrame(watch) : 0;
    };
    const soon = () => {
      view.cancelAnimationFrame(frame);
      frame = view.requestAnimationFrame(watch);
    };
    const press = () => {
      held = true;
      soon();
    };
    const release = () => {
      held = false;
      soon();
    };
    const resize = new ResizeObserver(repaint);
    resize.observe(text);
    page.addEventListener("selectionchange", paint);
    page.addEventListener("pointerup", release, true);
    page.addEventListener("pointercancel", release, true);
    element.addEventListener("selectionchange", paint);
    element.addEventListener("select", paint);
    element.addEventListener("pointerdown", press);
    element.addEventListener("keydown", soon);
    element.addEventListener("focus", paint);
    element.addEventListener("blur", paint);
    return () => {
      view.cancelAnimationFrame(frame);
      resize.disconnect();
      page.removeEventListener("selectionchange", paint);
      page.removeEventListener("pointerup", release, true);
      page.removeEventListener("pointercancel", release, true);
      element.removeEventListener("selectionchange", paint);
      element.removeEventListener("select", paint);
      element.removeEventListener("pointerdown", press);
      element.removeEventListener("keydown", soon);
      element.removeEventListener("focus", paint);
      element.removeEventListener("blur", paint);
    };
  }, [paint, repaint]);

  const settle = (save: boolean) => {
    if (settled.current) return;
    settled.current = true;
    if (save) onSave?.(field.current?.value ?? value);
    else onCancel?.();
  };

  const handleKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (isComposing(event)) return;
    if (event.key === "Enter") {
      event.preventDefault();
      if (saveOnBlur) settle(true);
      else onSave?.(event.currentTarget.value);
    } else if (event.key === "Escape" && onCancel !== undefined) {
      event.preventDefault();
      settle(false);
    }
  };

  return (
    <span
      className={classes(
        "ui-inline-field",
        singleLine && "ui-inline-field--single",
        className,
      )}
      style={style}
    >
      <span ref={marks} className="ui-inline-field__marks" aria-hidden />
      <span
        ref={mirror}
        className="ui-inline-field__mirror ui-typed ui-chrome"
        aria-hidden
      >
        {`${value || (placeholder ?? "")}\u200b`}
      </span>
      <textarea
        ref={(element) => {
          field.current = element;
          if (typeof ref === "function") ref(element);
          else if (ref) ref.current = element;
        }}
        id={id}
        rows={1}
        autoComplete="off"
        className="ui-inline-field__input"
        aria-label={label}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(event) => {
          const next = event.target.value.replace(/\r?\n/g, " ");
          setValue(next);
          onValueChange?.(next);
        }}
        onScroll={paint}
        onKeyDown={handleKey}
        onBlur={() => {
          if (saveOnBlur) settle(true);
        }}
      />
    </span>
  );
}
