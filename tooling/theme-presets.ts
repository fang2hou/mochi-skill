import {
  type Decisions,
  type Hand,
  inkAndGold,
} from "../skill/scripts/theme-colours";

export const presetNames = [
  "ink",
  "technology",
  "strawberry",
  "matcha",
  "sesame",
] as const;

export type PresetName = (typeof presetNames)[number];

export interface Preset {
  readonly title: string;
  readonly about: string;
  readonly decisions: Decisions;
  // The colours of tokens.css themselves: a page has them without a sheet, and needs one only beside other themes.
  readonly asTheyCome?: true;
  // What the eye has corrected after the calculation. The pairs are measured with it.
  readonly hand?: Hand;
}

export const presets: Readonly<Record<PresetName, Preset>> = {
  ink: {
    title: "Ink and gold",
    about: "Sepia ink on warm paper, and gold for the next thing to look at.",
    decisions: inkAndGold,
    asTheyCome: true,
  },
  technology: {
    title: "Technology",
    about: "Clear blue on cool white.",
    decisions: { main: "#1a56c4", highlight: "#a9d8f5", warmth: -0.7 },
  },
  strawberry: {
    title: "Strawberry",
    about: "Strawberry red on white, and blush for what is selected.",
    decisions: { main: "#d02a47", highlight: "#ffc0c4", warmth: 0.8 },
  },
  matcha: {
    title: "Matcha",
    about: "Deep tea green on cream, and young leaves for what is selected.",
    decisions: { main: "#4a6a24", highlight: "#cbdc97", warmth: 0.9 },
  },
  sesame: {
    title: "Black sesame",
    about: "Black and white with a breath of warmth.",
    decisions: { main: "#262524", highlight: "#cbc8c3", warmth: 0.3 },
  },
};
