declare module "virtual:preview-index" {
  export interface DemoEntry {
    readonly name: string;
    readonly title: {
      readonly ja: string;
      readonly zh: string;
      readonly en: string;
    };
    readonly group: string;
    readonly order: number;
    // Its samples are examples in frames, each with its code.
    readonly inFrames: boolean;
  }
  export interface ItemEntry {
    readonly name: string;
    readonly title: string;
    readonly packages: readonly string[];
    readonly items: readonly string[];
    readonly files: readonly string[];
  }
  export const demos: readonly DemoEntry[];
  export const items: readonly ItemEntry[];
}

declare module "virtual:preview-parts" {
  export const parts: Readonly<
    Record<string, readonly import("./part-entry").PartEntry[]>
  >;
}
