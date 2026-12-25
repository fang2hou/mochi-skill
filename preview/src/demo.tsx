import type { ReactNode } from "react";

export type { DemoMeta } from "./demos";

interface DemoSectionProps {
  readonly title: string;
  readonly note?: string;
  readonly children: ReactNode;
}

export function DemoSection({ title, note, children }: DemoSectionProps) {
  return (
    <section className="pv-section">
      <header className="pv-section__head">
        <h3 className="pv-section__title">{title}</h3>
        {note === undefined ? null : <p className="pv-section__note">{note}</p>}
      </header>
      <div className="pv-section__body">{children}</div>
    </section>
  );
}

interface DemoRowProps {
  readonly label?: string;
  readonly children: ReactNode;
}

export function DemoRow({ label, children }: DemoRowProps) {
  return (
    <div className="pv-row">
      {label === undefined ? null : (
        <span className="pv-row__label">{label}</span>
      )}
      <div className="pv-row__items">{children}</div>
    </div>
  );
}
