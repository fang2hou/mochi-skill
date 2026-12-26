import { still } from "./glide";

// How far a page has to stand from its own edge to be where it will be once it is so much narrower. A column in its
// middle loses the same at both sides until it fills the page; what fills it stays at the edge.
export const shiftOf = (aside: number, narrower: number): number =>
  -Math.min(aside, narrower / 2);

const roundingPx = 1;
// The scroll bar has room at one side alone.
const mostAskew = 24;

// The room beside the column of the page, or none where the page is filled.
function asideOf(content: HTMLElement): number {
  const whole = content.getBoundingClientRect();
  let around: readonly Element[] = [content];
  while (around.length > 0) {
    const within = around
      .flatMap((element) => [...element.children])
      .map((child) => ({ child, box: child.getBoundingClientRect() }));
    for (const { box } of within) {
      const before = box.left - whole.left;
      const after = whole.right - box.right;
      const isColumn =
        Math.min(before, after) > roundingPx &&
        Math.abs(before - after) < mostAskew &&
        box.width > whole.width / 2;
      if (isColumn) return before;
    }
    around = within.flatMap(({ child, box }) =>
      box.height > 0 && whole.width - box.width < mostAskew ? [child] : [],
    );
  }
  return 0;
}

// The transitions of the sidebar and of what the page around it moves along.
const transitionsOf = (elements: Iterable<HTMLElement>) =>
  [...elements]
    .flatMap((element) => element.getAnimations())
    .filter((each) => each instanceof CSSTransition);

const endOf = ({ effect }: Animation) =>
  Number(effect?.getComputedTiming().endTime ?? 0);

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

function roomIn(page: HTMLElement): number {
  const { paddingLeft, paddingRight } = getComputedStyle(page);
  return page.clientWidth - lengthOf(paddingLeft) - lengthOf(paddingRight);
}

// Heard on the page when it begins to move or turns round. What is laid out from the far edge of the page can go by
// `move` to where it will be once the page has its room of `to` px; until then it is laid out in a room of `laid` px.
export const pageMoves = "ui-page-moves";

export interface PageMoves {
  readonly laid: number;
  readonly to: number;
  // How far the page stands from its own edge, now and at the end.
  readonly shift: { readonly from: number; readonly to: number };
  readonly move: Animation;
}

export interface PageMove {
  // The sidebar has just begun to go or to come.
  readonly turn: () => void;
  readonly stop: () => void;
}

// A long page would be laid out in every frame while its box grows and shrinks. It is laid out once instead, as wide as
// the box is without the sidebar: before the box grows, or after it has shrunk. Meanwhile it only goes along.
export function pageMove(
  page: HTMLElement,
  content: HTMLElement,
  places: ReadonlySet<HTMLElement>,
): PageMove {
  let going: Animation | undefined;
  let wide = 0;

  const stop = () => {
    if (going === undefined) return;
    going.onfinish = null;
    going.cancel();
    going = undefined;
    // Safari keeps what one reads in its place only where the page is laid out before its transform goes.
    content.style.width = "";
    void content.offsetHeight;
    page.removeAttribute("data-moving");
  };

  const turn = () => {
    const transitions = transitionsOf([page, ...places]);
    const sidebar = transitions.find(
      ({ transitionProperty }) => transitionProperty === "--sidebar-room",
    );
    if (sidebar === undefined || still()) {
      stop();
      return;
    }
    const before = going;
    const isWidening =
      sidebar.effect instanceof KeyframeEffect &&
      Number(sidebar.effect.getKeyframes().at(-1)?.["--sidebar-room"]) === 0;
    const now = getComputedStyle(content).getPropertyValue("--page-shift");
    page.setAttribute("data-moving", isWidening ? "wider" : "narrower");
    // What gets narrower stays as wide as it is; what gets wider is laid out for its new width right here.
    if (before === undefined && !isWidening) {
      wide = roomIn(page);
      content.style.width = `${wide}px`;
    }

    // Where the box will be is asked of the transitions themselves, just before their end, which would take them away.
    const times = transitions.map(({ currentTime }) => currentTime);
    for (const each of transitions) each.currentTime = endOf(each) * 0.9999;
    const last = roomIn(page);
    if (before === undefined && isWidening) wide = last;
    const aside = asideOf(content);
    content.style.width = `${wide}px`;
    for (const [index, each] of transitions.entries())
      each.currentTime = times[index] ?? 0;

    const narrowed = (width: number) =>
      shiftOf(aside, Math.max(wide - width, 0));
    const from =
      before === undefined && isWidening
        ? narrowed(roomIn(page))
        : lengthOf(now);
    const shift = isWidening ? 0 : narrowed(last);
    going = content.animate(
      [{ "--page-shift": `${from}px` }, { "--page-shift": `${shift}px` }],
      {
        duration: endOf(sidebar),
        easing: sidebar.effect?.getTiming().easing ?? "linear",
        fill: "both",
      },
    );
    going.onfinish = stop;
    const detail: PageMoves = {
      laid: wide,
      to: last,
      shift: { from, to: shift },
      move: going,
    };
    page.dispatchEvent(new CustomEvent(pageMoves, { detail }));
    if (before !== undefined) {
      before.onfinish = null;
      before.cancel();
    }
  };
  return { turn, stop };
}
