// Runs in the page, on the opening page, while an agent goes from one step to the next. Only the rows whose state changes
// may be touched, and a letter that is covered while another passes it must lie in text that can be marked: Safari takes a
// highlight anywhere else for the next text that can, and hides that one.
export async function restlessSteps(patienceMs: number): Promise<string[]> {
  const run = document.querySelector('[data-piece="run"]');
  const rows = [...(run?.querySelectorAll(".ui-run-steps__step") ?? [])];
  const stateOf = (row: Element) =>
    row.querySelector("[data-state]")?.getAttribute("data-state");
  const before = rows.map(stateOf);
  const touched = new Set<Element>();
  const observer = new MutationObserver((records) => {
    for (const { target } of records)
      for (const row of rows) if (row.contains(target)) touched.add(row);
  });
  for (const row of rows)
    observer.observe(row, {
      attributes: true,
      characterData: true,
      childList: true,
      subtree: true,
    });
  run?.scrollIntoView({ block: "center", behavior: "instant" });

  const covered = () => [...(CSS.highlights.get("ui-changing-text") ?? [])];
  const deadline = performance.now() + patienceMs;
  while (covered().length === 0 && performance.now() < deadline)
    await new Promise(requestAnimationFrame);
  observer.disconnect();
  if (covered().length === 0) return ["No step of the run changes"];
  const problems = rows
    .filter((row, at) => touched.has(row) && stateOf(row) === before[at])
    .map((row) => `A step that does not change is touched: ${row.textContent}`);
  for (const { startContainer } of covered()) {
    const text = startContainer.parentElement;
    if (
      text !== null &&
      getComputedStyle(text).getPropertyValue("-webkit-user-select") === "none"
    )
      problems.push(
        `A letter is covered where Safari hides another text: ${text.textContent}`,
      );
  }
  return problems;
}
