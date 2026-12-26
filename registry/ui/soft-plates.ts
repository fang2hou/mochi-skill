import { still } from "./glide";
import { plainUntilArrival } from "./ground-arrival";
import {
  arrivalMs,
  coverOf,
  forceOf,
  type GroundCourse,
  groundCourse,
  groundShape,
  type GroundState,
  heightOf,
  leanOf,
  middleOf,
  nearStart,
  resting,
  rowsBetween,
  type Span,
  stateAt,
  uncovered,
  widthOf,
} from "./soft-ground";

export interface Row extends Span {
  readonly element: HTMLElement;
}

export interface Plates {
  readonly current: HTMLElement;
  readonly hover: HTMLElement;
  // They stand in for the plate of the current row where it sinks, several of them for presses in quick succession.
  readonly spare: readonly HTMLElement[];
}

// A plate that nobody sees waits here; further down it would keep a list that has become shorter as long as it was.
const nowhere: Span = { top: 0, bottom: 1 };

const sinksInMs = 200;
const sinking: Keyframe = { opacity: 0, scale: "0.94 0.5" };
const sinksByPx = 5;

// Fainter than this, the ground under the pointer does not travel to the next row but comes up there.
const plainlySeen = 0.3;

const near = (a: Span, b: Span) =>
  Math.abs(a.top - b.top) < 0.01 && Math.abs(a.bottom - b.bottom) < 0.01;

interface HoverLook {
  readonly transform: string;
  readonly borderRadius: string;
  readonly "--plate-own": number | string;
  readonly "--plate-seen": number | string;
}

// The backgrounds of a column of rows. All of them are there from the first paint to the last, each with a layer of its
// own, and are only moved and faded: Safari on a phone may show nothing while it changes its layers.
export function softPlates(track: HTMLElement, plates: Plates) {
  let rows: readonly Row[] = [];
  let current: Row | undefined;
  let pointed: Row | undefined;
  // The plate under the pointer waits in the chosen row until the other one is there. When the pointer or a finger has
  // left, it does so only where it lies there already.
  let landing: Row | undefined;
  let currentAt = nowhere;
  let hoverAt = nowhere;
  let radius = 0;
  let state: GroundState = {
    current: resting(nowhere),
    shown: 1,
    force: 0,
    hover: resting(nowhere),
  };
  // How far the current ground was from its row when it was sent there. The pointer, which goes on meanwhile, does not
  // change it.
  let rowsToGo = 0;
  let course: GroundCourse | undefined;
  let animations: readonly Animation[] = [];
  // A way that takes over from another one must not wait for the next frame.
  let goesOn = false;
  let turn = 0;
  const sinks = new Map<HTMLElement, readonly Animation[]>();

  const moving = () => animations[0]?.playState === "running";
  const hovered = () => pointed ?? landing;

  // The next way begins at what is seen now, at the speed it has.
  const catchUp = () => {
    goesOn = moving();
    if (course !== undefined) {
      const now = animations[0]?.currentTime;
      state = stateAt(course, goesOn ? Number(now ?? 0) : course.ms) ?? state;
    }
    for (const animation of animations) animation.cancel();
    animations = [];
    course = undefined;
  };

  const lay = (plate: HTMLElement, at: Span) => {
    plate.style.height = `${heightOf(at)}px`;
    plate.style.transformOrigin = `50% ${middleOf(at)}px`;
    plate.style.transform = `translateY(${at.top}px)`;
  };

  // Everything in its place, below the animations and after them. Without a row under the pointer its plate stays as it
  // was left.
  const rest = () => {
    const over = hovered();
    currentAt = current ?? currentAt;
    lay(plates.current, currentAt);
    plates.current.toggleAttribute("data-away", current === undefined);
    if (over === undefined) return;
    hoverAt = over;
    const { style } = plates.hover;
    style.borderRadius = "";
    style.removeProperty("--plate-own");
    style.removeProperty("--plate-seen");
    lay(plates.hover, hoverAt);
    plates.hover.toggleAttribute("data-covered", over === current);
  };

  const currentFrame = (each: GroundState, width: number) =>
    groundShape(
      each.current,
      currentAt,
      {
        radius,
        across: widthOf(each, heightOf(currentAt), width),
        width,
      },
      leanOf(each.current),
    );

  const hoverFrames = (
    states: readonly GroundState[],
    width: number,
  ): readonly HoverLook[] => {
    const over = hovered();
    const taken = over !== undefined && over === current ? over : undefined;
    let most = 1;
    return states.map((each) => {
      if (current === undefined) {
        const size = { radius, across: width, width };
        return {
          ...groundShape(each.hover, hoverAt, size),
          "--plate-own": 1,
          "--plate-seen": 1,
        };
      }
      const left = uncovered(each, taken, most);
      if (taken !== undefined) most = left.room;
      const across = Math.min(widthOf(each, heightOf(currentAt), width), width);
      return {
        ...groundShape(left.span, hoverAt, {
          radius,
          across: across * (1 - left.room) + width * left.room,
          width,
        }),
        "--plate-own": left.own.toFixed(3),
        "--plate-seen": left.shown.toFixed(3),
      };
    });
  };

  // The pointer has left: its plate keeps the place and the look it has and only fades.
  const leaveHover = (look: HoverLook | undefined) => {
    state = { ...state, hover: resting(state.hover) };
    if (look === undefined) return;
    const { style } = plates.hover;
    style.transform = look.transform;
    style.borderRadius = look.borderRadius;
    style.setProperty("--plate-own", String(look["--plate-own"]));
    style.setProperty("--plate-seen", String(look["--plate-seen"]));
  };

  const hoverOpacity = () => Number(getComputedStyle(plates.hover).opacity);

  // Gone at once, to come up in another place.
  const dropHover = () => {
    const { style } = plates.hover;
    plates.hover.toggleAttribute("data-shown", false);
    style.transition = "none";
    void plates.hover.offsetHeight;
    style.transition = "";
  };

  const hoverLiesOn = (row: Row) =>
    Math.abs(middleOf(state.hover) - middleOf(row)) < 0.5;

  // Each row takes the ink of its ground as far as the ground lies under it.
  const inkAlong = (states: readonly GroundState[], duration: number) =>
    rows.flatMap((row) => {
      const covers = states.map((each) => coverOf(row, each));
      return covers.every((cover) => cover < 0.05)
        ? []
        : row.element.animate(
            covers.map((cover) => ({
              "--plate-cover": `${(cover * 100).toFixed(1)}%`,
            })),
            { duration },
          );
    });

  const animate = ({ states, ms }: GroundCourse): readonly Animation[] => {
    const options = { duration: ms };
    const width = track.clientWidth;
    const goal = current;
    const under = hovered() === undefined ? [] : hoverFrames(states, width);
    const own =
      under.length === 0
        ? []
        : [
            plates.hover.animate(
              under.map(({ transform }) => ({ transform })),
              options,
            ),
            plates.hover.animate(
              under.map(({ transform: _, ...look }) => look),
              options,
            ),
          ];
    const [first] = states;
    if (
      goal === undefined ||
      first === undefined ||
      (own.length > 0 &&
        near(first.current, goal) &&
        first.shown > 0.99 &&
        first.current.topSpeed === 0)
    )
      return own;
    const shapes = states.map((each) => currentFrame(each, width));
    const other = rows.find(({ element }) => element !== goal.element);
    return [
      ...own,
      plates.current.animate(
        shapes.map(({ transform }, index) => ({
          transform,
          opacity: states[index]?.shown ?? 1,
        })),
        options,
      ),
      plates.current.animate(
        shapes.map(({ borderRadius }) => ({ borderRadius })),
        options,
      ),
      ...inkAlong(states, ms),
      ...plainUntilArrival(
        goal.element,
        other?.element,
        arrivalMs({ states, ms }, goal),
      ),
    ];
  };

  const showHover = () =>
    plates.hover.toggleAttribute("data-shown", hovered() !== undefined);

  const standStill = () => {
    landing = undefined;
    state = {
      current: resting(current ?? nowhere),
      shown: 1,
      force: 0,
      hover: resting(hovered() ?? state.hover),
    };
    rest();
    showHover();
  };

  const go = () => {
    if (still() || !("animate" in track)) {
      standStill();
      return;
    }
    const goal = { current, rows: rowsToGo, hover: hovered() };
    const next = groundCourse(state, goal);
    rest();
    if (next.states.length === 1) {
      landing = undefined;
      showHover();
      return;
    }
    course = next;
    animations = animate(next);
    const now = track.ownerDocument.timeline.currentTime;
    if (goesOn && now !== null)
      for (const animation of animations) animation.startTime = now;
    animations[0]?.addEventListener("finish", () => {
      if (course !== next) return;
      landing = undefined;
      showHover();
    });
  };

  // The plate under the pointer slides from row to row, and comes up in its place where it was not seen close by.
  const aim = (change: () => void) => {
    const before = hovered();
    const outside = pointed === undefined;
    const look =
      before === undefined
        ? undefined
        : hoverFrames([state], track.clientWidth)[0];
    change();
    const row = hovered();
    if (row === undefined) {
      if (before !== undefined) leaveHover(look);
    } else if (
      (before === undefined || (outside && pointed !== undefined)) &&
      !near(state.hover, row)
    ) {
      const way = Math.abs(middleOf(state.hover) - middleOf(row));
      if (way >= 2 * heightOf(row) || hoverOpacity() < plainlySeen) {
        state = { ...state, hover: resting(row) };
        dropHover();
      }
    }
    showHover();
  };

  const release = (plate: HTMLElement) => {
    for (const animation of sinks.get(plate) ?? []) animation.cancel();
    sinks.delete(plate);
    lay(plate, nowhere);
  };

  // What is seen of the current ground stays behind, sinks in upon itself and fades.
  const sink = (side: number) => {
    const plate = plates.spare[turn % plates.spare.length];
    turn += 1;
    if (plate === undefined || state.shown < 0.02) return;
    release(plate);
    const { current: at, shown } = state;
    const width = track.clientWidth;
    const across = widthOf(state, heightOf(currentAt), width);
    const place = {
      top: middleOf(at) - heightOf(currentAt) / 2,
      bottom: middleOf(at) + heightOf(currentAt) / 2,
    };
    lay(plate, place);
    Object.assign(
      plate.style,
      groundShape(at, place, { radius, across, width }, leanOf(at)),
    );
    const options = {
      duration: sinksInMs,
      easing: "cubic-bezier(0.3, 0, 0.5, 1)",
    };
    const fades = plate.animate(
      [
        { opacity: shown, scale: "1", translate: "0 0" },
        { ...sinking, translate: `0 ${side * sinksByPx}px` },
      ],
      options,
    );
    const inks = rows.flatMap((row) => {
      const cover = coverOf(row, state);
      return cover < 0.05
        ? []
        : row.element.animate(
            [{ "--plate-cover": `${cover * 100}%` }, { "--plate-cover": "0%" }],
            options,
          );
    });
    fades.addEventListener("finish", () => release(plate));
    sinks.set(plate, [fades, ...inks]);
  };

  // From the place that `catchUp` has found.
  const send = (row: Row | undefined) => {
    const from = current;
    const moves = !still() && "animate" in track;
    // The choice may be marked only after the pointer has left; the plate that fades elsewhere is not called back.
    const fades =
      row !== undefined &&
      pointed === undefined &&
      hoverOpacity() > 0 &&
      !hoverLiesOn(row);
    aim(() => {
      current = row;
      landing = fades ? undefined : row;
    });
    if (row === undefined) {
      if (from !== undefined && moves) sink(0);
      go();
      return;
    }
    if (from === undefined) {
      state = { ...state, current: resting(row), shown: 0 };
      rowsToGo = 0;
    } else if (moves) {
      rowsToGo = rowsBetween(state.current, row);
      const start = nearStart(state.current, row);
      if (start !== undefined) {
        sink(Math.sign(start.topSpeed));
        state = {
          ...state,
          current: start,
          shown: 0,
          force: forceOf(rowsToGo),
        };
      }
    }
    go();
  };

  return {
    // The rows are new or have moved: everything stands in its new place at once, or goes there if it glides.
    layOut: (
      next: readonly Row[],
      chosen: Row | undefined,
      under: Row | undefined,
      glides: boolean,
    ) => {
      const before = current?.element;
      const change = () => {
        pointed = under;
        landing = undefined;
      };
      rows = next;
      catchUp();
      aim(change);
      if (glides && chosen !== undefined) {
        if (chosen.element !== before) {
          send(chosen);
          return;
        }
        current = chosen;
        go();
        return;
      }
      const styles = getComputedStyle(plates.current);
      radius = Number.parseFloat(styles.borderTopLeftRadius);
      for (const plate of plates.spare) release(plate);
      current = chosen;
      currentAt = nowhere;
      // One that still fades stays where it is, unless the list ends above it.
      if (
        hovered() === undefined &&
        (hoverAt.bottom > track.clientHeight || hoverOpacity() === 0)
      ) {
        dropHover();
        hoverAt = nowhere;
        state = { ...state, hover: resting(nowhere) };
        lay(plates.hover, nowhere);
      }
      standStill();
    },
    point: (row: Row | undefined) => {
      if (row === pointed) return;
      catchUp();
      aim(() => {
        const waits =
          row === undefined
            ? landing === pointed &&
              landing !== undefined &&
              hoverLiesOn(landing)
            : landing === row;
        if (!waits) landing = undefined;
        pointed = row;
      });
      go();
    },
    choose: (row: Row | undefined) => {
      catchUp();
      send(row);
    },
    press: (row: Row | undefined) => {
      const pressed = row === undefined ? [] : [plates.hover];
      if (row !== undefined && row === current) pressed.push(plates.current);
      for (const plate of [plates.hover, plates.current]) {
        plate.toggleAttribute("data-pressed", pressed.includes(plate));
        if (row !== undefined)
          plate.style.setProperty(
            "--press-scale",
            row.element.style.getPropertyValue("--press-scale"),
          );
      }
    },
    moving,
    stop: () => {
      catchUp();
      for (const plate of plates.spare) release(plate);
    },
  };
}
