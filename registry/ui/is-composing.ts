import type { KeyboardEvent } from "react";

// True while an input method is converting. Safari ends the composition before the key that confirms it arrives, and
// only its key code still tells.
export const isComposing = (event: KeyboardEvent) =>
  event.nativeEvent.isComposing || event.keyCode === 229;
