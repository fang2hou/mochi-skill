import type { KeyboardEvent } from "react";
import { isComposing } from "./is-composing";

// Enter alone sends. With Shift or Alt it breaks the line, and the Enter that confirms Japanese, Chinese or Korean
// input belongs to the input method.
export const sendsMessage = (event: KeyboardEvent): boolean =>
  event.key === "Enter" &&
  !event.shiftKey &&
  !event.altKey &&
  !isComposing(event);
