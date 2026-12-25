"use client";

import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { ComponentProps } from "react";
import { initialsOf } from "./avatar-initials";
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
  return (
    <BaseAvatar.Root
      role={name === undefined ? undefined : "img"}
      aria-label={name}
      {...rest}
      className={classes(
        "ui-avatar",
        `ui-avatar--${size}`,
        `ui-avatar--${tone}`,
        className,
      )}
    >
      {children ?? (
        <>
          {src !== undefined && <AvatarImage src={src} alt="" />}
          <AvatarFallback>{initialsOf(name ?? "")}</AvatarFallback>
        </>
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
