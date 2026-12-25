declare module "virtual:preview-index" {
  export interface DemoEntry {
    readonly name: string;
    readonly title: string;
    readonly group: string;
    readonly order: number;
  }
  export interface ItemEntry {
    readonly name: string;
    readonly title: string;
    readonly packages: readonly string[];
    readonly items: readonly string[];
    readonly files: readonly string[];
  }
  export interface ThemeEntry {
    readonly name: string;
    readonly css: string;
  }
  export const repository: string;
  export const groups: readonly string[];
  export const demos: readonly DemoEntry[];
  export const items: readonly ItemEntry[];
  export const themes: readonly ThemeEntry[];
}
