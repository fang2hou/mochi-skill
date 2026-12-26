import { Check, Code2, X } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "../../registry/ui/badge";
import { IconButton } from "../../registry/ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../registry/ui/collapsible";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import type { UiLanguage } from "../../registry/ui/ui-text";
import { CodeBlock } from "./code-block";
import { useLanguage, useTexts, type Texts } from "./language";
import { frameTexts } from "./texts";

export { Advice, Example, Examples, Variants } from "./example";
export type { DemoMeta } from "./demos";
export { defineTexts, useLanguage, useTexts } from "./language";
export type { Language, Texts } from "./language";

export const uiLanguages: readonly (readonly [UiLanguage, string])[] = [
  ["ja", "日本語"],
  ["zh", "中文"],
  ["ko", "한국어"],
  ["en", "English"],
];

export function Code({ children }: { readonly children: ReactNode }) {
  return <code className="pv-code">{children}</code>;
}

interface DemoSectionProps {
  readonly title: string;
  // Names of the props or parts the samples are about, each drawn as a code badge.
  readonly props?: readonly string[];
  // One sentence. Facts that stand side by side go into `props` or into the rows.
  readonly note?: string;
  // The source of the samples; the build fills it in.
  readonly code?: Texts<string>;
  readonly children: ReactNode;
}

export function DemoSection({
  title,
  props,
  note,
  code,
  children,
}: DemoSectionProps) {
  const t = useTexts(frameTexts);
  const language = useLanguage();
  return (
    <Collapsible render={<section />} className="pv-section">
      <header className="pv-section__head">
        <div className="pv-section__heading">
          <h3 className="pv-section__title">{title}</h3>
          {props?.map((name) => (
            <Code key={name}>{name}</Code>
          ))}
        </div>
        <div className="pv-section__tools">
          {code === undefined ? null : (
            <CollapsibleTrigger
              render={
                <IconButton
                  label={t.code}
                  size="compact"
                  tone="plain"
                  tooltipAlign="end"
                >
                  <Icon icon={Code2} size={16} />
                </IconButton>
              }
            />
          )}
        </div>
        {note === undefined ? null : <p className="pv-section__note">{note}</p>}
      </header>
      <div className="pv-section__body">{children}</div>
      {code === undefined ? null : (
        <CollapsiblePanel framed className="pv-section__code">
          <CodeBlock code={code[language]} />
        </CollapsiblePanel>
      )}
    </Collapsible>
  );
}

interface DemoRowProps {
  // A word in the reader's language: 無効, 禁用, Disabled.
  readonly label?: string;
  // A name from the code, such as the value of a prop: drawn as a code badge.
  readonly name?: string | readonly string[];
  // A size that belongs to the name, such as 36px: drawn in the quieter colour.
  readonly measure?: string;
  // The language of the samples, when it is not that of the page.
  readonly lang?: string;
  readonly children: ReactNode;
}

export function DemoRow({
  label,
  name,
  measure,
  lang,
  children,
}: DemoRowProps) {
  const names =
    name === undefined ? [] : typeof name === "string" ? [name] : name;
  const labelled =
    label !== undefined || names.length > 0 || measure !== undefined;
  return (
    <div className="pv-row">
      {labelled ? (
        <div className="pv-row__label">
          {label === undefined ? null : (
            <span className="pv-row__word">{label}</span>
          )}
          {names.map((each) => (
            <Code key={each}>{each}</Code>
          ))}
          {measure === undefined ? null : (
            <span className="pv-row__measure ui-tabular">{measure}</span>
          )}
        </div>
      ) : null}
      <div className="pv-row__items" lang={lang}>
        {children}
      </div>
    </div>
  );
}

// Keeps the width its content needs and scrolls sideways where the page is narrower.
export function Wide({ children }: { readonly children: ReactNode }) {
  return (
    <ScrollArea horizontal className="pv-wide">
      <div className="pv-wide__content">{children}</div>
    </ScrollArea>
  );
}

export function DemoCompare({ children }: { readonly children: ReactNode }) {
  return <div className="pv-compare">{children}</div>;
}

interface DemoVerdictProps {
  // One sentence that says why.
  readonly note: string;
  readonly children: ReactNode;
}

export function DemoDo({ note, children }: DemoVerdictProps) {
  const t = useTexts(frameTexts);
  return (
    <figure className="pv-verdict">
      <div className="pv-verdict__stage">{children}</div>
      <figcaption>
        <Badge tone="success" leading={<Icon icon={Check} size={14} />}>
          {t.doThis}
        </Badge>
        <p>{note}</p>
      </figcaption>
    </figure>
  );
}

export function DemoDont({ note, children }: DemoVerdictProps) {
  const t = useTexts(frameTexts);
  return (
    <figure className="pv-verdict" data-wrong>
      <div className="pv-verdict__stage">{children}</div>
      <figcaption>
        <Badge tone="danger" leading={<Icon icon={X} size={14} />}>
          {t.notThis}
        </Badge>
        <p>{note}</p>
      </figcaption>
    </figure>
  );
}
