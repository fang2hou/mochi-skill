import type { Decisions } from "../../skill/scripts/theme-colours";

// A main colour and a highlight that go well together, to begin one's own theme with.
export const pairings = {
  yuzu: { main: "#2f5a4c", highlight: "#f4dc62", warmth: 0.8 },
  indigo: { main: "#27466b", highlight: "#f3cf9a", warmth: 0.6 },
  sakura: { main: "#4d3a49", highlight: "#f7c3d2", warmth: 0.6 },
  hojicha: { main: "#7a4726", highlight: "#ecd0a8", warmth: 1 },
  azuki: { main: "#7c2f3c", highlight: "#e9cfd0", warmth: 0.9 },
} as const satisfies Readonly<Record<string, Required<Decisions>>>;

export type PairingName = keyof typeof pairings;

export const pairingNames = Object.keys(pairings) as readonly PairingName[];
