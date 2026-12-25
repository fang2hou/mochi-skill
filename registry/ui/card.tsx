import type { ComponentProps, ReactNode } from "react";
import { classes, type PartProps, usePart } from "./part";
import { Surface, type SurfaceProps } from "./surface";
import "./card.css";

export interface CardProps extends Omit<SurfaceProps, "radius"> {
  readonly size?: "regular" | "large";
}

export function Card({
  size = "regular",
  className,
  render = <section />,
  ...rest
}: CardProps) {
  return (
    <Surface
      render={render}
      radius={size === "large" ? "dialog" : "card"}
      className={classes(
        "ui-card",
        size === "large" && "ui-card--large",
        className,
      )}
      {...rest}
    />
  );
}

export function CardHeader(props: PartProps<"div">) {
  return usePart("header", "ui-card__header", props);
}

interface CardTitleProps extends PartProps<"div"> {
  // Beside the title, such as a badge or a count; it stays whole while the title truncates.
  readonly trailing?: ReactNode;
}

export function CardTitle({ trailing, ...rest }: CardTitleProps) {
  const title = usePart("h2", "ui-card__title", rest);
  if (trailing === undefined) return title;
  return (
    <div className="ui-card__title-row">
      {title}
      {trailing}
    </div>
  );
}

export function CardDescription(props: PartProps<"div">) {
  return usePart("p", "ui-card__description", props);
}

export function CardActions(props: PartProps<"div">) {
  return usePart("div", "ui-card__actions", props);
}

export function CardFooter({ className, ...rest }: ComponentProps<"footer">) {
  return <footer className={classes("ui-card__footer", className)} {...rest} />;
}
