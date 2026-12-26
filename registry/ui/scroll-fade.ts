const reachShare = 1.2;
// A low fade over lines of text would else cover the first of them after a few pixels.
const leastReach = 40;

// How much of a fade shows when that many pixels of content lie hidden behind it. Both ends of the curve are level.
export function fadeShown(hidden: number, size: number): number {
  if (hidden <= 1) return 0;
  const share = Math.min(1, hidden / Math.max(leastReach, size * reachShare));
  return Math.round(share * share * (3 - 2 * share) * 1000) / 1000;
}

// What lies hidden before and after the part in view. A bounce reports places outside the content, and from right
// to left the browser counts down from zero.
export function hiddenEnds(
  scrolled: number,
  overflow: number,
  reversed = false,
): readonly [before: number, after: number] {
  const from = reversed ? overflow + scrolled : scrolled;
  const before = Math.min(Math.max(from, 0), Math.max(overflow, 0));
  return [before, Math.max(overflow, 0) - before];
}
