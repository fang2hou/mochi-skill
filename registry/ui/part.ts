"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ReactElement } from "react";

export type PartProps<Tag extends "a" | "button" | "div" | "li" | "span"> =
  useRender.ComponentProps<Tag>;

export const classes = (
  ...names: readonly (string | false | undefined)[]
): string => names.filter(Boolean).join(" ");

// An element with a class of ours that can be drawn as another one through `render`.
export function usePart(
  tag: keyof React.JSX.IntrinsicElements,
  name: string,
  {
    render,
    className,
    ...rest
  }: {
    readonly render?: useRender.RenderProp | undefined;
    readonly className?: string | undefined;
  },
): ReactElement {
  return useRender({
    defaultTagName: tag,
    render,
    props: { ...rest, className: classes(name, className) },
  });
}
