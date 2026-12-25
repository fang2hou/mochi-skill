import { Download } from "lucide-react";
import type { ComponentType } from "react";
import { installCommand } from "../../tooling/brand";
import { Button } from "../../registry/ui/button";
import { Exchange, exchangedWord } from "../../registry/ui/exchange";
import { Icon } from "../../registry/ui/icon";
import { useLazyCode } from "../../registry/ui/lazy-code";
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
import { loadsAhead, nothingToLoad } from "./loading";
import { pageCode } from "./page-code";
import { PropsSkeleton, SamplesSkeleton } from "./page-skeletons";
import { useRoute } from "./route";
import { frameTexts } from "./texts";

export type PartView = "samples" | "props";

export const viewOf = (part: string | undefined): PartView =>
  part === "props" ? "props" : "samples";

export const propsCode = pageCode(() => import("./props-view"));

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

interface PartHeadProps {
  readonly demo: Demo;
  readonly view: PartView;
}

// The switch shows where the address points, a moment before the page is there.
function PartHead({ demo, view }: PartHeadProps) {
  const [name, askedView] = useRoute().split("/");
  const asked = name === demo.name ? viewOf(askedView) : view;
  const t = useTexts(frameTexts);
  const language = useLanguage();
  return (
    <header className="pv-top">
      <div className="pv-top__text">
        <h1 className={`pv-top__title ${exchangedWord}`}>
          {demo.title[language]}
        </h1>
        <code className={`pv-top__name ${exchangedWord}`}>{demo.name}</code>
      </div>
      <div className="pv-top__tools">
        {demo.item?.files.some((file) => file.endsWith(".tsx")) ? (
          <SegmentedControl
            label={t.view}
            options={[
              { value: "samples", label: t.samples },
              { value: "props", label: t.props },
            ]}
            value={asked}
            onValueChange={(next) => {
              location.hash = `#/${demo.name}${next === "props" ? "/props" : ""}`;
            }}
            {...loadsAhead(propsCode)}
          />
        ) : null}
        <Install demo={demo} />
      </div>
    </header>
  );
}

const skeletons = { samples: SamplesSkeleton, props: PropsSkeleton } as const;

// Its name is known before its samples are here.
export function PartSkeleton({ demo, view }: PartHeadProps) {
  const Shown = skeletons[view];
  return (
    <div className="pv-main pv-part-page">
      <PartHead demo={demo} view={view} />
      <ScrollArea className="pv-part-page__view">
        <Shown />
      </ScrollArea>
    </div>
  );
}

interface PartPageProps extends PartHeadProps {
  readonly Samples: ComponentType;
}

export function PartPage({ demo, view, Samples }: PartPageProps) {
  const language = useLanguage();
  const Props = useLazyCode(view === "props" ? propsCode : nothingToLoad);
  return (
    <div className="pv-main pv-part-page">
      <PartHead demo={demo} view={view} />
      <Exchange
        value={view}
        loading={view === "props" && Props === undefined}
        skeleton={
          <ScrollArea className="pv-fill">
            <PropsSkeleton />
          </ScrollArea>
        }
        className="pv-part-page__view"
      >
        <ScrollArea className="pv-fill">
          <article className="pv-page">
            <DemoBoundary name={demo.name}>
              {view === "samples" ? (
                <Samples key={language} />
              ) : (
                Props && <Props name={demo.name} />
              )}
            </DemoBoundary>
          </article>
        </ScrollArea>
      </Exchange>
    </div>
  );
}
