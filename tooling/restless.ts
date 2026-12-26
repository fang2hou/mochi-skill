// Runs in the page: names what changes its attributes in every frame while nobody does anything, such as a part that
// measures itself, changes by it and measures again. A voice or a text that arrives leaves some frames alone. The tiles
// of the opening page load only when they are near, so each of them is gone to first.
export async function restless(frames: number): Promise<string[]> {
  const frame = () => new Promise(requestAnimationFrame);
  for (const tile of document.querySelectorAll(".pv-tile")) {
    tile.scrollIntoView({ block: "center" });
    await frame();
    await frame();
  }
  const deadline = performance.now() + 5000;
  while (
    document.querySelector(".pv-tile [data-skeleton]") !== null &&
    performance.now() < deadline
  )
    await frame();
  await frame();
  await frame();

  const changed = new Map<Element, number>();
  let records: MutationRecord[] = [];
  const observer = new MutationObserver((found) => {
    records.push(...found);
  });
  observer.observe(document.body, { attributes: true, subtree: true });
  for (let count = 0; count < frames; count += 1) {
    await frame();
    const targets = new Set(records.map(({ target }) => target));
    records = [];
    for (const target of targets)
      if (target instanceof Element)
        changed.set(target, (changed.get(target) ?? 0) + 1);
  }
  observer.disconnect();
  const often = (element: Element | null) =>
    element !== null && (changed.get(element) ?? 0) >= frames - 1;
  return [...changed.keys()]
    .filter((element) => often(element) && !often(element.parentElement))
    .map(
      (element) =>
        `${element.tagName.toLowerCase()} "${element.getAttribute("class") ?? ""}" changes by itself in every frame`,
    );
}
