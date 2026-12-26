import { Fragment } from "react";
import { useLanguage } from "./language";
import { piecesOf } from "./word-joints";
import "./jointed-text.css";

interface JointedTextProps {
  readonly text: string;
}

// A short text that breaks between its words alone, also where the browser does not know them.
export function JointedText({ text }: JointedTextProps) {
  const language = useLanguage();
  return (
    <span className="pv-jointed">
      {piecesOf(text, language).map((piece, index) => (
        <Fragment key={index}>
          {index > 0 && <wbr />}
          {piece}
        </Fragment>
      ))}
    </span>
  );
}
