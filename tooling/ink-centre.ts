// Runs in the page: names the lines whose letters do not share the middle of the mark beside them.
export function offCentre(sample: string): string[] {
  const allowed = 0.75;
  const pen = document.createElement("canvas").getContext("2d");
  if (pen === null) return [];

  const shownTexts = (lines: Element) => {
    const room = lines.getBoundingClientRect();
    const walker = document.createTreeWalker(lines, NodeFilter.SHOW_TEXT);
    const found: { readonly parent: Element; readonly boxes: DOMRect[] }[] = [];
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (parent === null || parent.closest(".ui-spoken") !== null) continue;
      if (getComputedStyle(parent).position === "fixed") continue;
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      const boxes = [...range.getClientRects()].filter(
        ({ width, top }) => width > 0 && top < room.bottom,
      );
      if (boxes.length > 0) found.push({ parent, boxes });
    }
    return found;
  };
  const measured = (parent: Element) => {
    const { fontWeight, fontSize, fontFamily } = getComputedStyle(parent);
    pen.font = `${fontWeight} ${fontSize} ${fontFamily}`;
    return pen.measureText(sample);
  };

  return [...document.querySelectorAll(".ui-ink-box")].flatMap((lines) => {
    const mark = lines.previousElementSibling?.getBoundingClientRect();
    const texts = shownTexts(lines);
    const first = texts[0];
    const last = texts.at(-1);
    const top = first?.boxes[0]?.top;
    const bottom = last?.boxes.at(-1)?.bottom;
    // A last line without words, such as a bar, says nothing about letters.
    if (last && !lines.lastElementChild?.contains(last.parent)) return [];
    if (!mark?.height || !first || !last || !top || !bottom) return [];
    const over = measured(first.parent);
    const inkTop =
      top + over.fontBoundingBoxAscent - over.actualBoundingBoxAscent;
    const under = measured(last.parent);
    const inkBottom =
      bottom - under.fontBoundingBoxDescent + under.actualBoundingBoxDescent;
    const off = (inkTop + inkBottom - mark.top - mark.bottom) / 2;
    return Math.abs(off) > allowed
      ? [
          `${lines.textContent}: ${off.toFixed(2)} px off the middle of its mark`,
        ]
      : [];
  });
}
