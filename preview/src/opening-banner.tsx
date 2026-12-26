import { useLayoutEffect, useRef } from "react";
import { installCommand } from "../../tooling/brand";
import {
  mochi as mochiCurve,
  mochiHeight,
  mochiWidth,
  pathOf,
} from "../../registry/ui/soft-shape";
import { CopyCommandWithChoice } from "./copy-command";
import { Flavours } from "./flavours";
import { JointedText } from "./jointed-text";
import { useTexts } from "./language";
import { Wordmark } from "./mark";
import { usePackageManager } from "./package-manager";
import { paintMochi, type Painting } from "./mochi-painter";
import { useLookVersion } from "./look-passage";
import { useIsDark } from "./side";
import { openingTexts } from "./texts";
import "./opening-banner.css";

const outline = pathOf(mochiCurve(), 40);

export function OpeningBanner() {
  const t = useTexts(openingTexts);
  const manager = usePackageManager();
  const atNight = useIsDark();
  const look = useLookVersion();
  const ground = useRef<HTMLDivElement>(null);
  const mochi = useRef<HTMLDivElement>(null);
  const painting = useRef<Painting>(null);
  useLayoutEffect(() => {
    if (ground.current === null || mochi.current === null) return undefined;
    const made = paintMochi(ground.current, mochi.current);
    painting.current = made;
    return () => {
      painting.current = null;
      made.end();
    };
  }, []);
  // In the same step as the page, so that both are in one picture when they pass over.
  useLayoutEffect(() => painting.current?.dye(atNight), [atNight, look]);
  return (
    <header className="pv-banner">
      <div ref={ground} className="pv-banner__ground" aria-hidden />
      <div className="pv-banner__content">
        <div className="pv-banner__title">
          <h1>
            <Wordmark />
          </h1>
          <p>
            <JointedText text={t.line} />
          </p>
          <Flavours />
        </div>
        <div ref={mochi} className="pv-banner__mochi" aria-hidden>
          <svg
            viewBox={`0 0 ${mochiWidth} ${mochiHeight}`}
            preserveAspectRatio="none"
          >
            <linearGradient id="banner-dough" x2="0" y2="1">
              <stop offset="0.4" />
              <stop offset="0.78" />
              <stop offset="1" />
            </linearGradient>
            <path d={outline} fill="url(#banner-dough)" />
          </svg>
        </div>
        <div className="pv-banner__start">
          <p>
            <JointedText text={t.ground} />
          </p>
          <CopyCommandWithChoice command={installCommand(manager, "all")} />
        </div>
      </div>
    </header>
  );
}
