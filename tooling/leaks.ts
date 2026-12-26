// Runs in the page, after every tile of the opening page has loaded. What a tile shows stays in it: no popup of an
// example stands in the page, none has taken the focus and none holds the scrolling.
export function leaksOfTiles(): readonly string[] {
  const problems = [
    ...document.querySelectorAll("body > [data-base-ui-portal]"),
  ].map(
    (portal) =>
      `A popup stands outside the tiles: ${portal.textContent?.trim().slice(0, 40) || portal.firstElementChild?.className || "an empty one"}`,
  );
  if (document.activeElement !== document.body)
    problems.push(
      `Something took the focus: ${document.activeElement?.className}`,
    );
  if (document.documentElement.hasAttribute("data-base-ui-scroll-locked"))
    problems.push("Something holds the scrolling of the page");
  return problems;
}
