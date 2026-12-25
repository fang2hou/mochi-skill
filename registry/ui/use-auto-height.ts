"use client";

import { type RefObject, useLayoutEffect } from "react";

export function useAutoHeight(
  field: RefObject<HTMLTextAreaElement | null>,
  value: string,
  // What else can break its lines anew, such as the language of the text.
  wrapping = "",
): void {
  useLayoutEffect(() => {
    const element = field.current;
    if (element === null) return;
    element.style.height = "auto";
    element.style.height = `${element.scrollHeight}px`;
  }, [field, value, wrapping]);
}
