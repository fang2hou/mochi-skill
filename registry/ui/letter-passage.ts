import { still } from "./glide";
import { tokenMs } from "./presence";
import {
  type Letter,
  lettersOf,
  moves,
  passageTo,
  type Passage,
  seenAt,
  type Spot,
} from "./text-change";

const highlightName = "ui-changing-text";

// The letters of the text itself that others stand in for. One for the page, as the browser knows it by its name.
function coveredLetters(): Highlight | undefined {
  if (!("highlights" in CSS) || typeof Highlight === "undefined")
    return undefined;
  const known = CSS.highlights.get(highlightName);
  if (known !== undefined) return known;
  const made = new Highlight();
  CSS.highlights.set(highlightName, made);
  return made;
}

interface Room {
  readonly width: number;
  readonly height: number;
}

export interface SeenText extends Room {
  // It has less room than it needs and ends in an ellipsis.
  readonly cut: boolean;
  readonly passage: Passage;
  // The letters that go keep the look they had.
  readonly color: string;
  readonly weight: string;
  // Where in the window its places are counted from.
  readonly left: number;
  readonly top: number;
}

function measure(
  root: HTMLElement,
  stage: HTMLElement,
  text: Text | undefined,
): SeenText {
  const box = root.getBoundingClientRect();
  // In a text of several lines the first may begin further in than the box of them all.
  const origin = stage.getBoundingClientRect();
  const style = getComputedStyle(root);
  // A control that is being pressed is smaller than its layout.
  const scale = box.width / Number.parseFloat(style.width) || 1;
  const range = document.createRange();
  let end = 0;
  const letters = lettersOf(text?.data ?? "").map((letter): Letter => {
    if (text !== undefined) range.setStart(text, end);
    end += letter.length;
    if (text !== undefined) range.setEnd(text, end);
    const place = range.getBoundingClientRect();
    const spot = {
      x: (place.left - origin.left) / scale,
      y: (place.top - origin.top) / scale,
      ink: 1,
    };
    return {
      text: letter,
      width: place.width / scale,
      height: place.height / scale,
      from: spot,
      to: spot,
    };
  });
  return {
    passage: { letters, leaving: [] },
    width: box.width / scale,
    height: box.height / scale,
    cut: root.scrollWidth > root.clientWidth,
    color: style.color,
    weight: style.fontWeight,
    left: origin.left,
    top: origin.top,
  };
}

function movedBy(x: number, y: number, { letters, leaving }: Passage): Passage {
  const spot = (at: Spot): Spot => ({ ...at, x: at.x + x, y: at.y + y });
  const move = (letter: Letter): Letter => ({
    ...letter,
    from: spot(letter.from),
    to: spot(letter.to),
  });
  return { letters: letters.map(move), leaving: leaving.map(move) };
}

const isSame = (one: number, other: number) => Math.abs(one - other) < 0.05;

// Letters that go the same way side by side are one piece, drawn together as in the text.
function piecesOf(letters: readonly Letter[]): readonly (readonly Letter[])[] {
  const pieces: Letter[][] = [];
  let last: Letter | undefined;
  for (const letter of letters) {
    if (!moves(letter)) {
      last = undefined;
      continue;
    }
    const joins =
      last !== undefined &&
      isSame(last.to.y, letter.to.y) &&
      Math.abs(last.to.x + last.width - letter.to.x) < 1 &&
      isSame(last.from.x - last.to.x, letter.from.x - letter.to.x) &&
      isSame(last.from.y - last.to.y, letter.from.y - letter.to.y) &&
      last.from.ink === letter.from.ink &&
      last.to.ink === letter.to.ink;
    if (joins) pieces.at(-1)?.push(letter);
    else pieces.push([letter]);
    last = letter;
  }
  return pieces;
}

export interface LetterPassage {
  // What the eye sees at this moment, asked for before the page changes.
  readonly seen: () => SeenText | undefined;
  // The text has changed: its letters go on from there.
  readonly pass: (seen: SeenText) => void;
  // The same, for a text that stood in another element until now.
  readonly arrive: (seen: SeenText) => void;
  readonly end: () => void;
}

export function letterPassage(
  root: HTMLElement,
  text: HTMLElement,
  stage: HTMLElement,
): LetterPassage {
  let running:
    | {
        readonly passage: Passage;
        readonly clock: Animation;
        readonly animations: readonly Animation[];
        readonly ranges: readonly Range[];
        readonly room: (share: number) => Room;
        readonly cut: boolean;
        readonly color: string;
        readonly weight: string;
      }
    | undefined;

  const written = () =>
    text.firstChild instanceof Text ? text.firstChild : undefined;

  const end = () => {
    if (running === undefined) return;
    const { animations, ranges } = running;
    running = undefined;
    for (const range of ranges) coveredLetters()?.delete(range);
    for (const animation of animations) animation.cancel();
    stage.replaceChildren();
    text.classList.remove("ui-content");
  };

  const seen = () => {
    if (root.getClientRects().length === 0) return undefined;
    if (running === undefined) return measure(root, stage, written());
    const share = running.clock.effect?.getComputedTiming().progress ?? 1;
    const { left, top } = stage.getBoundingClientRect();
    return {
      passage: seenAt(share, running.passage),
      ...running.room(share),
      cut: running.cut,
      color: running.color,
      weight: running.weight,
      left,
      top,
    };
  };

  const pass = (before: SeenText) => {
    end();
    const now = written();
    const covered = coveredLetters();
    // Letters filled by the light of `ShimmerText` cannot be covered; they change at once.
    const filled =
      getComputedStyle(text).getPropertyValue("-webkit-text-fill-color") ===
      "rgba(0, 0, 0, 0)";
    if (covered === undefined || filled || still()) return;
    const after = measure(root, stage, now);
    const passage = passageTo(before.passage, after.passage.letters);
    const timing: KeyframeAnimationOptions = {
      duration: tokenMs("--duration-screen", document),
      easing:
        getComputedStyle(root).getPropertyValue("--ease-in-out").trim() ||
        "ease-in-out",
      fill: "both",
    };

    const then = { color: before.color, fontWeight: before.weight };
    // A letter that stays but looks different now loses its old look over the new one.
    const turned =
      before.color === after.color && before.weight === after.weight
        ? []
        : passage.letters
            .filter(({ from }) => from.ink === 1)
            .map((letter) => ({ ...letter, to: { ...letter.to, ink: 0 } }));
    const animations = [
      ...piecesOf(passage.leaving).map((piece) => ({ piece, look: then })),
      ...piecesOf(passage.letters).map((piece) => ({ piece, look: {} })),
      ...piecesOf(turned).map((piece) => ({ piece, look: then })),
    ]
      .filter(({ piece }) => piece.some(({ text }) => text.trim() !== ""))
      .flatMap(({ piece, look }) => {
        const [first] = piece;
        if (first === undefined) return [];
        const { from, to, height } = first;
        const element = document.createElement("span");
        element.textContent = piece.map((letter) => letter.text).join("");
        Object.assign(element.style, {
          left: `${to.x}px`,
          top: `${to.y}px`,
          lineHeight: `${height}px`,
          ...look,
        });
        stage.append(element);
        return element.animate(
          [
            {
              translate: `${from.x - to.x}px ${from.y - to.y}px`,
              opacity: from.ink,
            },
            { translate: "0px 0px", opacity: to.ink },
          ],
          timing,
        );
      });

    // What stands around the text glides along with its end; in running text it could be pushed into another line.
    const inLine = getComputedStyle(root).display === "inline";
    const wider = inLine ? 0 : before.width - after.width;
    const higher = inLine ? 0 : before.height - after.height;
    const cut = before.cut || after.cut;
    const clock = root.animate(
      {
        ...(!isSame(wider, 0) && {
          marginInlineEnd: [`${wider}px`, "0px"],
        }),
        ...(!isSame(higher, 0) && {
          marginBlockEnd: [`${higher}px`, "0px"],
        }),
      },
      { ...timing, composite: "add" },
    );
    // A title that has room for both texts must neither cut off the letters that go nor
    // give way to the room that is still that of the old text.
    if (!cut)
      animations.push(
        root.animate(
          {
            overflow: ["visible", "visible"],
            flexShrink: ["0", "0"],
            maxWidth: ["none", "none"],
          },
          timing,
        ),
      );

    // Safari seeks a highlight in text that cannot be marked in the next text that can, and hides that one instead.
    text.classList.add("ui-content");
    const ranges: Range[] = [];
    let place = 0;
    for (const letter of passage.letters) {
      if (now !== undefined && moves(letter)) {
        const range = document.createRange();
        range.setStart(now, place);
        range.setEnd(now, place + letter.text.length);
        covered.add(range);
        ranges.push(range);
      }
      place += letter.text.length;
    }

    running = {
      passage,
      clock,
      animations: [...animations, clock],
      ranges,
      cut,
      color: after.color,
      weight: after.weight,
      room: (share) => ({
        width: after.width + wider * (1 - share),
        height: after.height + higher * (1 - share),
      }),
    };
    clock.onfinish = end;
  };

  const arrive = (before: SeenText) => {
    const { left, top } = stage.getBoundingClientRect();
    pass({
      ...before,
      passage: movedBy(before.left - left, before.top - top, before.passage),
    });
  };

  return { seen, pass, arrive, end };
}
