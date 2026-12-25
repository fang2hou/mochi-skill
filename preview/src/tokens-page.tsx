import { Play } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { contrast, grade, luminance, over, parseColour } from "./colour";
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
    [...names].map((name) => [name, computed.getPropertyValue(name).trim()]),
  );
}

function useTokens(): Tokens {
  const [tokens, setTokens] = useState<Tokens>(new Map());
  useLayoutEffect(() => setTokens(readTokens()), []);
  return tokens;
}

const withPrefix = (tokens: Tokens, prefix: string) =>
  [...tokens].filter(([name]) => name.startsWith(prefix));

const colourFamilies: readonly (readonly [string, RegExp])[] = [
  ["文字", /^--color-text/],
  ["强调", /^--color-accent/],
  ["危险", /^--color-danger/],
  ["警告", /^--color-warning/],
  ["成功", /^--color-success/],
  ["AI", /^--color-ai/],
  ["边框与控件", /^--color-(border|check|scrollbar|control)/],
  ["表面", /^--color-/],
];

const linePattern = /^--color-(border|check|scrollbar)|-line$|-border$/;
const semanticPattern = /^--color-(accent|danger|warning|success|ai)/;

function ContrastChip({
  label,
  ratio,
}: {
  readonly label: string;
  readonly ratio: number;
}) {
  const level = grade(ratio);
  return (
    <span className="pv-contrast" data-level={level}>
      {label} <b>{ratio.toFixed(1)}</b> {level}
    </span>
  );
}

function Swatch({
  name,
  value,
  tokens,
}: {
  readonly name: string;
  readonly value: string;
  readonly tokens: Tokens;
}) {
  const surface = parseColour(tokens.get("--color-surface") ?? "#fff");
  const desk = over(parseColour(tokens.get("--color-desk") ?? "#fff"), surface);
  const text = parseColour(tokens.get("--color-text") ?? "#000");
  const colour = parseColour(value);
  const onSurface = over(colour, surface);
  const isLine = linePattern.test(name);
  const isInk = name.startsWith("--color-text") || luminance(onSurface) < 0.3;
  const family = semanticPattern.exec(name)?.[0];
  const familyInk =
    family === undefined || family === name ? undefined : tokens.get(family);
  return (
    <figure className="pv-swatch">
      <div className="pv-swatch__chip" style={{ background: `var(${name})` }}>
        {isLine ? null : (
          <span
            style={{
              color: isInk
                ? "var(--color-surface)"
                : "var(--color-text-strong)",
            }}
          >
            文字 Aa
          </span>
        )}
      </div>
      <figcaption>
        <strong>{name.replace("--color-", "")}</strong>
        <code>{value}</code>
        <span className="pv-swatch__contrast">
          {isLine ? (
            <span className="pv-contrast" data-level="线">
              与 surface <b>{contrast(onSurface, surface).toFixed(1)}</b>
            </span>
          ) : isInk ? (
            <>
              <ContrastChip
                label="surface 上"
                ratio={contrast(onSurface, surface)}
              />
              <ContrastChip
                label="desk 上"
                ratio={contrast(over(colour, desk), desk)}
              />
            </>
          ) : (
            <>
              <ContrastChip
                label="text"
                ratio={contrast(over(text, onSurface), onSurface)}
              />
              {familyInk === undefined || family === undefined ? null : (
                <ContrastChip
                  label={family.replace("--color-", "")}
                  ratio={contrast(
                    over(parseColour(familyInk), onSurface),
                    onSurface,
                  )}
                />
              )}
            </>
          )}
        </span>
      </figcaption>
    </figure>
  );
}

function Colours({ tokens }: { readonly tokens: Tokens }) {
  const rest = new Map(withPrefix(tokens, "--color-"));
  return (
    <section className="pv-tokens__section">
      <h2>颜色</h2>
      <p>
        墨与金：强调色是深褐色的墨，用于主要按钮、选中和链接；金色只作浅底（accent-tint、accent-line），从不当文字或实底。强调、危险、警告、成功与
        AI 走同一把明度梯子：深色作文字与实底，tint 与 fill 作浅底，line
        作描边，所以任何一档换一个角色，对比度都不变。
      </p>
      <p>
        深色给出它作为文字时在 surface 与 desk 上的对比度；浅色给出 text
        与同族深色写在它上面时的对比度；线条只给出它与 surface 的对比度。4.5
        以上为 AA，7 以上为 AAA。
      </p>
      {colourFamilies.map(([title, pattern]) => {
        const members = [...rest].filter(([name]) => pattern.test(name));
        for (const [name] of members) rest.delete(name);
        if (members.length === 0) return null;
        return (
          <div key={title} className="pv-tokens__family">
            <h3>{title}</h3>
            <div className="pv-swatches">
              {members.map(([name, value]) => (
                <Swatch key={name} name={name} value={value} tokens={tokens} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

function Type({ tokens }: { readonly tokens: Tokens }) {
  return (
    <section className="pv-tokens__section">
      <h2>字号</h2>
      <p>
        <code>{tokens.get("--font-body")}</code>，字重 400、500、700。
      </p>
      <div className="pv-type">
        {withPrefix(tokens, "--text-").map(([name, value]) => (
          <div key={name} className="pv-type__row">
            <code>{name}</code>
            <span className="pv-type__size">{value}</span>
            <span style={{ fontSize: `var(${name})` }}>
              会議の要点をまとめました
              <b> 決定事項 3 件</b>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Spacing({ tokens }: { readonly tokens: Tokens }) {
  return (
    <section className="pv-tokens__section">
      <h2>间距</h2>
      <p>每一级相差 2px，--space-6 即 12px。</p>
      <div className="pv-spacing">
        {withPrefix(tokens, "--space-").map(([name, value]) => (
          <div key={name} className="pv-spacing__row">
            <code>{name}</code>
            <span className="pv-type__size">{value}</span>
            <i style={{ width: `var(${name})` }} />
          </div>
        ))}
      </div>
    </section>
  );
}

const radiusNotes: Readonly<Record<string, string>> = {
  "--radius-tag": "24px 以下的按钮、标签",
  "--radius-tool": "32–36px 的按钮",
  "--radius-control": "包住按钮的容器、输入框",
  "--radius-section": "分区",
  "--radius-card": "卡片",
  "--radius-dialog": "对话框",
  "--radius-sheet": "抽屉",
};

function Corners({ tokens }: { readonly tokens: Tokens }) {
  const extent = tokens.get("--squircle-extent") ?? "1";
  return (
    <section className="pv-tokens__section">
      <h2>圆角</h2>
      <p>
        所有圆角都是超椭圆：<code>corner-shape: squircle</code>，半径乘以{" "}
        <code>--squircle-extent</code>（{extent}）。绝不使用胶囊形。
      </p>
      <div className="pv-corners">
        {Object.entries(radiusNotes).map(([name, note]) => (
          <figure key={name} className="pv-corner">
            <div
              style={{
                borderRadius: `calc(var(${name}) * var(--squircle-extent))`,
              }}
            />
            <figcaption>
              <code>{name}</code>
              <span>
                {tokens.get(name)} · {note}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <h3>平行规则</h3>
      <p>
        容器与按钮相距 4px 时，外圆角 = 内圆角 + 间距（10 + 4 =
        14），两条边才会一路平行。下图放大 4 倍。
      </p>
      <div className="pv-parallel">
        <figure>
          <div className="pv-parallel__outer">
            <div className="pv-parallel__inner" />
            <span className="pv-parallel__gap" aria-hidden />
          </div>
          <figcaption>
            <b>平行</b>外 14 · 内 10 · 间距 4
          </figcaption>
        </figure>
        <figure data-wrong>
          <div className="pv-parallel__outer">
            <div className="pv-parallel__inner" />
            <span className="pv-parallel__gap" aria-hidden />
          </div>
          <figcaption>
            <b>不平行</b>内外同为 10，转角处间距变宽
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Shadows({ tokens }: { readonly tokens: Tokens }) {
  return (
    <section className="pv-tokens__section">
      <h2>阴影</h2>
      <div className="pv-shadows">
        {withPrefix(tokens, "--shadow-").map(([name]) => (
          <figure key={name}>
            <div style={{ boxShadow: `var(${name})` }} />
            <figcaption>
              <code>{name}</code>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const curveNames = [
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

function Motion({ tokens }: { readonly tokens: Tokens }) {
  const durations = [
    ...withPrefix(tokens, "--duration-"),
    ["慢放", "1200ms"] as const,
  ];
  const [duration, setDuration] = useState("--duration-screen");
  const [moved, setMoved] = useState(false);
  const time = durations.find(([name]) => name === duration)?.[1] ?? "240ms";
  return (
    <section className="pv-tokens__section">
      <h2>动效</h2>
      <p>
        一切变化都有过渡，出现与消失各用自己的曲线。选一个时长，再按播放比较几条曲线。
      </p>
      <div className="pv-motion__controls">
        <div
          className="pv-motion__durations"
          role="radiogroup"
          aria-label="时长"
        >
          {durations.map(([name, value]) => (
            <button
              key={name}
              type="button"
              role="radio"
              aria-checked={duration === name}
              className="pv-motion__duration"
              onClick={() => setDuration(name)}
            >
              <span>{name.replace("--duration-", "")}</span>
              <b>{value}</b>
            </button>
          ))}
        </div>
        <Button
          tone="primary"
          leading={<Icon icon={Play} size={16} />}
          onClick={() => setMoved((value) => !value)}
        >
          播放
        </Button>
      </div>
      <div className="pv-motion" data-moved={moved || undefined}>
        {curveNames.map((name) => {
          const value = tokens.get(name) ?? "";
          const path = curvePath(value);
          return (
            <div key={name} className="pv-motion__row">
              <svg viewBox="-8 -28 116 156" aria-hidden>
                <path d="M0,100 L100,0" className="pv-motion__guide" />
                {path === undefined ? null : <path d={path} />}
              </svg>
              <div className="pv-motion__text">
                <code>{name}</code>
                <span>{value}</span>
              </div>
              <div className="pv-motion__track">
                <i
                  style={{
                    transitionDuration: time,
                    transitionTimingFunction: `var(${name})`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function TokensPage() {
  const tokens = useTokens();
  if (tokens.size === 0) return null;
  return (
    <div className="pv-tokens">
      <Colours tokens={tokens} />
      <Type tokens={tokens} />
      <Spacing tokens={tokens} />
      <Corners tokens={tokens} />
      <Shadows tokens={tokens} />
      <Motion tokens={tokens} />
    </div>
  );
}
