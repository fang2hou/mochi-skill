import { classes, type PartProps, usePart } from "./part";
import "./surface.css";

export type SurfaceTone =
  | "surface"
  | "subtle"
  | "sunken"
  | "accent"
  | "ai"
  | "success"
  | "warning"
  | "danger";
export type SurfaceRadius = "control" | "section" | "card" | "dialog" | "sheet";

export interface SurfaceProps extends PartProps<"div"> {
  readonly tone?: SurfaceTone;
  readonly radius?: SurfaceRadius;
  readonly outlined?: boolean;
}

// A painted area with squircle corners. It tells the scroll areas in it which colour to fade into.
export function Surface({
  tone = "surface",
  radius = "card",
  outlined = false,
  ...rest
}: SurfaceProps) {
  const attributes = {
    "data-tone": tone,
    "data-radius": radius,
    "data-outlined": outlined ? "" : undefined,
  };
  return usePart("div", classes("ui-surface-area", outlined && "ui-lined"), {
    ...attributes,
    ...rest,
  });
}
