import { ArrowRight } from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";
import { installCommand } from "../../tooling/brand";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { CodeBlock } from "./code-block";
import { CopyCommand } from "./copy-command";
import { DemoBoundary } from "./demo-boundary";
import { demos, groupNames, groups, type Demo } from "./demos";
import { useLanguage, useTexts } from "./language";
import { Mark, Wordmark } from "./mark";
import { OpeningFeatures } from "./opening-features";
import { OpeningScene } from "./opening-scene";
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
    </ol>
  );
}

function Tile({ demo }: { readonly demo: Demo }) {
  const language = useLanguage();
  const tile = useRef<HTMLAnchorElement>(null);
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
    <a ref={tile} className="pv-tile" href={`#/${demo.name}`}>
      <span className="pv-tile__stage" aria-hidden inert>
        <span className="pv-tile__zoom">
          {near ? (
            <DemoBoundary name={demo.name}>
              <Suspense fallback={null}>
                <demo.Component key={language} />
              </Suspense>
            </DemoBoundary>
          ) : null}
        </span>
      </span>
      <span className="pv-tile__name">
        <strong>{demo.title[language]}</strong>
        <code>{demo.name}</code>
        <Icon icon={ArrowRight} size={16} />
      </span>
    </a>
  );
}

export function OpeningPage() {
  const t = useTexts(openingTexts);
  const language = useLanguage();
  return (
    <ScrollArea className="pv-main">
      <div className="pv-opening">
        <header className="pv-hero">
          <h1 className="pv-hero__name">
            <Mark />
            <Wordmark />
          </h1>
          <div className="pv-hero__text">
            <p className="pv-hero__line">{t.line}</p>
            <p>{t.ground}</p>
          </div>
          <CopyCommand command={installCommand("all")} />
        </header>
        <OpeningFeatures />
        <OpeningScene />
        <section className="pv-opening__section">
          <h2>{t.start}</h2>
          <Start />
        </section>
        {groups.map((group) => (
          <section key={group} className="pv-opening__section">
            <h2>{groupNames[language][group]}</h2>
            <div className="pv-tiles">
              {demos
                .filter((demo) => demo.group === group)
                .map((demo) => (
                  <Tile key={demo.name} demo={demo} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </ScrollArea>
  );
}
