import { Check, RotateCcw } from "lucide-react";
import { motion } from "motion/react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { skillCommand } from "../../tooling/brand";
import { Button } from "../../registry/ui/button";
import { DayLabel } from "../../registry/ui/day-label";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { leading, still } from "../../registry/ui/glide";
import { Icon } from "../../registry/ui/icon";
import { SearchField } from "../../registry/ui/search-field";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Slider } from "../../registry/ui/slider";
import { UiTextProvider } from "../../registry/ui/ui-text";
import { CopyCommand } from "./copy-command";
import { uiLanguages } from "./demo";
import { useTexts } from "./language";
import { openingTexts } from "./texts";
import "./opening-features.css";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

interface FeatureProps {
  readonly name: string;
  readonly title: string;
  readonly children: ReactNode;
}

function Feature({ name, title, children }: FeatureProps) {
  return (
    <section className="pv-feature" data-feature={name}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Yours() {
  const t = useTexts(openingTexts);
  const [radius, setRadius] = useState(10);
  const style = {
    "--radius-button": `calc(${radius}px * var(--squircle-extent))`,
  } as CSSProperties;
  return (
    <Feature name="yours" title={t.yours}>
      <div className="pv-yours">
        <div className="pv-yours__file">
          <span className="pv-yours__name">src/ui/tokens.css</span>
          <code>
            <span data-kind="name">--radius-tool</span>:{" "}
            <mark className="ui-tabular">{radius}px</mark>;
          </code>
          <Slider
            aria-label={t.radius}
            min={2}
            max={18}
            value={radius}
            onValueChange={setRadius}
          />
        </div>
        <div className="pv-yours__result" style={style}>
          <Button tone="ghost">{t.cancel}</Button>
          <Button tone="primary">{t.save}</Button>
        </div>
      </div>
    </Feature>
  );
}

const boxes = {
  small: { width: 72, height: 56 },
  medium: { width: 152, height: 88 },
  large: { width: 248, height: 120 },
} as const;

type BoxSize = keyof typeof boxes;

function Shape() {
  const t = useTexts(openingTexts);
  const [size, setSize] = useState<BoxSize>("medium");
  return (
    <Feature name="shape" title={t.motion}>
      <div className="pv-shape">
        <motion.div
          className="pv-shape__outer"
          initial={false}
          animate={boxes[size]}
          transition={still() ? { duration: 0 } : leading}
        >
          <div className="pv-shape__inner" />
        </motion.div>
      </div>
      <SegmentedControl
        className="pv-shape__sizes"
        label={t.size}
        size="large"
        fill
        options={[
          { value: "small", label: t.small },
          { value: "medium", label: t.medium },
          { value: "large", label: t.large },
        ]}
        value={size}
        onValueChange={setSize}
      />
    </Feature>
  );
}

const day = new Date(2026, 11, 25).getTime();

function Languages() {
  const t = useTexts(openingTexts);
  return (
    <Feature name="languages" title={t.languages}>
      <div className="pv-languages">
        {uiLanguages.map(([language]) => (
          <UiTextProvider key={language} language={language}>
            <div lang={language}>
              <DayLabel at={day} />
              <SearchField />
            </div>
          </UiTextProvider>
        ))}
      </div>
    </Feature>
  );
}

function Skill() {
  const t = useTexts(openingTexts);
  const [done, setDone] = useState(t.steps.length);
  const working = useFeedback();
  const run = () =>
    working.run(async () => {
      for (let step = 0; step <= t.steps.length; step++) {
        setDone(step);
        await wait(480);
      }
    });
  return (
    <Feature name="skill" title={t.skill}>
      <div className="pv-skill">
        <p className="pv-skill__request">{t.request}</p>
        <ol className="pv-skill__steps">
          {t.steps.map(({ name, detail }, index) => (
            <li key={name} data-done={index < done || undefined}>
              <Icon icon={Check} size={16} />
              <strong>{name}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ol>
        <FeedbackButton
          tone="quiet"
          feedback={working.state}
          workingLabel={t.running}
          doneLabel={t.finished}
          leading={<Icon icon={RotateCcw} size={16} />}
          onClick={() => void run()}
        >
          {t.run}
        </FeedbackButton>
      </div>
      <CopyCommand command={skillCommand} />
    </Feature>
  );
}

export function OpeningFeatures() {
  return (
    <div className="pv-features">
      <Yours />
      <Shape />
      <Languages />
      <Skill />
    </div>
  );
}
