export interface PropEntry {
  readonly name: string;
  readonly type: string;
  readonly required: boolean;
  readonly fallback?: string;
}

export interface PartEntry {
  readonly name: string;
  readonly props: readonly PropEntry[];
  // The element or the part of Base UI whose props it passes on.
  readonly also: readonly string[];
}
