import { parts } from "virtual:preview-parts";
import { Badge } from "../../registry/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import { Code, Wide } from "./demo";
import { useTexts } from "./language";
import { propsColumns } from "./page-skeletons";
import type { PartEntry } from "./part-entry";
import { frameTexts } from "./texts";

const isValue = (text: string) => /^"[^"]*"$/.test(text);

function TypeOf({ type }: { readonly type: string }) {
  const values = type.split(" | ");
  if (!values.every(isValue))
    return <code className="pv-type-name">{type}</code>;
  return (
    <span className="pv-values">
      {values.map((value) => (
        <Code key={value}>{value.slice(1, -1)}</Code>
      ))}
    </span>
  );
}

function Part({ part }: { readonly part: PartEntry }) {
  const t = useTexts(frameTexts);
  return (
    <section className="pv-part">
      <header className="pv-part__head">
        <h2>
          <code>{part.name}</code>
        </h2>
        {part.also.length === 0 ? null : (
          <p>
            {t.alsoTakes}
            {part.also.map((each) => (
              <Code key={each}>{each}</Code>
            ))}
          </p>
        )}
      </header>
      {part.props.length === 0 ? null : (
        <Wide>
          <Table fixed className="pv-props">
            <colgroup>
              {propsColumns.map((width) => (
                <col key={width} style={{ width }} />
              ))}
            </colgroup>
            <TableHeader>
              <TableRow>
                <TableHead>{t.prop}</TableHead>
                <TableHead>{t.type}</TableHead>
                <TableHead>{t.fallback}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {part.props.map((prop) => (
                <TableRow key={prop.name}>
                  <TableHead scope="row">
                    <code>{prop.name}</code>
                  </TableHead>
                  <TableCell>
                    <TypeOf type={prop.type} />
                  </TableCell>
                  <TableCell>
                    {prop.required ? (
                      <Badge tone="accent">{t.required}</Badge>
                    ) : prop.fallback === undefined ? null : (
                      <Code>{prop.fallback.replace(/^"(.*)"$/, "$1")}</Code>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Wide>
      )}
    </section>
  );
}

export default function PropsView({ name }: { readonly name: string }) {
  return (parts[name] ?? []).map((part) => (
    <Part key={part.name} part={part} />
  ));
}
