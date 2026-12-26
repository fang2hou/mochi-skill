import { Check, X } from "lucide-react";
import { Children, type ReactNode } from "react";
import { Icon } from "../../registry/ui/icon";
import { useTexts } from "./language";
import { frameTexts } from "./texts";
import "./example.css";
import "./compare.css";

interface DemoCompareProps {
  // `DemoDo` and `DemoDont` in turn. Every two of them share a frame.
  readonly children: ReactNode;
}

export function DemoCompare({ children }: DemoCompareProps) {
  const halves = Children.toArray(children);
  const pairs = halves.flatMap((half, index) =>
    index % 2 === 0 ? [[half, halves[index + 1]]] : [],
  );
  return (
    <div className="pv-compare">
      {pairs.map((pair, index) => (
        <div key={index} className="pv-example__frame pv-pair ui-lined">
          {pair}
        </div>
      ))}
    </div>
  );
}

interface DemoVerdictProps {
  // One sentence that says why.
  readonly note: string;
  readonly children: ReactNode;
}

export function DemoDo({ note, children }: DemoVerdictProps) {
  const t = useTexts(frameTexts);
  return (
    <figure className="pv-verdict">
      <div className="pv-example__stage">{children}</div>
      <figcaption>
        <span className="pv-verdict__word ui-chrome">
          <Icon icon={Check} size={14} />
          {t.doThis}
        </span>
        <p>{note}</p>
      </figcaption>
    </figure>
  );
}

export function DemoDont({ note, children }: DemoVerdictProps) {
  const t = useTexts(frameTexts);
  return (
    <figure className="pv-verdict" data-wrong>
      <div className="pv-example__stage">{children}</div>
      <figcaption>
        <span className="pv-verdict__word ui-chrome">
          <Icon icon={X} size={14} />
          {t.notThis}
        </span>
        <p>{note}</p>
      </figcaption>
    </figure>
  );
}
