import { ArrowRight } from "lucide-react";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { installCommand } from "../../tooling/brand";
import { Icon } from "../../registry/ui/icon";
import { pressClass } from "../../registry/ui/press";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { CodeBlock } from "./code-block";
import { DemoBoundary } from "./demo-boundary";
import { demos, groupNames, groups, type Demo } from "./demos";
import { useLanguage, useTexts } from "./language";
import { OpeningBanner } from "./opening-banner";
import { OpeningWall } from "./opening-wall";
import { fullRows } from "./row-sums";
import { openingTexts } from "./texts";
import "./opening-page.css";

const settings = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "src/ui",
    "ui": "src/ui",
    "lib": "src/ui",
    "hooks": "src/ui",
    "utils": "src/ui/utils"
  }
}`;

const commands = [installCommand("all"), installCommand("dialog")].join("\n");

const entry = `import "./ui/tokens.css";
import "./ui/base.css";`;

const sides = `:root {
  color-scheme: light dark;
}`;

function Start() {
  const t = useTexts(openingTexts);
  return (
    <ol className="pv-start">
      <li>
        <div>
          <h3>{t.folder}</h3>
          <p>{t.folderNote}</p>
        </div>
        <CodeBlock code={settings} />
      </li>
      <li>
        <div>
          <h3>{t.add}</h3>
          <p>{t.addNote}</p>
        </div>
        <CodeBlock code={commands} />
      </li>
      <li>
        <div>
          <h3>{t.theme}</h3>
          <p>{t.themeNote}</p>
        </div>
        <CodeBlock code={entry} />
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

interface TileProps {
  readonly demo: Demo;
  readonly style: CSSProperties;
}

function Tile({ demo, style }: TileProps) {
  const language = useLanguage();
  const tile = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = tile.current;
    if (element === null) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((each) => each.isIntersecting)) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "300px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={tile} className={`pv-tile ${pressClass}`} style={style}>
      <div className="pv-tile__stage" aria-hidden inert>
        <div className="pv-tile__zoom">
          {near ? (
            <DemoBoundary name={demo.name}>
              <Suspense fallback={null}>
                <demo.Component key={language} />
              </Suspense>
            </DemoBoundary>
          ) : null}
        </div>
      </div>
      <a className="pv-tile__name" href={`#/${demo.name}`}>
        <strong>{demo.title[language]}</strong>
        <code>{demo.name}</code>
        <Icon icon={ArrowRight} size={16} />
      </a>
    </div>
  );
}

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

export function OpeningPage() {
  const t = useTexts(openingTexts);
  const language = useLanguage();
  return (
    <ScrollArea className="pv-main pv-main--opening">
      <OpeningBanner />
      <div className="pv-opening">
        <OpeningWall key={language} />
        <section className="pv-opening__section">
          <h2>{t.start}</h2>
          <Start />
        </section>
        {groups.map((group) => (
          <section key={group} className="pv-opening__section">
            <h2>{groupNames[language][group]}</h2>
            <Tiles demos={demos.filter((demo) => demo.group === group)} />
          </section>
        ))}
      </div>
    </ScrollArea>
  );
}
