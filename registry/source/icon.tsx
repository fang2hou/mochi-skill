import type { LucideIcon } from "lucide-react";

export type IconSize = 14 | 16 | 20 | 24;

const strokeBySize: Record<IconSize, number> = {
  14: 1.5,
  16: 1.5,
  20: 1.75,
  24: 2,
};

interface IconProps {
  readonly icon: LucideIcon;
  readonly size?: IconSize;
  readonly opticalScale?: number;
}

export function Icon({ icon: Glyph, size = 16, opticalScale = 1 }: IconProps) {
  return (
    <Glyph
      aria-hidden
      size={size}
      strokeWidth={strokeBySize[size]}
      absoluteStrokeWidth
      style={opticalScale === 1 ? undefined : { scale: opticalScale }}
      className="icon"
    />
  );
}

export function PauseGlyph({ size = 20 }: { readonly size?: IconSize }) {
  return (
    <svg
      aria-hidden
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={(strokeBySize[size] * 24) / size}
      strokeLinecap="round"
    >
      <path d="M8.5 4 L8.5 20 M15.5 4 L15.5 20" />
    </svg>
  );
}

export function StopGlyph() {
  return (
    <svg
      aria-hidden
      className="icon"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="3.6" />
    </svg>
  );
}
