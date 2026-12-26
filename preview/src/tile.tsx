import { ArrowRight } from "lucide-react";
import {
  type ComponentType,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Exchange } from "../../registry/ui/exchange";
import { still } from "../../registry/ui/glide";
import { Icon } from "../../registry/ui/icon";
import { useLazyCode } from "../../registry/ui/lazy-code";
import { pressClass } from "../../registry/ui/press";
import { DemoBoundary } from "./demo-boundary";
import type { Demo } from "./demos";
import { ExamplesAlone } from "./example";
import { JointedText } from "./jointed-text";
import { useLanguage } from "./language";
import { nothingToLoad } from "./loading";
import { SceneSkeleton, TileSkeleton } from "./page-skeletons";
import { ScenePlays } from "./scene";
import "./tile.css";

// All of the scene but for a rounded pixel.
const whole = 0.98;

const noHover = () => window.matchMedia("(hover: none)").matches;

interface StageProps {
  readonly name: string;
  readonly Drawn: ComponentType | null | undefined;
}

function SceneStage({ name, Drawn }: StageProps) {
  const language = useLanguage();
  return (
    <Exchange
      value={name}
      loading={!Drawn}
      skeleton={<SceneSkeleton />}
      className="pv-fill"
    >
      {Drawn ? <Drawn key={language} /> : null}
    </Exchange>
  );
}

// For a part that has no scene yet: its example page, small and cut off.
function PageStage({ name, Drawn }: StageProps) {
  const language = useLanguage();
  return (
    <div className="pv-tile__zoom">
      <Exchange value={name} loading={!Drawn} skeleton={<TileSkeleton />}>
        {Drawn ? (
          <div className="pv-tile__samples">
            <ExamplesAlone>
              <Drawn key={language} />
            </ExamplesAlone>
          </div>
        ) : null}
      </Exchange>
    </div>
  );
}

interface TileProps {
  readonly demo: Demo;
  readonly style: CSSProperties;
}

export function Tile({ demo, style }: TileProps): ReactNode {
  const language = useLanguage();
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [plays, setPlays] = useState(0);
  const Drawn = useLazyCode(near ? (demo.scene ?? demo.code) : nothingToLoad);
  const play = () => {
    if (!still()) setPlays((count) => count + 1);
  };
  useEffect(() => {
    const element = stage.current;
    if (element === null) return undefined;
    const root = element.closest(".ui-scroll-area__viewport");
    // Its height is known without what is in it, which far away is left out of the page.
    const far = new IntersectionObserver(
      (entries) => {
        const isNear = entries.at(-1)?.isIntersecting ?? false;
        element.toggleAttribute("data-far", !isNear);
        if (isNear) element.toggleAttribute("data-met", true);
      },
      { root, rootMargin: "400px" },
    );
    far.observe(element);
    const coming = new IntersectionObserver(
      (entries) => {
        if (!entries.some((each) => each.isIntersecting)) return;
        setNear(true);
        coming.disconnect();
      },
      { root, rootMargin: "300px" },
    );
    let played = false;
    const seen = new IntersectionObserver(
      (entries) => {
        const last = entries.at(-1);
        if (last === undefined) return;
        element.toggleAttribute("data-live", last.isIntersecting);
        if (played || last.intersectionRatio < whole || !noHover()) return;
        played = true;
        play();
      },
      { threshold: [0, whole] },
    );
    coming.observe(element);
    seen.observe(element);
    return () => {
      far.disconnect();
      coming.disconnect();
      seen.disconnect();
    };
  }, []);
  const Stage = demo.scene === undefined ? PageStage : SceneStage;
  return (
    <div
      className={`pv-tile ${pressClass}`}
      style={style}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") play();
      }}
    >
      <div ref={stage} className="pv-tile__stage" aria-hidden inert>
        <DemoBoundary name={demo.name}>
          <ScenePlays value={plays}>
            <Stage name={demo.name} Drawn={Drawn} />
          </ScenePlays>
        </DemoBoundary>
      </div>
      <a
        className="pv-tile__name ui-chrome"
        href={`#/${demo.name}`}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) play();
        }}
      >
        <strong>
          <JointedText text={demo.title[language]} />
        </strong>
        <code>{demo.name}</code>
        <Icon icon={ArrowRight} size={16} />
      </a>
    </div>
  );
}
