// One part of an answer to a new size. The first step only reads, the one it hands on only writes, and so in turn.
export type Step = () => Step | undefined;

// Takes the same step of all before the next one, so the page is laid out once for all of them and not once for each.
export function together(steps: Iterable<Step>): void {
  let now = [...steps];
  while (now.length > 0)
    now = now.flatMap((step) => {
      try {
        return step() ?? [];
      } catch (error) {
        reportError(error);
        return [];
      }
    });
}

export interface SizeWatch {
  readonly observe: (element: Element) => void;
  readonly disconnect: () => void;
}

const answers = new Map<Element, Set<Step>>();
let observer: ResizeObserver | undefined;

// Like a `ResizeObserver` of its own, but all parts of a page answer together, before the next paint.
export function watchSize(answer: Step): SizeWatch {
  observer ??= new ResizeObserver((entries) =>
    together(
      new Set(
        entries.flatMap(({ target }) => [...(answers.get(target) ?? [])]),
      ),
    ),
  );
  const shared = observer;
  const own = new Set<Element>();
  return {
    observe: (element) => {
      own.add(element);
      answers.set(element, (answers.get(element) ?? new Set()).add(answer));
      shared.observe(element);
    },
    disconnect: () => {
      for (const element of own) {
        const asked = answers.get(element);
        asked?.delete(answer);
        if (asked?.size !== 0) continue;
        answers.delete(element);
        shared.unobserve(element);
      }
      own.clear();
    },
  };
}
