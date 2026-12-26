export type HeaderMiddle = "centre" | "title" | "actions" | "below";

// What a long title keeps of the line before anything is put beside it, or half the line; the basis in the sheet.
const leastTitle = 220;

// Where the way around goes: into the middle, close to the title or to the actions where one of them needs more than
// its half, or into a line below. `line` is the width inside the header, `gap` the one between its parts.
export function headerMiddle(
  title: number,
  nav: number,
  actions: number,
  line: number,
  gap: number,
): HeaderMiddle {
  const room = line - nav - 2 * gap + 0.5;
  if (2 * Math.max(title, actions) <= room) return "centre";
  if (Math.min(title, Math.max(leastTitle, line / 2)) + actions > room)
    return "below";
  return title > actions ? "title" : "actions";
}
