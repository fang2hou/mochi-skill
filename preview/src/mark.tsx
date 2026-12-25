import { mark, markSize } from "../../tooling/brand";

interface MarkProps {
  readonly size: number;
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
      {mark.map(({ token, path }) => (
        <path key={token} d={path} style={{ fill: `var(${token})` }} />
      ))}
    </svg>
  );
}
