import { type LineHand, lineHand, type LineOwner } from "./line-hand";
import { type PanelsOrientation, sayPlace } from "./panel-line";
import {
  boundsOf,
  type Folded,
  limitsBetween,
  type LineLimits,
  type LinePlace,
  type PanelSize,
  type PanelWish,
  sizesIn,
  wishesAfter,
} from "./panel-sizes";
import { recall, remember } from "./remembered";
import { type Step, together, watchSize } from "./together";

export interface PanelOptions {
  // In pixels, or as a share of the group such as "30%". Without one the panel takes what the others leave.
  readonly defaultSize?: PanelSize;
  readonly minSize?: PanelSize;
  readonly maxSize?: PanelSize;
  // Drawn well below its least size it goes to nothing.
  readonly collapsible?: boolean;
  // The size from outside; 0 is a panel that has gone.
  readonly size?: PanelSize;
  // In pixels, with every step while the line is drawn; 0 when the panel has gone.
  readonly onSizeChange?: (size: number) => void;
  // The same once, when the hand has let go or a key was pressed.
  readonly onSizeCommitted?: (size: number) => void;
}

interface Panel {
  readonly box: HTMLElement;
  readonly options: () => PanelOptions;
  wish: PanelWish;
  told: number;
  // How large the content stays while the panel is smaller.
  held: number;
  opening: boolean;
}

interface Line {
  readonly element: HTMLElement;
  readonly hand: LineHand;
}

type Pair = readonly [before: Panel, after: Panel];

const inOrder = (a: Node, b: Node) =>
  a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;

const isGone = (size: PanelSize | undefined) =>
  size !== undefined && Number.parseFloat(String(size)) === 0;

function wishOf(options: PanelOptions, before?: PanelWish): PanelWish {
  const { defaultSize, minSize = 0, maxSize, collapsible, size } = options;
  const folded = size === undefined ? (before?.folded ?? false) : isGone(size);
  const wanted = size === undefined || folded ? before?.size : size;
  return {
    size: before === undefined && wanted === undefined ? defaultSize : wanted,
    weight: before?.weight ?? 1,
    min: minSize,
    max: maxSize,
    folded: folded && (collapsible === true || size !== undefined),
  };
}

interface KeptPanel {
  readonly size?: PanelSize;
  readonly weight: number;
  readonly folded: boolean;
}

const isSize = (size: unknown) =>
  size === undefined ||
  (typeof size === "number" && Number.isFinite(size)) ||
  (typeof size === "string" && /^[\d.]+%$/.test(size));

function keptUnder(key: string, count: number): readonly KeptPanel[] {
  try {
    const kept: unknown = JSON.parse(recall(key) ?? "[]");
    const isWhole =
      Array.isArray(kept) &&
      kept.length === count &&
      kept.every(
        (each: Partial<KeptPanel> | null) =>
          typeof each?.weight === "number" &&
          typeof each.folded === "boolean" &&
          isSize(each.size),
      );
    return isWhole ? (kept as readonly KeptPanel[]) : [];
  } catch {
    return [];
  }
}

// The panels of a group and the lines between them. It writes the sizes itself, so nothing renders while a line moves.
export class PanelGroup {
  readonly #across: boolean;
  readonly #key: string | undefined;
  readonly #panels = new Map<HTMLElement, Panel>();
  readonly #lines = new Map<HTMLElement, Line>();
  #root: HTMLElement | undefined;
  #due = false;
  #held = false;

  constructor(orientation: PanelsOrientation, key: string | undefined) {
    this.#across = orientation === "horizontal";
    this.#key = key;
  }

  // While a line is held the hand decides. What the page says of the sizes counts again once it has let go.
  setHeld(line: HTMLElement, held: boolean) {
    this.#held = held;
    if (!held)
      window.setTimeout(() => {
        for (const { box, options } of this.#pairAt(line) ?? [])
          if (options().size !== undefined) this.changePanel(box);
      });
  }

  watch(root: HTMLElement): () => void {
    this.#root = root;
    const panels = this.#ordered();
    const kept =
      this.#key === undefined ? [] : keptUnder(this.#key, panels.length);
    for (const [index, panel] of panels.entries()) {
      const own = kept[index];
      if (own === undefined || panel.options().size !== undefined) continue;
      panel.wish = { ...panel.wish, ...own, size: own.size };
    }
    // Called after the layout and before the paint, so the panels never lag behind the window.
    const resize = watchSize(this.#layOut);
    resize.observe(root);
    together([this.#layOut]);
    return () => {
      resize.disconnect();
      for (const { hand } of this.#lines.values()) hand.stop();
      this.#root = undefined;
    };
  }

  addPanel(box: HTMLElement, options: () => PanelOptions): () => void {
    const wish = wishOf(options());
    this.#panels.set(box, {
      box,
      options,
      wish,
      told: Number.NaN,
      held: 0,
      opening: false,
    });
    this.#layOutSoon();
    return () => {
      this.#panels.delete(box);
      this.#layOutSoon();
    };
  }

  addLine(element: HTMLElement): () => void {
    const hand = lineHand(this.#ownerOf(element));
    this.#lines.set(element, { element, hand });
    this.#layOutSoon();
    return () => {
      hand.stop();
      this.#lines.delete(element);
      this.#layOutSoon();
    };
  }

  handOf(element: HTMLElement): LineHand | undefined {
    return this.#pairAt(element) === undefined
      ? undefined
      : this.#lines.get(element)?.hand;
  }

  // Another size from outside goes there as if the line beside the panel were drawn.
  changePanel(box: HTMLElement) {
    const panel = this.#panels.get(box);
    if (panel === undefined || this.#held) return;
    const options = panel.options();
    const next = wishOf(options, panel.wish);
    const { size } = options;
    const isNews =
      size !== undefined &&
      !(typeof size === "number" && Math.abs(size - panel.told) < 1);
    const line = isNews ? this.#lineBeside(panel) : undefined;
    if (this.#root === undefined || line === undefined) {
      const { wish } = panel;
      const isSame =
        wish.min === next.min &&
        wish.max === next.max &&
        wish.folded === next.folded &&
        !isNews;
      // What is on its way goes on.
      if (isSame) return;
      panel.wish = isNews ? next : { ...next, size: wish.size };
      this.#layOutSoon();
      return;
    }
    const pair = this.#pairAt(line.element);
    if (pair === undefined) return;
    const isBefore = pair[0] === panel;
    const whole = this.#sizeOf(pair[0]) + this.#sizeOf(pair[1]);
    panel.wish = { ...next, folded: panel.wish.folded };
    if (next.folded) {
      line.hand.go({
        size: isBefore ? 0 : whole,
        folded: isBefore ? "before" : "after",
      });
      return;
    }
    const wished = this.#sizeWithin(panel, next);
    line.hand.go({
      size: isBefore ? wished : whole - wished,
      folded: undefined,
    });
  }

  #sizeWithin(panel: Panel, wish: PanelWish): number {
    const panels = this.#ordered();
    const wishes = panels.map((each) =>
      each === panel ? { ...wish, folded: false } : each.wish,
    );
    return sizesIn(this.#room(), wishes)[panels.indexOf(panel)] ?? 0;
  }

  #ordered(): readonly Panel[] {
    return [...this.#panels.values()].sort((a, b) => inOrder(a.box, b.box));
  }

  #room(): number {
    const length = (element: HTMLElement) =>
      this.#across ? element.offsetWidth : element.offsetHeight;
    const root = this.#root;
    if (root === undefined) return 0;
    return [...this.#lines.keys()].reduce(
      (room, line) => room - length(line),
      this.#across ? root.clientWidth : root.clientHeight,
    );
  }

  #sizes(room = this.#room()): ReadonlyMap<Panel, number> {
    const panels = this.#ordered();
    const sizes = sizesIn(
      room,
      panels.map(({ wish }) => wish),
    );
    return new Map(
      panels.map((panel, index) => [panel, sizes[index] ?? 0] as const),
    );
  }

  #sizeOf(panel: Panel): number {
    return this.#sizes().get(panel) ?? 0;
  }

  #pairAt(line: HTMLElement): Pair | undefined {
    const panels = this.#ordered();
    const after = panels.findIndex(({ box }) => inOrder(line, box) < 0);
    const pair = [panels[after - 1], panels[after]] as const;
    return pair[0] && pair[1] ? [pair[0], pair[1]] : undefined;
  }

  #lineBeside(panel: Panel): Line | undefined {
    const lines = [...this.#lines.values()].filter(({ element }) =>
      this.#pairAt(element)?.includes(panel),
    );
    return (
      lines.find(({ element }) => this.#pairAt(element)?.[0] === panel) ??
      lines[0]
    );
  }

  // Several parts come and go in one commit, which is painted after this.
  #layOutSoon() {
    if (this.#due || this.#root === undefined) return;
    this.#due = true;
    queueMicrotask(() => {
      this.#due = false;
      together([this.#layOut]);
    });
  }

  readonly #layOut: Step = () => {
    const room = this.#room();
    if (this.#root === undefined || room <= 0) return undefined;
    return () => {
      for (const { hand } of this.#lines.values()) hand.stop();
      const sizes = this.#sizes(room);
      for (const [panel, size] of sizes) {
        const { least } = boundsOf(panel.wish, room);
        panel.opening = panel.wish.folded;
        if (panel.wish.folded) panel.held = Math.max(panel.held, least);
        else panel.held = Math.min(least, size);
        this.#lay(panel, size);
        this.#mark(panel);
        panel.told = Math.round(size);
      }
      this.#say(room, sizes);
      return undefined;
    };
  };

  #lay({ box, held }: Panel, size: number) {
    box.style.flex = `0 0 ${size}px`;
    const { firstElementChild: content } = box;
    if (content instanceof HTMLElement)
      content.style[this.#across ? "minWidth" : "minHeight"] = `${held}px`;
  }

  // Nobody gets into a panel that has gone.
  #mark({ box, wish }: Panel) {
    box.inert = wish.folded;
    box.toggleAttribute("data-collapsed", wish.folded);
  }

  #say(room = this.#room(), sizes = this.#sizes(room)) {
    for (const element of this.#lines.keys()) {
      const pair = this.#pairAt(element);
      if (pair === undefined) continue;
      element.setAttribute("aria-controls", pair[0].box.id);
      sayPlace(
        element,
        this.#limitsOf(pair, room, sizes),
        this.#placeOf(pair, sizes),
      );
    }
  }

  #limitsOf(
    pair: Pair,
    room = this.#room(),
    sizes = this.#sizes(room),
  ): LineLimits {
    const [before, after] = pair.map((panel) => ({
      ...boundsOf(panel.wish, room),
      folds: panel.options().collapsible === true,
    }));
    const whole = (sizes.get(pair[0]) ?? 0) + (sizes.get(pair[1]) ?? 0);
    return before && after
      ? limitsBetween(whole, before, after)
      : { least: 0, most: whole };
  }

  #placeOf([before, after]: Pair, sizes = this.#sizes()): LinePlace {
    const folded: Folded = before.wish.folded
      ? "before"
      : after.wish.folded
        ? "after"
        : undefined;
    return { size: sizes.get(before) ?? 0, folded };
  }

  #tell(panel: Panel, size: number, call: "onSizeChange" | "onSizeCommitted") {
    const told = Math.round(size);
    if (call === "onSizeChange" && told === panel.told) return;
    if (call === "onSizeChange") panel.told = told;
    panel.options()[call]?.(told);
  }

  // What the content keeps while its panel goes to nothing or comes from there.
  #hold(panel: Panel, shown: number, goal: number, room: number) {
    const { least } = boundsOf(panel.wish, room);
    if (goal === 0) {
      if (panel.held <= least || panel.opening)
        panel.held = Math.max(panel.held, shown, least);
      panel.opening = true;
      return;
    }
    panel.opening &&= shown < goal - 0.5;
    panel.held = panel.opening ? goal : Math.min(least, goal);
  }

  #ownerOf(line: HTMLElement): LineOwner {
    let whole = 0;
    let room = 0;
    const pairOf = () => {
      const pair = this.#pairAt(line);
      if (pair === undefined) throw new Error("A handle stands between panels");
      return pair;
    };
    const measure = () => {
      const pair = pairOf();
      room = this.#room();
      whole = this.#sizeOf(pair[0]) + this.#sizeOf(pair[1]);
      return pair;
    };
    return {
      place: () => this.#placeOf(measure()),
      limits: () => this.#limitsOf(measure()),
      normal: () => {
        const pair = measure();
        const panels = this.#ordered();
        const wishes = panels.map(({ wish, options }) => ({
          ...wish,
          size: options().defaultSize,
          weight: 1,
          folded: false,
        }));
        const sizes = sizesIn(room, wishes);
        const [before = 0, after = 0] = pair.map(
          (panel) => sizes[panels.indexOf(panel)],
        );
        const [first, last] = pair.map((panel) => panel.options().defaultSize);
        if (first !== undefined) return before;
        return last === undefined
          ? (whole * before) / (before + after || 1)
          : whole - after;
      },
      opened: () => {
        const [before, after] = measure();
        return before.wish.folded
          ? this.#sizeWithin(before, before.wish)
          : whole - this.#sizeWithin(after, after.wish);
      },
      show: (size, place) => {
        const [before, after] = pairOf();
        const shown = Math.min(Math.max(size, 0), whole);
        before.box.style.justifyContent = "flex-end";
        after.box.style.justifyContent = "flex-start";
        this.#hold(before, shown, place.size, room);
        this.#hold(after, whole - shown, whole - place.size, room);
        this.#lay(before, shown);
        this.#lay(after, whole - shown);
        this.#tell(before, place.size, "onSizeChange");
        this.#tell(after, whole - place.size, "onSizeChange");
      },
      settle: ({ size, folded }) => {
        const pair = pairOf();
        const panels = this.#ordered();
        const drawn = new Map<number, number | "folded">([
          [panels.indexOf(pair[0]), folded === "before" ? "folded" : size],
          [
            panels.indexOf(pair[1]),
            folded === "after" ? "folded" : whole - size,
          ],
        ]);
        const wishes = wishesAfter(
          room,
          panels.map(({ wish }) => wish),
          drawn,
        );
        for (const [index, panel] of panels.entries())
          panel.wish = wishes[index] ?? panel.wish;
        for (const panel of pair) this.#mark(panel);
        this.#say();
        if (this.#key !== undefined)
          remember(
            this.#key,
            JSON.stringify(
              panels.map(({ wish: { size, weight, folded } }) => ({
                size,
                weight,
                folded,
              })),
            ),
          );
        this.#tell(pair[0], size, "onSizeCommitted");
        this.#tell(pair[1], whole - size, "onSizeCommitted");
      },
    };
  }
}
