import { useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Exchange } from "../../registry/ui/exchange";
import { Radio, RadioGroup } from "../../registry/ui/radio-group";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Slider } from "../../registry/ui/slider";
import { colour, hexOf, themeClass } from "../../skill/scripts/theme-colours";
import { installCommand } from "../../tooling/brand";
import { Choice } from "../../registry/ui/choice";
import { CodeBlock } from "./code-block";
import { ColourField } from "./colour-field";
import { CopyCommandWithChoice } from "./copy-command";
import { DemoSection } from "./demo";
import { useTexts } from "./language";
import { usePackageManager } from "./package-manager";
import {
  ownName,
  ownSheet,
  ownTheme,
  setOwn,
  setTheme,
  themeNames,
  useDecisions,
  useTheme,
} from "./theme";
import { pairingNames, pairings } from "./theme-pairings";
import { ThemePiece, ThemeStates } from "./theme-piece";
import { pairingWords, themeTexts, themeWords } from "./theme-texts";
import "./themes-section.css";

type AiProposal = "hue" | "mark";

function Samples() {
  const words = useTexts(themeWords);
  const t = useTexts(themeTexts);
  const chosen = useTheme();
  const samples = useRef<HTMLDivElement>(null);
  // On a phone the chosen one may lie further along the strip.
  useLayoutEffect(() => {
    const strip = samples.current?.closest(".ui-scroll-area__lane");
    const sample = samples.current?.querySelector(
      ".pv-theme:has([data-checked])",
    );
    if (!strip || !sample) return;
    const seen = strip.getBoundingClientRect();
    const { left, right } = sample.getBoundingClientRect();
    if (right > seen.right) strip.scrollLeft += left - seen.left;
  }, []);
  return (
    <ScrollArea horizontal className="pv-wide pv-strip">
      <RadioGroup
        ref={samples}
        aria-label={t.themes}
        className="pv-themes"
        value={chosen}
        onValueChange={setTheme}
      >
        {themeNames.map((name) => (
          <div
            key={name}
            className={`pv-theme ${themeClass(name)}`}
            onClick={() => setTheme(name)}
          >
            <ThemePiece />
            <Choice
              card
              className="pv-theme__choice"
              control={<Radio value={name} />}
              description={words[name].about}
            >
              {words[name].name}
            </Choice>
          </div>
        ))}
      </RadioGroup>
    </ScrollArea>
  );
}

const highlightOf = (decisions: { main: string; highlight?: string }) =>
  decisions.highlight ?? decisions.main;

function Maker() {
  const t = useTexts(themeTexts);
  const names = useTexts(pairingWords);
  const heading = useId();
  const decisions = useDecisions();
  const theme = ownTheme(decisions);
  const used = (token: string) =>
    [
      hexOf(colour(theme.page, token, "light")),
      hexOf(colour(theme.page, token, "dark")),
    ] as const;
  const highlight = highlightOf(decisions);
  const change = (part: Partial<typeof decisions>) =>
    setOwn({ ...decisions, highlight, ...part });
  return (
    <div className="pv-maker">
      <div className="pv-maker__controls">
        <ColourField
          label={t.main}
          value={decisions.main}
          onValueChange={(main) => change({ main })}
          used={used("accent")}
        />
        <ColourField
          label={t.highlight}
          value={highlight}
          onValueChange={(next) => change({ highlight: next })}
          used={used("accent-fill")}
        />
        <Slider
          label={t.warmth}
          min={-1}
          max={1}
          step={0.05}
          showValue={(_, [value = 0]) =>
            value < -0.1 ? t.cool : value > 0.1 ? t.warm : t.grey
          }
          value={decisions.warmth}
          onValueChange={(warmth) => change({ warmth })}
        />
        <div
          className="pv-maker__pairings"
          role="group"
          aria-labelledby={heading}
        >
          <span id={heading} className="ui-label">
            {t.pairings}
          </span>
          <div>
            {pairingNames.map((name) => (
              <Button
                key={name}
                size="small"
                tone="ghost"
                leading={
                  <span className="pv-pairing" aria-hidden>
                    <i style={{ background: pairings[name].main }} />
                    <i style={{ background: pairings[name].highlight }} />
                  </span>
                }
                onClick={() => setOwn(pairings[name])}
              >
                {names[name]}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <ScrollArea horizontal className="pv-wide pv-strip">
        <div className="pv-maker__sides">
          <div className="light">
            <ThemePiece />
          </div>
          <div className="dark">
            <ThemePiece />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

function Use() {
  const t = useTexts(themeTexts);
  const manager = usePackageManager();
  const name = useTheme();
  const decisions = useDecisions();
  const isOwn = name === ownName;
  return (
    <Exchange value={isOwn ? "own" : "preset"}>
      {isOwn ? (
        <div className="pv-use">
          <p>{t.useOwn}</p>
          <CodeBlock code={ownSheet(decisions)} />
        </div>
      ) : (
        <div className="pv-use">
          <p>{t.usePreset}</p>
          <CopyCommandWithChoice
            block
            command={installCommand(manager, themeItem(name))}
          />
          <CodeBlock
            code={`import "./ui/tokens.css";\nimport "./ui/${themeItem(name)}.css";\nimport "./ui/base.css";`}
          />
        </div>
      )}
    </Exchange>
  );
}

const themeItem = (name: string) => `theme-${name}`;

export function ThemesSection() {
  const t = useTexts(themeTexts);
  const [ai, setAi] = useState<AiProposal>("hue");
  return (
    <div className="pv-themes-page" data-ai={ai}>
      <DemoSection title={t.themes} note={t.themesNote}>
        <Samples />
      </DemoSection>
      <DemoSection title={t.make} note={t.makeNote}>
        <Maker />
      </DemoSection>
      <DemoSection title={t.states} note={t.statesNote}>
        <div className="pv-ai-choice">
          <span className="ui-label">{t.aiShown}</span>
          <SegmentedControl
            label={t.aiShown}
            options={[
              { value: "hue", label: t.aiHue },
              { value: "mark", label: t.aiMark },
            ]}
            value={ai}
            onValueChange={setAi}
          />
        </div>
        <ThemeStates />
      </DemoSection>
      <DemoSection title={t.use}>
        <Use />
      </DemoSection>
    </div>
  );
}
