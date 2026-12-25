import { still } from "./glide";
import {
  arrivalMs,
  type Course,
  courseFrames,
  type Stretch,
} from "./ground-arrival";
import { type Feel, PlateMotion } from "./plate-motion";

export type Axis = "X" | "Y";

// The box has the length of the place it goes to. On its way it is stretched about that place, which is also the middle
// of a press.
export function groundShape({ start, end }: Stretch, to: Stretch) {
  const stretch = (end - start) / (to.end - to.start);
  const middle = (to.start + to.end) / 2;
  return { shift: start - middle * (1 - stretch), stretch, middle };
}

interface Slide {
  readonly course: Course;
  // Runs as long as the slide and tells how far it is.
  readonly clock: Animation;
  readonly stop: () => void;
}

// Where a ground is and how fast. One element can take it over from another.
export class GroundRide {
  readonly motion: PlateMotion;
  slide: Slide | undefined;
  placed = false;

  constructor(feel: Feel) {
    this.motion = new PlateMotion(feel);
  }

  get moving(): boolean {
    return this.slide?.clock.playState === "running";
  }

  get place(): Stretch {
    if (this.slide !== undefined && this.moving)
      return this.slide.course.at(Number(this.slide.clock.currentTime ?? 0));
    const { top, bottom } = this.motion.span;
    return { start: top, end: bottom };
  }

  // Brings the motion to where the ground is seen, and ends the slide.
  stop() {
    const { slide, motion } = this;
    if (slide === undefined) return;
    const { ms } = slide.course;
    motion.follow(this.moving ? Number(slide.clock.currentTime ?? 0) : ms);
    slide.stop();
    this.slide = undefined;
  }
}

// What changes along with the ground, for as long as it is on its way.
export type Company = (course: Course) => readonly Animation[];

// The browser alone moves a ground beside the thread of the page, so a busy page does not hold it up. But a colour only
// changes on that thread: where letters are readable on one side of the edge alone, the ground must move there too, or
// it would run ahead of their ink.
export type Mover = "browser" | "page";

// One element, there from the first paint to the last, that only ever moves by its transform. Its sheet makes that of
// `--ground-shift` and `--ground-stretch`.
export class SlidingGround {
  readonly #element: HTMLElement;
  readonly #axis: Axis;
  readonly #ride: GroundRide;
  readonly #mover: Mover;

  constructor(
    element: HTMLElement,
    axis: Axis,
    ride: GroundRide,
    mover: Mover,
  ) {
    this.#element = element;
    this.#axis = axis;
    this.#ride = ride;
    this.#mover = mover;
  }

  #animate(course: Course, to: Stretch): readonly [Animation, ...Animation[]] {
    const options = { duration: course.ms };
    const shapes = courseFrames(course).map((at) => {
      const { shift, stretch } = groundShape(at, to);
      return { shift: `${shift.toFixed(3)}px`, stretch: stretch.toFixed(5) };
    });
    if (this.#mover === "page")
      return [
        this.#element.animate(
          shapes.map(({ shift, stretch }) => ({
            "--ground-shift": shift,
            "--ground-stretch": stretch,
          })),
          options,
        ),
      ];
    const axis = this.#axis;
    return [
      this.#element.animate(
        shapes.map(({ shift, stretch }) => ({
          transform: `translate${axis}(${shift}) scale${axis}(${stretch})`,
        })),
        options,
      ),
      this.#element.animate(
        shapes.map(({ stretch }) => ({ "--ground-stretch": stretch })),
        options,
      ),
    ];
  }

  #rest(to: Stretch) {
    const { style } = this.#element;
    const { shift, middle } = groundShape(to, to);
    const across = this.#axis === "X";
    style[across ? "width" : "height"] = `${to.end - to.start}px`;
    style.transformOrigin = across ? `${middle}px 50%` : `50% ${middle}px`;
    style.setProperty("--ground-shift", `${shift}px`);
  }

  // Slides there, and goes on from its place and at its speed when it is on its way already.
  place(to: Stretch, glides: boolean, company: Company = () => []) {
    const ride = this.#ride;
    const { motion } = ride;
    const goesOn = ride.moving;
    ride.stop();
    const target = { top: to.start, bottom: to.end };
    if (glides && ride.placed && !still()) motion.aim(target);
    else motion.jump(target);
    ride.placed = true;
    this.#rest(to);
    if (!motion.moving || !("animate" in this.#element)) {
      motion.jump(target);
      return;
    }
    const course = motion.course();
    const own = this.#animate(course, to);
    const [clock] = own;
    const animations = [...own, ...company(course)];
    // A slide that takes over from another one must not wait for the next frame.
    const now = this.#element.ownerDocument.timeline.currentTime;
    if (goesOn && now !== null)
      for (const animation of animations) animation.startTime = now;
    ride.slide = {
      course,
      clock,
      stop: () => {
        for (const animation of animations) animation.cancel();
      },
    };
  }
}

// The chosen item is bold from the start; until the ground lies under it, it keeps the weight of the others.
export function plainUntilArrival(
  item: HTMLElement,
  other: HTMLElement | undefined,
  place: Stretch,
  course: Course,
): readonly Animation[] {
  if (other === undefined) return [];
  const { fontWeight } = getComputedStyle(other);
  return [
    item.animate([{ fontWeight }, { fontWeight }], {
      duration: arrivalMs(course, place),
    }),
  ];
}
