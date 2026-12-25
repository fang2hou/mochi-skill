import {
  arrivalMs,
  type Course,
  courseFrames,
  type Stretch,
} from "./ground-arrival";

export type Axis = "X" | "Y";

// A ground of any length without a scale, which would bend its corners: one box begins where the ground begins, a box
// in it ends where the ground ends, and both reach far beyond the other end. What lies in the inner one moves against
// both and so stands still. These are the three shifts.
export const windowShifts = (
  { start, end }: Stretch,
  reach: number,
): readonly [number, number, number] => [
  start,
  end - start - reach,
  reach - end,
];

export interface Slide {
  readonly course: Course;
  // Runs as long as the slide and tells how far it is.
  readonly clock: Animation;
  readonly stop: () => void;
}

export const slidMs = ({ clock }: Slide): number =>
  Number(clock.currentTime ?? 0);

export const isSliding = (slide: Slide | undefined): slide is Slide =>
  slide?.clock.playState === "running";

export interface SlideOptions {
  // It takes over from a slide that is still on its way, and so must not wait for the next frame.
  readonly goesOn: boolean;
  readonly onArrival: () => void;
}

// The browser alone moves the boxes, by nothing but their transform: Safari does that beside the thread of the page
// for no other property that could show an edge, so a page that is busy does not hold the ground up.
export class GroundWindow {
  readonly #boxes: readonly HTMLElement[];
  readonly #axis: Axis;
  #reach = 0;
  #slide: Slide | undefined;

  // The outer box, the inner one, and what stands still in it, if there is anything.
  constructor(boxes: readonly HTMLElement[], axis: Axis) {
    this.#boxes = boxes;
    this.#axis = axis;
  }

  #transforms(ground: Stretch): readonly string[] {
    return windowShifts(ground, this.#reach).map(
      (shift) => `translate${this.#axis}(${shift.toFixed(3)}px)`,
    );
  }

  // `length` is that of the track; the ground may stretch and pass its target within it.
  rest(ground: Stretch, length: number) {
    this.#slide?.stop();
    this.#slide = undefined;
    this.#reach = Math.ceil(length) + 160;
    const size = this.#axis === "X" ? "width" : "height";
    const transforms = this.#transforms(ground);
    this.#boxes.forEach((box, index) => {
      box.style[size] = `${this.#reach}px`;
      box.style.transform = transforms[index] ?? "";
    });
  }

  // From where the course begins to the place where the ground rests already.
  slide(
    course: Course,
    to: Stretch,
    { goesOn, onArrival }: SlideOptions,
  ): Slide | undefined {
    const [outer] = this.#boxes;
    if (outer === undefined || !("animate" in outer)) return undefined;
    const frames = courseFrames(course).map((each) => this.#transforms(each));
    const duration = course.ms;
    const clock = outer.animate(null, { duration });
    const arrival = outer.animate(null, { duration: arrivalMs(course, to) });
    const animations = [
      clock,
      arrival,
      ...this.#boxes.map((box, index) =>
        box.animate(
          frames.map((transforms) => ({ transform: transforms[index] ?? "" })),
          { duration },
        ),
      ),
    ];
    const now = outer.ownerDocument.timeline.currentTime;
    if (goesOn && now !== null)
      for (const animation of animations) animation.startTime = now;
    arrival.addEventListener("finish", onArrival, { once: true });
    const stop = () => {
      arrival.removeEventListener("finish", onArrival);
      for (const animation of animations) animation.cancel();
    };
    this.#slide = { course, clock, stop };
    return this.#slide;
  }
}
