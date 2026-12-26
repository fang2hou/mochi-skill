import { classes, type PartProps, usePart } from "./part";
import "./shimmer-text.css";

export interface ShimmerTextProps extends PartProps<"span"> {
  // Once it is over, the light fades where it is and the words stand as they are.
  readonly active?: boolean;
}

export function ShimmerText({ active = true, ...rest }: ShimmerTextProps) {
  const props = { ...rest, "data-active": active || undefined };
  return usePart(
    "span",
    classes("ui-shimmer-text", active && "ui-chrome"),
    props,
  );
}
