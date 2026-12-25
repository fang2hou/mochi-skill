export interface Box {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

// An element around the control that cuts off what goes over its edge.
export interface Rim {
  readonly box: Box;
  readonly cutsX: boolean;
  readonly cutsY: boolean;
  readonly scrollsX: boolean;
  readonly scrollsY: boolean;
}

export interface LightRoom extends Box {
  // An edge the light may cross lies within its reach, so it would be cut off for no reason the eye can see.
  readonly short: boolean;
}

// Half a pixel of rounding is no overlap.
const touch = 0.5;

// How far a light may shine on each side of a control. An edge where content scrolls out of sight, or one that cuts
// the control itself, holds the light back; an edge the control merely stands at does not.
export function lightRoom(
  control: Box,
  rims: readonly Rim[],
  reach: number,
): LightRoom {
  let short = false;
  const room = (distance: (box: Box) => number, axis: "X" | "Y") => {
    let least = reach;
    for (const rim of rims) {
      if (!rim[`cuts${axis}`]) continue;
      const far = distance(rim.box);
      if (rim[`scrolls${axis}`] || far < -touch) least = Math.min(least, far);
      else if (far < reach) short = true;
    }
    return least;
  };
  const left = room((box) => control.left - box.left, "X");
  const right = room((box) => box.right - control.right, "X");
  const top = room((box) => control.top - box.top, "Y");
  const bottom = room((box) => box.bottom - control.bottom, "Y");
  return { left, top, right, bottom, short };
}
