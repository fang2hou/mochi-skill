export interface Place {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

const sides = ["left", "top", "width", "height"] as const;

const same = (a: Place | undefined, b: Place) =>
  a !== undefined && sides.every((side) => a[side] === b[side]);

// What may be there only once in a page, or would be found twice.
const single = ["id", "name", "for", "autofocus", "data-testid"];

function withoutSingles(element: Element): Element {
  for (const name of single) element.removeAttribute(name);
  return element;
}

function dress(copy: HTMLElement, item: HTMLElement, place: Place | undefined) {
  for (const name of copy.getAttributeNames())
    if (!item.hasAttribute(name)) copy.removeAttribute(name);
  for (const { name, value } of item.attributes)
    if (!single.includes(name) && copy.getAttribute(name) !== value)
      copy.setAttribute(name, value);
  if (place === undefined) return;
  const { style } = copy;
  style.position = "absolute";
  style.margin = "0";
  for (const side of sides) style[side] = `${place[side]}px`;
}

// The items of a track once more, for the ground that slides over them: each letter and icon is there in its own ink
// and in that of the ground, so none is ever painted with two.
export class GroundCopy {
  readonly #row: HTMLElement;
  readonly #copies = new Map<HTMLElement, HTMLElement>();
  #places: ReadonlyMap<HTMLElement, Place> = new Map();

  constructor(row: HTMLElement) {
    this.#row = row;
  }

  #fill(item: HTMLElement) {
    const { childNodes } = item.cloneNode(true);
    for (const node of childNodes)
      if (node instanceof Element)
        for (const each of [node, ...node.querySelectorAll("*")])
          withoutSingles(each);
    this.#copies.get(item)?.replaceChildren(...childNodes);
  }

  #dress(item: HTMLElement) {
    const copy = this.#copies.get(item);
    if (copy) dress(copy, item, this.#places.get(item));
  }

  lay(places: ReadonlyMap<HTMLElement, Place>) {
    const before = this.#places;
    this.#places = places;
    for (const [item, copy] of this.#copies)
      if (!places.has(item)) {
        copy.remove();
        this.#copies.delete(item);
      }
    for (const [item, place] of places) {
      const known = this.#copies.has(item);
      if (!known) {
        const copy = withoutSingles(item.cloneNode(false) as Element);
        this.#copies.set(item, copy as HTMLElement);
        this.#row.append(copy);
        this.#fill(item);
      }
      if (!known || !same(before.get(item), place)) this.#dress(item);
    }
  }

  follow(records: readonly MutationRecord[]) {
    const items = [...this.#copies.keys()];
    const filled = new Set<HTMLElement>();
    for (const { target, type } of records) {
      const item = items.find((each) => each.contains(target));
      if (item === undefined || filled.has(item)) continue;
      if (type === "attributes" && target === item) this.#dress(item);
      else {
        filled.add(item);
        this.#fill(item);
      }
    }
  }

  clear() {
    this.#row.replaceChildren();
    this.#copies.clear();
  }
}
