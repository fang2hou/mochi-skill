import { brand, mark, markSize, wordmark } from "../../tooling/brand";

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
      {mark.map(({ token, path, line }) => (
        <path
          key={token}
          d={path}
          strokeWidth={line}
          strokeLinecap="round"
          style={
            line === undefined
              ? { fill: `var(${token})` }
              : { fill: "none", stroke: `var(${token})` }
          }
        />
      ))}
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
