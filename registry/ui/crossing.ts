// What is seen at a moment of the way from one state to another. Everything that crosses in one place starts together
// from what is seen and ends together, so the shares add up to the same whole on the way, however many there are and
// whenever another one is sent for: no frame is lighter, darker or empty.
export const between = (from: number, to: number, share: number): number =>
  from + (to - from) * share;
