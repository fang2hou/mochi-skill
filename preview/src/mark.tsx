import {
  brand,
  mark,
  markSize,
  wordmark,
  type Piece,
} from "../../tooling/brand";
import "./mark.css";

function Pieces({ pieces }: { readonly pieces: readonly Piece[] }) {
  return pieces.map(({ token, path }) => (
    <path key={path} d={path} style={{ fill: `var(${token})` }} />
  ));
}

interface MarkProps {
  readonly size?: number;
}

export function Mark({ size }: MarkProps) {
  return (
    <svg
      className="pv-mark"
      width={size}
      height={size}
      viewBox={`0 0 ${markSize} ${markSize}`}
      aria-hidden
    >
      <Pieces pieces={mark} />
    </svg>
  );
}

export function Wordmark() {
  return (
    <svg
      className="pv-wordmark"
      viewBox={`0 0 ${wordmark.width} ${wordmark.height}`}
      role="img"
      aria-label={brand.name}
    >
      <path d={wordmark.path} />
    </svg>
  );
}
