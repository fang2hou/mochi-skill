import { Download } from "lucide-react";
import { type ComponentType, useRef } from "react";
import { installCommand } from "../../tooling/brand";
import { Button } from "../../registry/ui/button";
import { ChangingText } from "../../registry/ui/changing-text";
import { Exchange } from "../../registry/ui/exchange";
import { Icon } from "../../registry/ui/icon";
import { useLazyCode } from "../../registry/ui/lazy-code";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { presenceProps, usePresence } from "../../registry/ui/presence";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Tooltip } from "../../registry/ui/tooltip";
import { CopyCommandWithChoice } from "./copy-command";
import { DemoBoundary } from "./demo-boundary";
import { Code } from "./demo";
import { demos, type Demo } from "./demos";
import { useLanguage, useTexts } from "./language";
import { loadsAhead, nothingToLoad } from "./loading";
import { pageCode } from "./page-code";
import { usePackageManager } from "./package-manager";
import {
  ExamplesSkeleton,
  PropsSkeleton,
  SamplesSkeleton,
} from "./page-skeletons";
import { useRoute } from "./route";
import { frameTexts } from "./texts";

export type PartView = "samples" | "props" | "proposals";

export const viewOf = (part: string | undefined): PartView =>
  part === "props" || part === "proposals" ? part : "samples";

export const propsCode = pageCode(() => import("./props-view"));
const proposalsCode = pageCode(() => import("./white-dough/white-dough"));
const hasProposals = "voice-face";

function Install({ demo }: { readonly demo: Demo }) {
  const t = useTexts(frameTexts);
  const manager = usePackageManager();
  const name = useRef<HTMLSpanElement>(null);
  const { item } = demo;
  if (item === undefined) return null;
  const others = item.items.filter((each) => each !== "theme");
  return (
    <Popover>
      <Tooltip
        label={t.install}
        align="end"
        onOpenChange={(opens, { cancel }) => {
          if (opens && name.current?.clientWidth !== 0) cancel();
        }}
      >
        <PopoverTrigger
          render={
            <Button
              tone="primary"
              className="pv-install-button"
              leading={<Icon icon={Download} size={16} />}
            />
          }
        >
          <span ref={name} className="pv-install-button__name">
            <span>{t.install}</span>
          </span>
        </PopoverTrigger>
      </Tooltip>
      <PopoverContent padded align="end" className="pv-install">
        <PopoverTitle>{t.install}</PopoverTitle>
        <CopyCommandWithChoice command={installCommand(manager, demo.name)} />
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
  const views = usePresence(
    demo.item?.files.some((file) => file.endsWith(".tsx")) ?? false,
    "--duration-screen",
  );
  return (
    <header className="pv-top">
      <div className="pv-top__text">
        <ChangingText
          render={<h1 />}
          className="pv-top__title"
          text={demo.title[language]}
        />
        <ChangingText
          render={<code />}
          className="pv-top__name"
          text={demo.name}
        />
      </div>
      <div className="pv-top__tools">
        {views.mounted && (
          <div className="pv-fades" {...presenceProps(views.closing)}>
            <SegmentedControl
              label={t.view}
              options={[
                { value: "samples", label: t.samples },
                { value: "props", label: t.props },
                ...(demo.name === hasProposals
                  ? [{ value: "proposals" as const, label: t.proposals }]
                  : []),
              ]}
              value={asked}
              onValueChange={(next) => {
                location.hash = `#/${demo.name}${next === "samples" ? "" : `/${next}`}`;
              }}
              {...loadsAhead(propsCode)}
            />
          </div>
        )}
        <Install demo={demo} />
      </div>
    </header>
  );
}

interface PartPageProps extends PartHeadProps {
  // Its name is known before its samples are here.
  readonly Samples: ComponentType | undefined;
}

// The head stays for all parts, and only the letters of the name that differ change.
export function PartPage({ demo, view, Samples }: PartPageProps) {
  const language = useLanguage();
  const Props = useLazyCode(view === "props" ? propsCode : nothingToLoad);
  const Proposals = useLazyCode(
    view === "proposals" && demo.name === hasProposals
      ? proposalsCode
      : nothingToLoad,
  );
  const Waiting =
    view === "props"
      ? PropsSkeleton
      : demo.inFrames
        ? ExamplesSkeleton
        : SamplesSkeleton;
  return (
    <div className="pv-main pv-part-page">
      <div className="pv-part-page__head">
        <PartHead demo={demo} view={view} />
      </div>
      <Exchange
        value={`${demo.name} ${view}`}
        loading={
          Samples === undefined ||
          (view === "props" && Props === undefined) ||
          (view === "proposals" && Proposals === undefined)
        }
        skeleton={
          <ScrollArea className="pv-fill">
            <Waiting />
          </ScrollArea>
        }
        className="pv-part-page__view"
      >
        <ScrollArea className="pv-fill">
          <article className="pv-page">
            <DemoBoundary name={demo.name}>
              {view === "samples" && Samples && <Samples key={language} />}
              {view === "props" && Props && <Props name={demo.name} />}
              {view === "proposals" && Proposals && <Proposals />}
            </DemoBoundary>
          </article>
        </ScrollArea>
      </Exchange>
    </div>
  );
}
