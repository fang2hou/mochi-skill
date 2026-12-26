import { type LineHand, lineHand, type LineOwner } from "./line-hand";
import { type PanelsOrientation, sayPlace } from "./panel-line";
import {
  boundsOf,
  type Folded,
  foldedIn,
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
  // Drawn well below its least size it folds: to nothing, or to its `collapsedSize`.
  readonly collapsible?: boolean;
  // In pixels, what is left of it once folded, such as a rail of icons. A `List` in it takes that form by itself; for
  // your own CSS the box says `data-collapsed`, and `--panel-short` is how much less there is seen than laid out.
  readonly collapsedSize?: number;
  // Folded or not, from outside. Opened again it has the size it had.
  readonly collapsed?: boolean;
  // Once when it folds and once when it opens, also while the line is still held.
  readonly onCollapsedChange?: (collapsed: boolean) => void;
  // The size from outside; one that is not above `collapsedSize` is a folded panel.
  readonly size?: PanelSize;
  // In pixels, with every step while the line is drawn; `collapsedSize` when the panel is folded.
  readonly onSizeChange?: (size: number) => void;
  // The same once, when the hand has let go or a key was pressed.
  readonly onSizeCommitted?: (size: number) => void;
}

interface Panel {
  readonly box: HTMLElement;
  readonly options: () => PanelOptions;
  wish: PanelWish;
  told: number;
  toldFolded: boolean;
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

const foldsToOf = ({ collapsible, collapsedSize = 0 }: PanelOptions) =>
  collapsible === true ? collapsedSize : 0;

const isFoldedSize = (size: PanelSize | undefined, foldsTo: number) =>
  size !== undefined &&
  (typeof size === "number" ? size <= foldsTo : Number.parseFloat(size) === 0);

function firstWish(options: PanelOptions): PanelWish {
  const {
    defaultSize,
    minSize = 0,
    maxSize,
    collapsible = false,
    collapsed,
    size,
  } = options;
  const foldsTo = foldsToOf(options);
  const folded =
    collapsed ??
    isFoldedSize(size ?? (foldsTo > 0 ? defaultSize : undefined), foldsTo);
  return {
    size: size === undefined || folded ? defaultSize : size,
    weight: 1,
    min: minSize,
    max: maxSize,
    folded: folded && (collapsible || size !== undefined),
    foldsTo,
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
          if ((options().size ?? options().collapsed) !== undefined)
            this.changePanel(box);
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
    this.#panels.set(box, {
      box,
      options,
      wish: firstWish(options()),
      told: Number.NaN,
      toldFolded: options().collapsed ?? false,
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
    const { wish } = panel;
    const { size, collapsed, collapsible = false } = panel.options();
    const said = firstWish(panel.options());
    const isResized =
      size !== undefined &&
      !(typeof size === "number" && Math.abs(size - panel.told) < 1);
    const isTurned = collapsed !== undefined && collapsed !== panel.toldFolded;
    const folded =
      collapsed === undefined
        ? isResized
          ? said.folded
          : wish.folded && (collapsible || size !== undefined)
        : isTurned
          ? said.folded
          : wish.folded && collapsible;
    const next = {
      ...said,
      weight: wish.weight,
      size: isResized && !said.folded ? size : wish.size,
      folded,
    };
    const line = isResized || isTurned ? this.#lineBeside(panel) : undefined;
    const pair = line && this.#pairAt(line.element);
    if (this.#root === undefined || line === undefined || pair === undefined) {
      const isSame =
        !isResized &&
        wish.min === next.min &&
        wish.max === next.max &&
        wish.foldsTo === next.foldsTo &&
        wish.folded === next.folded;
      // What is on its way goes on.
      if (isSame) return;
      panel.wish = next;
      this.#layOutSoon();
      return;
    }
    const isBefore = pair[0] === panel;
    const side = isBefore ? "before" : "after";
    const whole = this.#sizeOf(pair[0]) + this.#sizeOf(pair[1]);
    panel.wish = { ...next, folded: wish.folded };
    if (!folded && this.#limitsOf(pair).stays === side) {
      panel.wish = next;
      // The page hears again that it is folded.
      panel.toldFolded = false;
      this.#layOutSoon();
      return;
    }
    const wished = folded ? next.foldsTo : this.#sizeWithin(panel, next);
    line.hand.go({
      size: isBefore ? wished : whole - wished,
      folded: folded ? side : undefined,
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

  // Folded by the hand or by the page, or because the room is too small for it.
  #isFolded(panel: Panel, room = this.#room()): boolean {
    const panels = this.#ordered();
    const wishes = foldedIn(
      room,
      panels.map(({ wish }) => wish),
    );
    return wishes[panels.indexOf(panel)]?.folded ?? false;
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
        const folded = this.#isFolded(panel, room);
        panel.opening = folded;
        if (folded) panel.held = Math.max(panel.held, least);
        else panel.held = Math.min(least, size);
        this.#lay(panel, size);
        this.#sayFolded(panel, folded);
        this.#close(panel, folded);
        panel.told = Math.round(size);
      }
      this.#say(room, sizes);
      return undefined;
    };
  };

  #lay({ box, held, wish }: Panel, size: number) {
    box.style.flex = `0 0 ${size}px`;
    if (wish.foldsTo > 0)
      box.style.setProperty("--panel-short", `${Math.max(held - size, 0)}px`);
    const { firstElementChild: content } = box;
    if (content instanceof HTMLElement)
      content.style[this.#across ? "minWidth" : "minHeight"] = `${held}px`;
  }

  // Nobody gets into a panel that has gone.
  #close({ box, wish }: Panel, folded: boolean) {
    box.inert = folded && wish.foldsTo === 0;
  }

  #sayFolded(panel: Panel, folded: boolean) {
    panel.box.toggleAttribute("data-collapsed", folded);
    if (panel.toldFolded === folded) return;
    panel.toldFolded = folded;
    const { collapsed, onCollapsedChange } = panel.options();
    if (collapsed !== folded) onCollapsedChange?.(folded);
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
      foldsTo:
        panel.options().collapsible === true ? panel.wish.foldsTo : undefined,
    }));
    const whole = (sizes.get(pair[0]) ?? 0) + (sizes.get(pair[1]) ?? 0);
    return before && after
      ? limitsBetween(whole, before, after)
      : { least: 0, most: whole };
  }

  #placeOf([before, after]: Pair, sizes = this.#sizes()): LinePlace {
    const folded: Folded = this.#isFolded(before)
      ? "before"
      : this.#isFolded(after)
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

  // What the content keeps while its panel folds or opens again. It hangs on the line and goes with it to nothing; where
  // something of it stays, it stands still and the edge covers it.
  #show(
    panel: Panel,
    shown: number,
    { size, folded }: LinePlace,
    room: number,
    side: "before" | "after",
  ) {
    const { least } = boundsOf(panel.wish, room);
    if (folded === side) {
      if (panel.held <= least || panel.opening)
        panel.held = Math.max(panel.held, shown, least);
      panel.opening = true;
    } else {
      panel.opening &&= shown < size - 0.5;
      panel.held = panel.opening ? size : Math.min(least, size);
    }
    panel.box.style.justifyContent =
      side === "before" && panel.wish.foldsTo === 0 ? "flex-end" : "flex-start";
    this.#lay(panel, shown);
    this.#sayFolded(panel, folded === side);
    this.#tell(panel, size, "onSizeChange");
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
        return this.#isFolded(before)
          ? this.#sizeWithin(before, before.wish)
          : whole - this.#sizeWithin(after, after.wish);
      },
      show: (size, place) => {
        const [before, after] = pairOf();
        const shown = Math.min(Math.max(size, 0), whole);
        this.#show(before, shown, place, room, "before");
        this.#show(
          after,
          whole - shown,
          { ...place, size: whole - place.size },
          room,
          "after",
        );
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
        // One that is folded for want of room opens by itself in a wider window.
        if (this.#limitsOf(pair).stays === undefined)
          for (const [index, panel] of panels.entries())
            panel.wish = wishes[index] ?? panel.wish;
        this.#close(pair[0], folded === "before");
        this.#close(pair[1], folded === "after");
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
