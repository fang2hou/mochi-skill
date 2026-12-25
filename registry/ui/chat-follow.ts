// All in pixels. `content` is the height of the messages without the room kept below them, `turnTop` where the view
// begins while the turn started here stands at its top.
export interface ThreadSizes {
  readonly view: number;
  readonly content: number;
  readonly turnTop?: number | undefined;
}

// How far down the view goes: to the last line, or to the new question as long as its answer leaves room.
export const endOf = ({ view, content, turnTop = 0 }: ThreadSizes): number =>
  Math.max(0, content - view, turnTop);

// The room below a short answer, which lets its question reach the top. The answer grows into it.
export const roomBelow = ({ view, content, turnTop }: ThreadSizes): number =>
  turnTop === undefined ? 0 : Math.max(0, turnTop + view - content);

// Safari bounces at both ends and reports places that do not exist.
export const withinReach = (top: number, lowest: number): number =>
  Math.min(Math.max(0, top), Math.max(0, lowest));

export interface Movement {
  readonly fingers: number;
  // Since the last finger came down: it has moved, the view has scrolled, and the browser has said that this is over.
  readonly dragged: boolean;
  readonly scrolled: boolean;
  readonly ended: boolean;
  // The browser says when a movement is over (`scrollend`).
  readonly tellsEnd: boolean;
  // Milliseconds since the last scroll or the last finger.
  readonly quiet: number;
  readonly top: number;
  readonly lowest: number;
}

export const quietMs = 150;
// In case the browser never says it.
const silentMs = 1000;

// Whether the view may be moved. Safari glides on after the finger in a process of its own: a move from here would stop
// it or show a frame at the wrong place.
export function mayMove(movement: Movement): boolean {
  const { fingers, dragged, scrolled, ended, tellsEnd, quiet } = movement;
  if (fingers > 0) return false;
  if (!dragged && !scrolled) return true;
  if (Math.abs(movement.top - withinReach(movement.top, movement.lowest)) >= 1)
    return false;
  if (ended) return true;
  return quiet >= (scrolled && tellsEnd ? silentMs : quietMs);
}

const nearEnd = 2;

// Whether the view goes on following after the reader has moved it: at the end always, and never after a move up.
export const followsAfter = (
  following: boolean,
  from: number,
  to: number,
  end: number,
): boolean => to >= end - nearEnd || (to >= from && following);

const lineAndActions = 64;

// The last line is out of sight. The empty room below it does not count.
export const isEndHidden = (
  { view, content }: ThreadSizes,
  top: number,
): boolean => content - (top + view) > lineAndActions;

// What a change of the turns means: another conversation, a question just asked, or neither, such as earlier turns.
export function changeOfTurns(
  before: readonly string[],
  now: readonly string[],
): "opened" | "asked" | "same" {
  const last = now.at(-1);
  if (last === undefined || last === before.at(-1)) return "same";
  if (before.length === 0) return now.length === 1 ? "asked" : "opened";
  if (!before.some((id) => now.includes(id))) return "opened";
  return before.includes(last) ? "same" : "asked";
}
