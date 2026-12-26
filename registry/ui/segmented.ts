import { classes } from "./part";
import { pressClass } from "./press";
import "./segmented.css";

export type SegmentedSize = "large" | "regular" | "compact";

export interface SegmentedLook {
  readonly size?: SegmentedSize;
  // Takes the whole width; otherwise the row is as wide as its items need, all of them equally wide.
  readonly fill?: boolean;
  readonly className?: string;
}

// The track and the items that segmented controls and tabs share, also for a skeleton that stands in for one.
export const segmentedClass = ({
  size = "regular",
  fill = false,
  className,
}: SegmentedLook) =>
  classes(
    "ui-segmented ui-holder ui-chrome",
    `ui-segmented--${size}`,
    fill && "ui-segmented--fill",
    className,
  );

export const segmentClass = (className?: string) =>
  classes("ui-segmented__item ui-hover-fade", pressClass, className);
