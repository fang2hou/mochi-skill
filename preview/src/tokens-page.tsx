import { Play } from "lucide-react";
import { useLayoutEffect, useState, type ReactNode } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Tallies } from "../../registry/ui/facts";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import type { UiLanguage } from "../../registry/ui/ui-text";
import { colourOf, contrast, grade, hexOf, over, parseColour } from "./colour";
import { timeInMs } from "./css-time";
import {
  Code,
  Wide,
  DemoCompare,
  DemoDo,
  DemoDont,
  DemoSection,
  uiLanguages,
} from "./demo";
import { useTexts } from "./language";
import { useLookVersion } from "./look-passage";
import { frameTexts } from "./texts";
import { ThemesSection } from "./themes-section";
import { tokenTexts } from "./token-texts";
import "./tokens-page.css";

type Tokens = ReadonlyMap<string, string>;

function readTokens(): Tokens {
  const names = new Set<string>();
  const visit = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        if (!rule.selectorText.includes(":root")) continue;
        for (const property of rule.style)
          if (property.startsWith("--")) names.add(property);
      } else if (rule instanceof CSSGroupingRule) visit(rule.cssRules);
    }
  };
  for (const sheet of document.styleSheets) {
    try {
      visit(sheet.cssRules);
    } catch {
      // A sheet from another origin cannot be read and holds no token of ours.
    }
  }
  const computed = getComputedStyle(document.documentElement);
  return new Map(
    [...names].map((name) => [
      name,
      name.startsWith("--color-")
        ? hexOf(colourOf(name, document.body))
        : computed.getPropertyValue(name).trim(),
    ]),
  );
}

function useTokens(): Tokens {
  const [tokens, setTokens] = useState<Tokens>(new Map());
  const look = useLookVersion();
  useLayoutEffect(() => setTokens(readTokens()), [look]);
  return tokens;
}

const withPrefix = (tokens: Tokens, prefix: string) =>
  [...tokens].filter(([name]) => name.startsWith(prefix));

interface TokensProps {
  readonly tokens: Tokens;
}

const families = [
  ["ink", /^--color-(text|on-)/],
  ["accent", /^--color-(accent|hit)/],
  ["danger", /^--color-danger/],
  ["warning", /^--color-warning/],
  ["success", /^--color-success/],
  ["info", /^--color-info/],
  ["ai", /^--color-ai/],
  ["code", /^--color-code/],
  ["lines", /^--color-(border|check|scrollbar)/],
  [
    "controls",
    /^--color-(control|fill|track|thumb|knob|switch|tag|row|field|tooltip|ink|selection|skeleton)/,
  ],
  ["surfaces", /^--color-/],
] as const;

const linePattern =
  /^--color-(border|check|scrollbar|knob|switch|skeleton)|-line$|-border$/;
const inkPattern =
  /^--color-(text|code|(accent|danger|warning|success|info|ai)(-strong|-pressed)?$)/;
const semanticPattern = /^--color-(accent|danger|warning|success|ai)/;

// Grounds with letters of their own.
const lettersOn: Readonly<Record<string, string>> = {
  "--color-thumb": "--color-on-thumb",
  "--color-accent": "--color-on-solid",
  "--color-danger-solid": "--color-on-danger-solid",
  "--color-accent-tint": "--color-on-accent-tint",
  "--color-info-tint": "--color-info",
  "--color-info-fill": "--color-on-info-fill",
  "--color-accent-chip": "--color-on-accent-fill",
  "--color-accent-fill": "--color-on-accent-fill",
  "--color-hit": "--color-on-hit",
  "--color-hit-current": "--color-on-hit",
  "--color-ink": "--color-on-ink",
  "--color-tooltip": "--color-on-tooltip",
  "--color-selection": "--color-on-selection",
};

const groundOf = (letters: string) =>
  Object.keys(lettersOn).findLast((ground) => lettersOn[ground] === letters);

const shortName = (token: string) => token.replace("--color-", "");

interface Measure {
  readonly label: string;
  readonly ratio: number;
}

interface SwatchProps extends TokensProps {
  readonly name: string;
  readonly value: string;
}

function Swatch({ name, value, tokens }: SwatchProps) {
  const t = useTexts(tokenTexts);
  const valueOf = (token: string) => parseColour(tokens.get(token) ?? "#fff");
  const surface = valueOf("--color-surface");
  const desk = over(valueOf("--color-desk"), surface);
  const colour = parseColour(value);
  const onSurface = over(colour, surface);
  const isLine = linePattern.test(name);
  const isInk = inkPattern.test(name);
  const ground = groundOf(name);
  const letters = lettersOn[name];
  const family = semanticPattern.exec(name)?.[0];
  const against = (ink: string) =>
    contrast(over(valueOf(ink), onSurface), onSurface);
  const measures: readonly Measure[] = isLine
    ? [{ label: t.onSurface, ratio: contrast(onSurface, surface) }]
    : ground !== undefined
      ? [
          {
            label: shortName(ground),
            ratio: contrast(colour, over(valueOf(ground), surface)),
          },
        ]
      : isInk
        ? [
            { label: t.onSurface, ratio: contrast(onSurface, surface) },
            { label: t.onDesk, ratio: contrast(over(colour, desk), desk) },
          ]
        : letters !== undefined
          ? [{ label: shortName(letters), ratio: against(letters) }]
          : [
              { label: t.withText, ratio: against("--color-text") },
              ...(family === undefined
                ? []
                : [{ label: t.withInk, ratio: against(family) }]),
            ];
  const level = grade(Math.min(...measures.map((each) => each.ratio)));
  return (
    <figure className="pv-swatch">
      <div
        className="pv-swatch__chip"
        style={{ background: `var(${ground ?? name})` }}
      >
        {isLine ? null : (
          <span
            style={{
              color: `var(${
                ground !== undefined
                  ? name
                  : (letters ??
                    (isInk
                      ? "--color-on-solid"
                      : (family ?? "--color-text-strong")))
              })`,
            }}
          >
            Aa
          </span>
        )}
      </div>
      <figcaption>
        <strong>{shortName(name)}</strong>
        <span className="pv-swatch__value">
          <code>{value}</code>
          {isLine ? null : (
            <Badge
              size="row"
              tone={
                level === "AAA" || level === "AA"
                  ? "success"
                  : level === "large"
                    ? "warning"
                    : "neutral"
              }
            >
              {level === "large" ? t.large : level === "low" ? t.low : level}
            </Badge>
          )}
        </span>
        <Tallies
          aria-label={t.contrast}
          className="pv-swatch__contrast"
          items={measures.map(({ label, ratio }) => [label, ratio.toFixed(1)])}
        />
      </figcaption>
    </figure>
  );
}

function Colours({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  const rest = new Map(withPrefix(tokens, "--color-"));
  return (
    <DemoSection title={t.colours} note={t.coloursNote}>
      {families.map(([family, pattern]) => {
        const members = [...rest].filter(([name]) => pattern.test(name));
        for (const [name] of members) rest.delete(name);
        return (
          <div key={family} className="pv-tokens__family">
            <h4 className="ui-chrome">{t[family]}</h4>
            <div className="pv-swatches">
              {members.map(([name, value]) => (
                <Swatch key={name} name={name} value={value} tokens={tokens} />
              ))}
            </div>
          </div>
        );
      })}
    </DemoSection>
  );
}

const typeSamples: Readonly<
  Record<
    UiLanguage,
    { readonly font: string; readonly words: ReactNode; readonly text: string }
  >
> = {
  ja: {
    font: "--font-body",
    words: (
      <>
        会議の<b>要点</b>
      </>
    ),
    text: "打ち合わせで決まったことを、その場で短くまとめます。あとから読み返しても、誰が何をいつまでに進めるのかがすぐにわかります。",
  },
  zh: {
    font: "--font-body-zh",
    words: (
      <>
        会议<b>要点</b>
      </>
    ),
    text: "会上定下的事，当场就写成简短的记录。日后再看，谁在什么时候之前完成什么，一眼就能明白。",
  },
  ko: {
    font: "--font-body-ko",
    words: (
      <>
        회의 <b>요점</b>
      </>
    ),
    text: "회의에서 정한 내용을 그 자리에서 짧게 정리합니다. 나중에 다시 읽어도 누가 무엇을 언제까지 하는지 바로 알 수 있습니다.",
  },
  en: {
    font: "--font-body",
    words: (
      <>
        Meeting <b>notes</b>
      </>
    ),
    text: "Whatever the meeting settles is written down on the spot, in a few words. Read it again later and you still see who does what, and by when.",
  },
};

const firstFont = (list = "") => list.split(",")[0]?.replaceAll('"', "") ?? "";

function Type({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  return (
    <DemoSection title={t.type} note={t.typeNote}>
      <Wide>
        <Table fixed className="pv-type">
          <colgroup>
            <col style={{ width: 136 }} />
          </colgroup>
          <TableHeader>
            <TableRow>
              <TableHead>{t.size}</TableHead>
              {uiLanguages.map(([language, name]) => (
                <TableHead key={language}>
                  <span lang={language}>{name}</span>
                  <span className="pv-type__font">
                    {firstFont(tokens.get(typeSamples[language].font))}
                  </span>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {withPrefix(tokens, "--text-").map(([name, value]) => (
              <TableRow key={name}>
                <TableHead scope="row">
                  <span className="pv-token">
                    <Code>{name.replace("--", "")}</Code>
                    <span className="pv-token__value">{value}</span>
                  </span>
                </TableHead>
                {uiLanguages.map(([language]) => (
                  <TableCell
                    key={language}
                    lang={language}
                    style={{ fontSize: `var(${name})` }}
                  >
                    {typeSamples[language].words}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Wide>
      <div className="pv-type__texts">
        {uiLanguages.map(([language]) => (
          <p key={language} lang={language}>
            {typeSamples[language].text}
          </p>
        ))}
      </div>
    </DemoSection>
  );
}

function Space({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  return (
    <DemoSection title={t.space} note={t.spaceNote}>
      <div className="pv-spaces">
        {withPrefix(tokens, "--space-").map(([name, value]) => (
          <div key={name} className="pv-token">
            <Code>{name.replace("--", "")}</Code>
            <span className="pv-token__value">{value}</span>
            <i style={{ width: `var(${name})` }} />
          </div>
        ))}
      </div>
    </DemoSection>
  );
}

const radii = [
  "tag",
  "tool",
  "control",
  "section",
  "card",
  "dialog",
  "sheet",
] as const;

function Nested() {
  return (
    <div className="pv-parallel">
      <div className="pv-parallel__inner" />
    </div>
  );
}

function Corners({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  return (
    <>
      <DemoSection title={t.corners} note={t.cornersNote}>
        <div className="pv-corners">
          {radii.map((radius) => (
            <figure key={radius} className="pv-corner">
              <div
                style={{
                  borderRadius: `calc(var(--radius-${radius}) * var(--squircle-extent))`,
                }}
              />
              <figcaption>
                <span className="pv-token">
                  <Code>{`radius-${radius}`}</Code>
                  <span className="pv-token__value">
                    {tokens.get(`--radius-${radius}`)}
                  </span>
                </span>
                <span>{t[radius]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </DemoSection>
      <DemoSection title={t.parallel} note={t.parallelNote}>
        <DemoCompare>
          <DemoDo note={t.parallelDo}>
            <Nested />
          </DemoDo>
          <DemoDont note={t.parallelDont}>
            <Nested />
          </DemoDont>
        </DemoCompare>
      </DemoSection>
    </>
  );
}

type Around =
  "field" | "chips" | "chip" | "segments" | "toolbar" | "row" | "switchThumb";

const nestedSizes: readonly (readonly [
  around: Around,
  size: string | undefined,
  height: number,
  inset: number,
  inner: number,
  icon?: number,
])[] = [
  ["field", "large", 40, 6, 28, 16],
  ["field", "regular", 36, 5, 26, 16],
  ["field", "small", 32, 4, 24, 14],
  ["field", "compact", 28, 4, 20, 12],
  ["chips", undefined, 40, 6, 28],
  ["chip", undefined, 28, 4, 20, 12],
  ["segments", "large", 40, 4, 32, 16],
  ["segments", "regular", 36, 4, 28, 16],
  ["segments", "compact", 32, 4, 24, 14],
  ["toolbar", undefined, 40, 4, 32, 16],
  ["row", "regular", 56, 14, 28, 16],
  ["row", "compact", 40, 6, 28, 16],
  ["switchThumb", "regular", 24, 2, 20],
  ["switchThumb", "small", 20, 2, 16],
];

function NestedSizes() {
  const t = useTexts(tokenTexts);
  return (
    <DemoSection
      title={t.nested}
      props={["control-inset", "control-gap"]}
      note={t.nestedNote}
    >
      <Wide>
        <Table fixed>
          <colgroup>
            <col style={{ width: "40%" }} />
          </colgroup>
          <TableHeader>
            <TableRow>
              <TableHead>{t.around}</TableHead>
              <TableHead numeric>{t.height}</TableHead>
              <TableHead numeric>{t.inset}</TableHead>
              <TableHead numeric>{t.inner}</TableHead>
              <TableHead numeric>{t.icon}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {nestedSizes.map(([around, size, ...measures]) => (
              <TableRow key={`${around} ${size}`}>
                <TableHead scope="row">
                  <span className="pv-token">
                    {t[around]}
                    {size === undefined ? null : <Code>{size}</Code>}
                  </span>
                </TableHead>
                {[0, 1, 2, 3].map((column) => (
                  <TableCell key={column} numeric>
                    {measures[column]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Wide>
    </DemoSection>
  );
}

function Shadows({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  return (
    <DemoSection title={t.shadows}>
      <div className="pv-shadows">
        {withPrefix(tokens, "--shadow-").map(([name]) => (
          <figure key={name} className="pv-corner">
            <div style={{ boxShadow: `var(${name})` }} />
            <figcaption>
              <Code>{name.replace("--", "")}</Code>
            </figcaption>
          </figure>
        ))}
      </div>
    </DemoSection>
  );
}

const curves = [
  "--ease",
  "--ease-out",
  "--ease-in",
  "--ease-in-out",
  "--spring-snappy",
];

function curvePath(value: string): string | undefined {
  const numbers = /cubic-bezier\(([^)]+)\)/
    .exec(value)?.[1]
    ?.split(",")
    .map(Number);
  if (numbers?.length !== 4 || numbers.some(Number.isNaN)) return undefined;
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = numbers;
  return `M0,100 C${x1 * 100},${100 - y1 * 100} ${x2 * 100},${100 - y2 * 100} 100,0`;
}

function Motion({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  const [duration, setDuration] = useState("--duration-screen");
  const [moved, setMoved] = useState(false);
  return (
    <DemoSection title={t.motion} note={t.motionNote}>
      <div className="pv-motion__controls">
        <ScrollArea horizontal className="pv-wide pv-motion__durations">
          <SegmentedControl
            label={t.duration}
            options={withPrefix(tokens, "--duration-").map(([name, value]) => ({
              value: name,
              label: name.replace("--duration-", ""),
              count: timeInMs(value),
            }))}
            value={duration}
            onValueChange={setDuration}
          />
        </ScrollArea>
        <Button
          tone="primary"
          leading={<Icon icon={Play} size={16} />}
          onClick={() => setMoved((value) => !value)}
        >
          {t.play}
        </Button>
      </div>
      <div className="pv-motion" data-moved={moved || undefined}>
        {curves.map((name) => (
          <div key={name} className="pv-motion__row">
            <svg viewBox="-8 -8 116 116" aria-hidden>
              <path d="M0,100 L100,0" className="pv-motion__guide" />
              <path d={curvePath(tokens.get(name) ?? "")} />
            </svg>
            <Code>{name.replace("--", "")}</Code>
            <div className="pv-motion__track">
              <i
                style={{
                  transitionDuration: `var(${duration})`,
                  transitionTimingFunction: `var(${name})`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </DemoSection>
  );
}

export function TokensPage() {
  const t = useTexts(frameTexts);
  const tokens = useTokens();
  return (
    <ScrollArea
      className="pv-main"
      header={
        <header className="pv-top">
          <h1 className="pv-top__title">{t.tokens}</h1>
        </header>
      }
    >
      {tokens.size === 0 ? null : (
        <article className="pv-page">
          <ThemesSection />
          <Colours tokens={tokens} />
          <Type tokens={tokens} />
          <Space tokens={tokens} />
          <Corners tokens={tokens} />
          <NestedSizes />
          <Shadows tokens={tokens} />
          <Motion tokens={tokens} />
        </article>
      )}
    </ScrollArea>
  );
}
