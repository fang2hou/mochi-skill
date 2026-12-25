import type { ReactNode } from "react";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { CopyButton } from "./copy-command";

const pattern =
  /(\/\/[^\n]*|\{\/\*[\s\S]*?\*\/\})|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*|\/?>)|\b([a-zA-Z_][\w-]*)(?==)/g;

const kinds = ["comment", "string", "tag", "name"] as const;

// Enough to tell tags, names of props and strings apart.
function painted(code: string): readonly ReactNode[] {
  const parts: ReactNode[] = [];
  let from = 0;
  for (const match of code.matchAll(pattern)) {
    if (match.index > from) parts.push(code.slice(from, match.index));
    const kind =
      kinds[match.slice(1).findIndex((group) => group !== undefined)];
    parts.push(
      <span key={match.index} data-kind={kind}>
        {match[0]}
      </span>,
    );
    from = match.index + match[0].length;
  }
  if (from < code.length) parts.push(code.slice(from));
  return parts;
}

interface CodeBlockProps {
  readonly code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
  return (
    <div className="pv-codeblock">
      <ScrollArea horizontal className="pv-codeblock__scroll">
        <pre>
          <code>{painted(code)}</code>
        </pre>
      </ScrollArea>
      <div className="pv-codeblock__copy">
        <CopyButton text={code} />
      </div>
    </div>
  );
}
