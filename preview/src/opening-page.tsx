import { ArrowRight, Save } from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";
import { brand, installCommand } from "../../tooling/brand";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { CodeBlock } from "./code-block";
import { CopyCommand } from "./copy-command";
import { DemoBoundary } from "./demo-boundary";
import { demos, groupNames, groups, type Demo } from "./demos";
import { useLanguage, useTexts } from "./language";
import { Mark } from "./mark";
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

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

function Feel() {
  const t = useTexts(openingTexts);
  const [range, setRange] = useState<"day" | "week" | "month">("week");
  const saving = useFeedback();
  return (
    <div className="pv-feel">
      <figure>
        <div className="pv-feel__stage">
          <div className="pv-feel__outer">
            <div className="pv-feel__inner" />
          </div>
        </div>
        <figcaption>
          <h3>{t.corners}</h3>
          <p>{t.cornersNote}</p>
        </figcaption>
      </figure>
      <figure>
        <div className="pv-feel__stage">
          <SegmentedControl
            label={t.range}
            options={[
              { value: "day", label: t.day },
              { value: "week", label: t.week },
              { value: "month", label: t.month },
            ]}
            value={range}
            onValueChange={setRange}
          />
        </div>
        <figcaption>
          <h3>{t.motion}</h3>
          <p>{t.motionNote}</p>
        </figcaption>
      </figure>
      <figure>
        <div className="pv-feel__stage">
          <FeedbackButton
            tone="primary"
            feedback={saving.state}
            leading={<Icon icon={Save} size={16} />}
            onClick={() => void saving.run(() => wait(1000))}
          >
            {t.save}
          </FeedbackButton>
        </div>
        <figcaption>
          <h3>{t.still}</h3>
          <p>{t.stillNote}</p>
        </figcaption>
      </figure>
      <figure>
        <div className="pv-feel__stage pv-feel__colours">
          <i data-colour="ink" />
          <i data-colour="gold" />
        </div>
        <figcaption>
          <h3>{t.colours}</h3>
          <p>{t.coloursNote}</p>
        </figcaption>
      </figure>
    </div>
  );
}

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
          <Mark size={88} />
          <div className="pv-hero__text">
            <h1>{brand.name}</h1>
            <p>{t.what}</p>
          </div>
          <div className="pv-hero__take">
            <CopyCommand item="all" />
            <p>{t.yours}</p>
          </div>
        </header>
        <OpeningScene />
        <Feel />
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
