import { Download } from "lucide-react";
import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import { installCommand } from "../../tooling/brand";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { CopyCommand } from "./copy-command";
import { DemoBoundary } from "./demo-boundary";
import { Code } from "./demo";
import { demos, type Demo } from "./demos";
import { useLanguage, useTexts } from "./language";
import { frameTexts } from "./texts";

export type PartView = "samples" | "props";

const PropsView = lazy(() => import("./props-view"));

function Install({ demo }: { readonly demo: Demo }) {
  const t = useTexts(frameTexts);
  const { item } = demo;
  if (item === undefined) return null;
  const others = item.items.filter((each) => each !== "theme");
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button tone="primary" leading={<Icon icon={Download} size={16} />} />
        }
      >
        {t.install}
      </PopoverTrigger>
      <PopoverContent padded align="end" className="pv-install">
        <PopoverTitle>{t.install}</PopoverTitle>
        <CopyCommand command={installCommand(demo.name)} />
        <dl className="pv-install__facts">
          <dt>{t.files}</dt>
          <dd>
            {item.files.map((file) => (
              <Code key={file}>{file}</Code>
            ))}
          </dd>
          {others.length === 0 ? null : (
            <>
              <dt>{t.comesWith}</dt>
              <dd>
                {others.map((each) =>
                  demos.some((other) => other.name === each) ? (
                    <a key={each} className="ui-touch" href={`#/${each}`}>
                      <Code>{each}</Code>
                    </a>
                  ) : (
                    <Code key={each}>{each}</Code>
                  ),
                )}
              </dd>
            </>
          )}
          {item.packages.length === 0 ? null : (
            <>
              <dt>{t.packages}</dt>
              <dd>
                {item.packages.map((each) => (
                  <Code key={each}>{each}</Code>
                ))}
              </dd>
            </>
          )}
        </dl>
      </PopoverContent>
    </Popover>
  );
}

interface PartPageProps {
  readonly demo: Demo;
  readonly view: PartView;
}

export function PartPage({ demo, view }: PartPageProps) {
  const t = useTexts(frameTexts);
  const language = useLanguage();
  const viewport = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    viewport.current?.scrollTo(0, 0);
  }, [view]);
  return (
    <ScrollArea
      viewportRef={viewport}
      className="pv-main"
      header={
        <header className="pv-top">
          <div className="pv-top__text">
            <h1 className="pv-top__title">{demo.title[language]}</h1>
            <code className="pv-top__name">{demo.name}</code>
          </div>
          <div className="pv-top__tools">
            {demo.item?.files.some((file) => file.endsWith(".tsx")) ? (
              <SegmentedControl
                label={t.view}
                options={[
                  { value: "samples", label: t.samples },
                  { value: "props", label: t.props },
                ]}
                value={view}
                onValueChange={(next) => {
                  location.hash = `#/${demo.name}${next === "props" ? "/props" : ""}`;
                }}
              />
            ) : null}
            <Install demo={demo} />
          </div>
        </header>
      }
    >
      <article className="pv-page">
        <DemoBoundary name={demo.name}>
          <Suspense fallback={null}>
            {view === "props" ? (
              <PropsView name={demo.name} />
            ) : (
              <demo.Component key={language} />
            )}
          </Suspense>
        </DemoBoundary>
      </article>
    </ScrollArea>
  );
}
