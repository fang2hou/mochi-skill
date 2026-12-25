import {
  brand,
  mark,
  markSize,
  wordmark,
  wordmarkAlone,
  type Piece,
} from "../../tooling/brand";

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

interface WordmarkProps {
  // Without the mark beside it.
  readonly alone?: boolean;
}

export function Wordmark({ alone = false }: WordmarkProps) {
  const { width, height, pieces } = alone ? wordmarkAlone : wordmark;
  return (
    <svg
      className="pv-wordmark"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={brand.name}
    >
      <Pieces pieces={pieces} />
    </svg>
  );
}
