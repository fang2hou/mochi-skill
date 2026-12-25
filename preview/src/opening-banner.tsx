import { useLayoutEffect, useRef } from "react";
import { installCommand } from "../../tooling/brand";
import { CopyCommand } from "./copy-command";
import { useTexts } from "./language";
import { Wordmark } from "./mark";
import { paintMochi, type Painting } from "./mochi-painter";
import { useIsDark } from "./side";
import { openingTexts } from "./texts";
import "./opening-banner.css";

export function OpeningBanner() {
  const t = useTexts(openingTexts);
  const atNight = useIsDark();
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
  useLayoutEffect(() => painting.current?.dye(atNight), [atNight]);
  return (
    <header className="pv-banner">
      <div ref={ground} className="pv-banner__ground" aria-hidden />
      <div className="pv-banner__content">
        <div className="pv-banner__title">
          <h1>
            <Wordmark />
          </h1>
          <p>{t.line}</p>
        </div>
        <div ref={mochi} className="pv-banner__mochi" aria-hidden />
        <div className="pv-banner__start">
          <p>{t.ground}</p>
          <CopyCommand command={installCommand("all")} />
        </div>
      </div>
    </header>
  );
}
