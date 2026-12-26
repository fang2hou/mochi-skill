// Along the way the ground takes: down a column, or along a row.
export interface Stretch {
  readonly start: number;
  readonly end: number;
}

// The whole way of a ground, known before it begins.
export interface Course {
  readonly ms: number;
  readonly at: (ms: number) => Stretch;
}

// As fine as the fastest screens, so that the straight line between two frames is never seen as one.
const frameMs = 1000 / 120;

export function courseFrames({ ms, at }: Course): readonly Stretch[] {
  const count = Math.max(1, Math.ceil(ms / frameMs));
  return Array.from({ length: count + 1 }, (_, frame) =>
    at((ms * frame) / count),
  );
}

// What is left of the way when the eye takes the ground for arrived; the spring settles for a while after that.
const shortBy = 2;
// In pixels per second.
const slow = 150;

// When the ground lies under a place, which is bold and has its ink from then on. One that only passes does not count.
export function arrivalMs(course: Course, place: Stretch): number {
  const frames = courseFrames(course);
  const passed = course.ms / (frames.length - 1);
  const arrived = frames.findIndex((ground, frame) => {
    const before = frames[frame - 1];
    if (before === undefined) return false;
    const way = Math.max(
      Math.abs(ground.start - before.start),
      Math.abs(ground.end - before.end),
    );
    return (
      (way / passed) * 1000 <= slow &&
      Math.abs(ground.start - place.start) <= shortBy &&
      Math.abs(ground.end - place.end) <= shortBy
    );
  });
  return arrived === -1 ? course.ms : arrived * passed;
}

// How much of the letters the ground lies under, from 0 to 1.
export function coverOf(ground: Stretch, letters: Stretch): number {
  const under =
    Math.min(ground.end, letters.end) - Math.max(ground.start, letters.start);
  const length = letters.end - letters.start;
  return length > 0 ? Math.min(Math.max(under / length, 0), 1) : 0;
}

// The chosen item is bold from the start; until the ground lies under it, it keeps the weight of the others.
export function plainUntilArrival(
  item: HTMLElement,
  other: HTMLElement | undefined,
  ms: number,
): readonly Animation[] {
  if (other === undefined || ms <= 0) return [];
  const { fontWeight } = getComputedStyle(other);
  return [item.animate([{ fontWeight }, { fontWeight }], { duration: ms })];
}
