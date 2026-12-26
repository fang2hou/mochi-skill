import "./caret.css";

export interface CaretPosition {
  readonly left: number;
  readonly top: number;
  readonly height: number;
}

export interface Caret {
  readonly place: (position: CaretPosition | undefined) => void;
  readonly destroy: () => void;
}

export function createCaret(host: HTMLElement): Caret {
  const caret = document.createElement("span");
  caret.className = "ui-caret";
  caret.hidden = true;
  caret.setAttribute("aria-hidden", "true");
  host.append(caret);
  let placed = "";
  return {
    place: (position) => {
      if (position === undefined) {
        caret.hidden = true;
        placed = "";
        return;
      }
      const key = `${position.left} ${position.top} ${position.height}`;
      if (key === placed) return;
      placed = key;
      caret.style.translate = `${position.left}px ${position.top}px`;
      caret.style.height = `${position.height}px`;
      caret.hidden = false;
      for (const animation of caret.getAnimations()) animation.currentTime = 0;
    },
    destroy: () => caret.remove(),
  };
}

export function caretAt(
  rect: {
    readonly left: number;
    readonly top: number;
    readonly height: number;
  },
  host: HTMLElement,
) {
  const origin = host.getBoundingClientRect();
  return {
    left: Math.round(rect.left - origin.left - 1),
    top: Math.round(rect.top - origin.top),
    height: Math.round(rect.height),
  };
}

const mirroredProperties = [
  "font-family",
  "font-size",
  "font-style",
  "font-weight",
  "font-variant",
  "font-stretch",
  "font-feature-settings",
  "line-height",
  "letter-spacing",
  "word-spacing",
  "text-indent",
  "text-transform",
  "tab-size",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  "word-break",
  "line-break",
  "text-autospace",
  "overflow-wrap",
  "text-wrap-style",
] as const;

export function attachTextareaCaret(field: HTMLTextAreaElement): () => void {
  const host = field.parentElement;
  if (host === null) return () => undefined;
  const caret = createCaret(host);
  const mirror = document.createElement("div");
  mirror.setAttribute("aria-hidden", "true");
  Object.assign(mirror.style, {
    position: "absolute",
    boxSizing: "border-box",
    top: "0",
    left: "-9999px",
    visibility: "hidden",
    whiteSpace: "pre-wrap",
    overflow: "hidden",
  });
  // Where lines break depends on it.
  mirror.lang = field.closest<HTMLElement>("[lang]")?.lang ?? "";
  document.body.append(mirror);

  const measure = (): CaretPosition | undefined => {
    if (
      document.activeElement !== field ||
      field.selectionStart !== field.selectionEnd
    )
      return undefined;
    const style = getComputedStyle(field);
    for (const property of mirroredProperties)
      mirror.style.setProperty(property, style.getPropertyValue(property));
    mirror.style.width = `${field.clientWidth}px`;
    mirror.textContent = field.value.slice(0, field.selectionStart);
    const marker = document.createElement("span");
    marker.textContent = field.value.slice(field.selectionStart) || ".";
    mirror.append(marker);
    const line = marker.getClientRects()[0] ?? marker.getBoundingClientRect();
    const origin = mirror.getBoundingClientRect();
    const top = line.top - origin.top - field.scrollTop;
    const left = line.left - origin.left - field.scrollLeft;
    if (top < 0 || top + line.height > field.clientHeight) return undefined;
    const fieldRect = field.getBoundingClientRect();
    return caretAt(
      {
        left: fieldRect.left + field.clientLeft + left,
        top: fieldRect.top + field.clientTop + top,
        height: line.height,
      },
      host,
    );
  };

  let frame = 0;
  let held = false;
  let seen = "";
  // A pointer move changes the selection in the frame it arrives in, and its event only after that frame.
  const follow = () => {
    const now = `${field.selectionStart} ${field.selectionEnd} ${field.scrollTop} ${field.scrollLeft}`;
    if (now !== seen) caret.place(measure());
    seen = now;
    frame = held ? requestAnimationFrame(follow) : 0;
  };
  const update = () => {
    seen = "";
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(follow);
  };
  const press = () => {
    held = true;
    update();
  };
  const release = () => {
    held = false;
    update();
  };
  const events = [
    "focus",
    "blur",
    "input",
    "scroll",
    "keydown",
    "keyup",
    "selectionchange",
  ] as const;
  for (const event of events) field.addEventListener(event, update);
  field.addEventListener("pointerdown", press);
  document.addEventListener("pointerup", release, true);
  document.addEventListener("pointercancel", release, true);
  document.addEventListener("selectionchange", update);
  const resize = new ResizeObserver(update);
  resize.observe(field);
  update();
  return () => {
    cancelAnimationFrame(frame);
    for (const event of events) field.removeEventListener(event, update);
    field.removeEventListener("pointerdown", press);
    document.removeEventListener("pointerup", release, true);
    document.removeEventListener("pointercancel", release, true);
    document.removeEventListener("selectionchange", update);
    resize.disconnect();
    mirror.remove();
    caret.destroy();
  };
}
