import { afterAll, beforeAll, beforeEach, expect, test } from "bun:test";
import { type Row, softPlates } from "./soft-plates";

// Stand-ins for the elements, whose animations follow a clock that the test turns.
const page = globalThis as unknown as Record<string, unknown>;
const earlier = { window: page.window, computed: page.getComputedStyle };
const width = 200;
let now = 0;

class Way {
  readonly #frames: readonly Keyframe[];
  readonly #ms: number;
  readonly #start = now;
  readonly #ended: (() => void)[] = [];
  cancelled = false;

  constructor(frames: readonly Keyframe[], { duration }: { duration: number }) {
    this.#frames = frames;
    this.#ms = duration;
  }

  get currentTime() {
    return Math.min(now - this.#start, this.#ms);
  }

  get playState() {
    if (this.cancelled) return "idle";
    return now - this.#start < this.#ms ? "running" : "finished";
  }

  // The two frames it is between, and how far it is from the one to the other.
  get place() {
    if (this.playState !== "running") return undefined;
    const at = (this.currentTime / this.#ms) * (this.#frames.length - 1);
    const from = this.#frames[Math.floor(at)]?.["transform"]?.toString();
    const to = this.#frames[Math.ceil(at)]?.["transform"]?.toString();
    if (from === undefined || to === undefined) return undefined;
    return { from, to, share: at % 1 };
  }

  addEventListener(_: string, listener: () => void) {
    this.#ended.push(listener);
  }

  end() {
    if (this.playState !== "finished") return;
    for (const listener of this.#ended.splice(0)) listener();
  }

  cancel() {
    this.cancelled = true;
  }
}

class Plate {
  readonly #names = new Set<string>();
  ways: Way[] = [];
  opacity = 0;
  readonly clientWidth = width;
  readonly clientHeight = 400;
  readonly offsetHeight = 0;
  readonly ownerDocument = {
    timeline: {
      get currentTime() {
        return now;
      },
    },
  };
  readonly style = {
    height: "0px",
    transform: "",
    transformOrigin: "",
    setProperty: () => undefined,
    removeProperty: () => undefined,
  };

  animate(frames: readonly Keyframe[], options: { duration: number }) {
    const way = new Way(frames, options);
    this.ways.push(way);
    return way;
  }

  toggleAttribute(name: string, on: boolean) {
    if (on) this.#names.add(name);
    else this.#names.delete(name);
  }

  get shown() {
    return this.#names.has("data-shown");
  }

  // Of its box, which is scaled about the middle of the row it goes to.
  #middleAt(transform: string) {
    const numberOf = (pattern: RegExp, text: string, otherwise: number) =>
      Number(pattern.exec(text)?.[1] ?? otherwise);
    const top = numberOf(/translateY\((.+?)px\)/, transform, 0);
    const scale = numberOf(/scale\(.+?, (.+?)\)/, transform, 1);
    const origin = numberOf(/50% (.+)px/, this.style.transformOrigin, 0);
    const half = Number.parseFloat(this.style.height) / 2;
    return top + origin + scale * (half - origin);
  }

  // The middle of what is seen.
  get middle() {
    const place = this.ways.findLast((way) => way.place !== undefined)?.place;
    if (place === undefined) return this.#middleAt(this.style.transform);
    const from = this.#middleAt(place.from);
    return from + (this.#middleAt(place.to) - from) * place.share;
  }
}

const asElement = (plate: Plate) => plate as unknown as HTMLElement;

function list() {
  const hover = new Plate();
  const current = new Plate();
  const spare = [new Plate(), new Plate(), new Plate()];
  const all = [hover, current, ...spare];
  const rows: readonly Row[] = Array.from({ length: 10 }, (_, index) => ({
    element: asElement(new Plate()),
    top: index * 34,
    bottom: index * 34 + 32,
  }));
  const plates = softPlates(asElement(new Plate()), {
    hover: asElement(hover),
    current: asElement(current),
    spare: spare.map(asElement),
  });
  const wait = (ms: number) => {
    for (let gone = 0; gone < ms; gone += 1) {
      now += 1;
      for (const plate of all) for (const way of [...plate.ways]) way.end();
      hover.opacity = Math.min(
        Math.max(hover.opacity + (hover.shown ? 1 : -1) / 150, 0),
        1,
      );
    }
  };
  // How far the ground strays from where it was seen when the pointer left, until it is gone.
  const strays = () => {
    const from = hover.middle;
    return (leave: () => void) => {
      leave();
      let most = Math.abs(hover.middle - from);
      for (let gone = 0; gone < 160; gone += 4) {
        wait(4);
        if (hover.opacity > 0)
          most = Math.max(most, Math.abs(hover.middle - from));
      }
      return most;
    };
  };
  const leaves = () => strays()(() => plates.point(undefined));
  plates.layOut(rows, rows[1], undefined, false);
  return { plates, rows, hover, wait, strays, leaves };
}

beforeAll(() => {
  page.window = { matchMedia: () => ({ matches: false }) };
  page.getComputedStyle = (plate: Plate) => ({
    borderTopLeftRadius: "10px",
    fontWeight: "400",
    opacity: String(plate.opacity),
  });
});

beforeEach(() => {
  now = 0;
});

afterAll(() => {
  page.window = earlier.window;
  page.getComputedStyle = earlier.computed;
});

test("the pointer leaves another row while the chosen ground is on its way", () => {
  const { plates, rows, hover, wait, leaves } = list();
  plates.point(rows[8]);
  wait(300);
  plates.choose(rows[8]);
  for (const row of [rows[7], rows[6], rows[5]]) {
    wait(60);
    plates.point(row);
  }
  wait(60);
  expect(leaves()).toBeLessThan(0.5);
  expect(hover.shown).toBe(false);
});

test("the pointer leaves in the middle of a slide", () => {
  const { plates, rows, wait, leaves } = list();
  plates.point(rows[5]);
  wait(300);
  plates.point(rows[6]);
  wait(50);
  expect(leaves()).toBeLessThan(0.5);
});

test("the pointer leaves another row than the one chosen by the keyboard", () => {
  const { plates, rows, wait, leaves } = list();
  plates.point(rows[8]);
  wait(300);
  plates.choose(rows[4]);
  wait(60);
  expect(leaves()).toBeLessThan(0.5);
});

test("the choice is marked only after the pointer has left another row", () => {
  const { plates, rows, wait, strays } = list();
  plates.point(rows[8]);
  wait(300);
  plates.point(rows[7]);
  wait(60);
  const strayed = strays()(() => {
    plates.point(undefined);
    wait(20);
    plates.choose(rows[8]);
  });
  expect(strayed).toBeLessThan(0.5);
});

test("the pointer leaves through the chosen row before its ground is there", () => {
  const { plates, rows, wait, leaves } = list();
  plates.point(rows[8]);
  wait(300);
  plates.choose(rows[8]);
  plates.point(rows[6]);
  wait(60);
  plates.point(rows[8]);
  wait(30);
  expect(leaves()).toBeLessThan(0.5);
});

test("rows go away while the ground under the pointer fades", () => {
  const { plates, rows, wait, strays } = list();
  plates.point(rows[5]);
  wait(300);
  const strayed = strays()(() =>
    plates.layOut(rows.slice(0, 5), rows[1], undefined, false),
  );
  expect(strayed).toBeLessThan(0.5);
});

test("on the chosen row the ground waits for the chosen one, also when the pointer has left", () => {
  const { plates, rows, hover, wait } = list();
  plates.point(rows[8]);
  wait(300);
  plates.choose(rows[8]);
  wait(60);
  plates.point(undefined);
  expect(hover.shown).toBe(true);
  wait(1000);
  expect(hover.shown).toBe(false);
});

test("back in the list while it fades, it goes on close by and comes up anew far away", () => {
  const { plates, rows, hover, wait } = list();
  const middleOf = (index: number) => index * 34 + 16;
  plates.point(rows[5]);
  wait(300);
  plates.point(undefined);
  wait(20);
  plates.point(rows[6]);
  expect(hover.middle).toBeCloseTo(middleOf(5), 0);
  wait(300);
  plates.point(undefined);
  wait(20);
  plates.point(rows[2]);
  expect(hover.middle).toBeCloseTo(middleOf(2), 0);
});
