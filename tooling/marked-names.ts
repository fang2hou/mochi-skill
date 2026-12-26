// Runs in the page. An element named as a name (`ui-…__label`, `__heading`, `__legend`, `__count`, `__unit`) is
// interface and cannot be marked; a figure and its name are one fact and can. A field can be written in wherever it is.
export function markedNames(): readonly string[] {
  const names = /^ui-[\w-]+__(?:label|heading|legend|count|unit)$/;
  const facts = /^ui-(?:stat-tile|meter|progress)__/;
  const markable = (element: Element) =>
    getComputedStyle(element).getPropertyValue("-webkit-user-select") !==
    "none";
  const problems = new Set<string>();
  for (const element of document.querySelectorAll("[class*='ui-']"))
    for (const name of element.classList)
      if (names.test(name) && !facts.test(name) && markable(element))
        problems.add(
          `.${name} is a name and can be marked; it needs ui-chrome, on itself or around it`,
        );
  for (const field of document.querySelectorAll("input, textarea"))
    if (!markable(field))
      problems.add(`A field cannot be marked: ${field.className}`);
  return [...problems];
}
