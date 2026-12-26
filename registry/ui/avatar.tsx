"use client";

import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { useState, type ComponentProps } from "react";
import { needsTag, shortNameOf } from "./avatar-initials";
import { classes } from "./part";
import "./avatar.css";

export type AvatarSize = "tiny" | "compact" | "small" | "regular" | "large";
export type AvatarTone =
  "neutral" | "accent" | "success" | "warning" | "danger" | "ai";

export interface AvatarProps extends Omit<BaseAvatar.Root.Props, "className"> {
  readonly className?: string;
  readonly name?: string;
  readonly src?: string;
  readonly size?: AvatarSize;
  readonly tone?: AvatarTone;
}

export function Avatar({
  name,
  src,
  size = "regular",
  tone = "neutral",
  className,
  children,
  ...rest
}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const written = typeof children === "string";
  const text = written ? children : shortNameOf(name ?? "");
  const pictured = !written && src !== undefined && !failed;
  const tag = (written || children == null) && needsTag(text);
  return (
    <BaseAvatar.Root
      role={name === undefined ? undefined : "img"}
      aria-label={name}
      data-letters={
        tag && !pictured ? Math.min([...text].length, 4) : undefined
      }
      {...rest}
      className={classes(
        "ui-avatar ui-chrome",
        `ui-avatar--${size}`,
        `ui-avatar--${tone}`,
        tag && !pictured && "ui-avatar--tag",
        className,
      )}
    >
      {written ? (
        <AvatarFallback>{text}</AvatarFallback>
      ) : (
        (children ?? (
          <>
            {src !== undefined && (
              <AvatarImage
                src={src}
                alt=""
                onLoadingStatusChange={(status) =>
                  setFailed(status === "error")
                }
              />
            )}
            {/* A name would be cut in the square that waits for its picture. */}
            {tag && pictured ? null : <AvatarFallback>{text}</AvatarFallback>}
          </>
        ))
      )}
    </BaseAvatar.Root>
  );
}

export function AvatarImage({
  className,
  ...rest
}: Omit<BaseAvatar.Image.Props, "className"> & {
  readonly className?: string;
}) {
  return (
    <BaseAvatar.Image
      {...rest}
      className={classes("ui-avatar__image", className)}
    />
  );
}

export function AvatarFallback({
  className,
  ...rest
}: Omit<BaseAvatar.Fallback.Props, "className"> & {
  readonly className?: string;
}) {
  return (
    <BaseAvatar.Fallback
      {...rest}
      className={classes("ui-avatar__fallback", className)}
    />
  );
}

export function AvatarGroup({ className, ...rest }: ComponentProps<"span">) {
  return (
    <span
      role="group"
      {...rest}
      className={classes("ui-avatar-group", className)}
    />
  );
}
