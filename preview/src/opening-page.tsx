import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { componentsJson, themeImports } from "../../tooling/agent-setup";
import { installCommand } from "../../tooling/brand";
import { Exchange } from "../../registry/ui/exchange";
import { Icon } from "../../registry/ui/icon";
import { useLazyCode } from "../../registry/ui/lazy-code";
import { pressClass } from "../../registry/ui/press";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { AgentSetup } from "./agent-setup";
import { CodeBlock } from "./code-block";
import { CopyCommandWithChoice } from "./copy-command";
import { DemoBoundary } from "./demo-boundary";
import { demos, groupNames, groups, type Demo } from "./demos";
import { ExamplesAlone } from "./example";
import { JointedText } from "./jointed-text";
import { useLanguage, useTexts } from "./language";
import { nothingToLoad } from "./loading";
import { OpeningBanner } from "./opening-banner";
import { OpeningWall } from "./opening-wall";
import { usePackageManager } from "./package-manager";
import { TileSkeleton } from "./page-skeletons";
import { fullRows } from "./row-sums";
import { openingTexts } from "./texts";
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

interface TileProps {
  readonly demo: Demo;
  readonly style: CSSProperties;
}

function Tile({ demo, style }: TileProps) {
  const language = useLanguage();
  const tile = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const Samples = useLazyCode(near ? demo.code : nothingToLoad);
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
          <Exchange
            value={demo.name}
            loading={!Samples}
            skeleton={<TileSkeleton />}
          >
            {Samples ? (
              <div className="pv-tile__samples">
                <DemoBoundary name={demo.name}>
                  <ExamplesAlone>
                    <Samples key={language} />
                  </ExamplesAlone>
                </DemoBoundary>
              </div>
            ) : null}
          </Exchange>
        </div>
      </div>
      <a className="pv-tile__name ui-chrome" href={`#/${demo.name}`}>
        <strong>
          <JointedText text={demo.title[language]} />
        </strong>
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
        <AgentSetup />
        <OpeningWall key={language} />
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
