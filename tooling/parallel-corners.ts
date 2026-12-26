// Runs in the page: names the controls close to a round corner whose own corner is not parallel to it.
export function unparallelCorners(): string[] {
  const allowed = 2.5;
  // Further in than any control of a holder, a corner belongs to the control alone.
  const near = 8;
  const pieces =
    ":is(.ui-press, .ui-touch, .ui-holder, .ui-selection-thumb):not([role='radio'], [role='checkbox'], [role='switch'])";
  const corners = [
    ["left", "top", "borderTopLeftRadius"],
    ["right", "top", "borderTopRightRadius"],
    ["right", "bottom", "borderBottomRightRadius"],
    ["left", "bottom", "borderBottomLeftRadius"],
  ] as const;
  const shown = { opacityProperty: true, visibilityProperty: true };
  const growth = Number.parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(
      "--squircle-offset",
    ),
  );

  const isSeen = (colour: string) =>
    colour !== "transparent" && !/[,/] 0\)$/.test(colour);
  const measured = (element: Element) => {
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    const most = Math.min(box.width, box.height) / 2;
    return {
      box,
      most,
      radii: corners.map(([, , name]) =>
        Math.min(Number.parseFloat(style[name]), most),
      ),
      pressed: style.cursor === "pointer",
      painted:
        isSeen(style.backgroundColor) ||
        style.boxShadow !== "none" ||
        (Number.parseFloat(style.borderTopWidth) > 0 &&
          isSeen(style.borderTopColor)),
    };
  };
  const known = new Map<Element, ReturnType<typeof measured>>();
  const measure = (element: Element) => {
    const drawn = known.get(element) ?? measured(element);
    known.set(element, drawn);
    return drawn;
  };
  const holderOf = (element: Element) => {
    for (let at = element.parentElement; at; at = at.parentElement) {
      const drawn = measure(at);
      if (drawn.painted && drawn.radii.some((radius) => radius > 0))
        return { at, ...drawn };
    }
    return undefined;
  };

  const found = [...document.querySelectorAll(pieces)].flatMap((piece) => {
    // What is not shown yet may be drawn smaller than it will be.
    if (!piece.checkVisibility(shown)) return [];
    const inner = measure(piece);
    const outer = holderOf(piece);
    if (outer === undefined || !(inner.painted || inner.pressed)) return [];
    return corners.flatMap(([side, edge], index) => {
      const radius = inner.radii[index] ?? 0;
      const around = outer.radii[index] ?? 0;
      const across = Math.abs(inner.box[side] - outer.box[side]);
      const along = Math.abs(inner.box[edge] - outer.box[edge]);
      if (radius === 0 || around === 0) return [];
      if (Math.max(across, along) > near || Math.abs(across - along) > 1)
        return [];
      const distance = (across + along) / 2;
      const parallel = Math.max(0, around - distance * growth);
      // No corner is rounder than half the height of its box.
      const wanted = Math.min(parallel, inner.most);
      return Math.abs(radius - wanted) > allowed
        ? [
            `.${piece.classList.value} in .${outer.at.classList.value}: a corner of ${radius.toFixed(1)} px, parallel is ${wanted.toFixed(1)} px`,
          ]
        : [];
    });
  });
  return [...new Set(found)];
}
