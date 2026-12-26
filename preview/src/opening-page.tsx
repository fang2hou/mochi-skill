import { type CSSProperties, useLayoutEffect, useRef, useState } from "react";
import { componentsJson, themeImports } from "../../tooling/agent-setup";
import { installCommand } from "../../tooling/brand";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { type Step, watchSize } from "../../registry/ui/together";
import { AgentSetup } from "./agent-setup";
import { CodeBlock } from "./code-block";
import { CopyCommandWithChoice } from "./copy-command";
import { demos, groupNames, groups, type Demo } from "./demos";
import { Flavours } from "./flavours";
import { useLanguage, useTexts } from "./language";
import { OpeningBanner } from "./opening-banner";
import { OpeningWall } from "./opening-wall";
import { usePackageManager } from "./package-manager";
import { useRoom } from "./room";
import { fullRows } from "./row-sums";
import { samePlace } from "./same-place";
import { openingTexts } from "./texts";
import { Tile } from "./tile";
import "./opening-page.css";

const sides = `:root {
  color-scheme: light dark;
}`;

function Start() {
  const t = useTexts(openingTexts);
  const manager = usePackageManager();
  const commands = ["all", "dialog"]
    .map((part) => installCommand(manager, part))
    .join("\n");
  return (
    <ol className="pv-start">
      <li>
        <div>
          <h3>{t.folder}</h3>
          <p>{t.folderNote}</p>
        </div>
        <CodeBlock code={componentsJson} />
      </li>
      <li>
        <div>
          <h3>{t.add}</h3>
          <p>{t.addNote}</p>
        </div>
        <CopyCommandWithChoice command={commands} block />
      </li>
      <li>
        <div>
          <h3>{t.theme}</h3>
          <p>{t.themeNote}</p>
        </div>
        <CodeBlock code={themeImports} />
      </li>
      <li>
        <div>
          <h3>{t.dark}</h3>
          <p>{t.darkNote}</p>
        </div>
        <CodeBlock code={sides} />
      </li>
    </ol>
  );
}

// A row of tiles is divided into six, for three, two or one of them.
const spansOf = (count: number, most: 2 | 3) =>
  fullRows(count, most).flatMap((tiles) =>
    Array.from({ length: tiles }, () => 6 / tiles),
  );

function Tiles({ demos: shown }: { readonly demos: readonly Demo[] }) {
  const threes = spansOf(shown.length, 3);
  const pairs = spansOf(shown.length, 2);
  return (
    <div className="pv-tiles">
      {shown.map((demo, index) => (
        <Tile
          key={demo.name}
          demo={demo}
          style={
            {
              "--of-three": threes[index],
              "--of-two": pairs[index],
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

// Where the sheets of what stands on the page change.
const widths = [960, 820, 760, 640, 480, 320] as const;

export function OpeningPage() {
  const t = useTexts(openingTexts);
  const language = useLanguage();
  const page = useRef<HTMLDivElement>(null);
  useRoom(page, widths);
  const place = useRef<Step>(undefined);
  const [keepPlace] = useState<Step>(() => () => place.current?.());
  useLayoutEffect(() => {
    if (page.current === null) return undefined;
    place.current = samePlace(page.current, ":is(section, h2, .pv-tile)");
    const watch = watchSize(keepPlace);
    for (const part of page.current.children) watch.observe(part);
    return watch.disconnect;
  }, [keepPlace]);
  return (
    <ScrollArea className="pv-main pv-main--opening">
      <OpeningBanner />
      <div ref={page} className="pv-opening">
        <AgentSetup />
        <Flavours />
        <OpeningWall key={language} onArranged={keepPlace} />
        <section className="pv-opening__section">
          <h2 className="ui-chrome">{t.start}</h2>
          <Start />
        </section>
        {groups.map((group) => (
          <section key={group} className="pv-opening__section">
            <h2 className="ui-chrome">{groupNames[language][group]}</h2>
            <Tiles demos={demos.filter((demo) => demo.group === group)} />
          </section>
        ))}
      </div>
    </ScrollArea>
  );
}
