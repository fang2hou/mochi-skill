import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import "./icon.css";

export type IconSize = 12 | 14 | 16 | 20 | 24;

const strokeBySize: Record<IconSize, number> = {
  12: 1.5,
  14: 1.5,
  16: 1.5,
  20: 1.75,
  24: 2,
};

const classes = (className: string | undefined) =>
  className === undefined ? "ui-icon" : `ui-icon ${className}`;

interface IconProps {
  readonly icon: LucideIcon;
  readonly size?: IconSize;
  readonly opticalScale?: number;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export function Icon({
  icon: Glyph,
  size = 16,
  opticalScale = 1,
  className,
  style,
}: IconProps) {
  return (
    <Glyph
      aria-hidden
      size={size}
      strokeWidth={strokeBySize[size]}
      absoluteStrokeWidth
      style={opticalScale === 1 ? style : { scale: opticalScale, ...style }}
      className={classes(className)}
    />
  );
}

interface GlyphProps {
  readonly size?: IconSize;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export function PauseGlyph({ size = 20, className, style }: GlyphProps) {
  return (
    <svg
      aria-hidden
      className={classes(className)}
      style={style}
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

export function StopGlyph({ size = 20, className, style }: GlyphProps) {
  return (
    <svg
      aria-hidden
      className={classes(className)}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="3.6" />
    </svg>
  );
}
