import { Fragment } from "react";
import { useLanguage } from "./language";
import { clausesOf, piecesOf } from "./word-joints";
import "./jointed-text.css";

interface JointedTextProps {
  readonly text: string;
}

// A short text in balanced lines. It breaks between its clauses first and then between its words alone, also where the
// browser does not know them.
export function JointedText({ text }: JointedTextProps) {
  const language = useLanguage();
  return (
    <span className="pv-jointed">
      {clausesOf(text).map((clause, place) => (
        <span key={place} className="pv-jointed__clause">
          {piecesOf(clause, language).map((piece, index) => (
            <Fragment key={index}>
              {index > 0 && <wbr />}
              {piece}
            </Fragment>
          ))}
        </span>
      ))}
    </span>
  );
}
