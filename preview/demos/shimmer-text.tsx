import { Check, Play } from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon, StopGlyph } from "../../registry/ui/icon";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import { Spinner } from "../../registry/ui/spinner";
import { StableText } from "../../registry/ui/stable-text";
import { Surface } from "../../registry/ui/surface";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "光る文字", zh: "流光文字", en: "Shimmer text" },
  group: "motion",
  order: 4,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "文字の上を、白い光がゆっくり通り過ぎます。",
    grounds: "どの面の上でも",
    groundsNote:
      "濃い文字は光の中で明るくなり、淡い文字は少し落ち着いた色から白く輝きます。",
    quiet: "淡い文字",
    dark: "濃い地の上",
    thinking: "考えています",
    reading: "資料を読んでいます",
    writing: "返信を書いています",
    checking: "数字を確認しています",
    lines: "数行にわたる文",
    linesNote: "一つの光が、すべての行を一緒に通ります。",
    paragraph:
      "先週の会議の議事録と、営業部から届いた三つの見積書を読み比べています。金額の違いが大きい項目を先にまとめ、残りは一覧にします。",
    large: "大きな見出し",
    heading: "来期の予算案を準備しています",
    slow: "速さを変える",
    wide: "光の幅を変える",
    colour: "光の色を変える",
    cssNote: "CSS の変数は、文字そのものか、それを囲む要素に指定します。",
    end: "光の消えかた",
    endNote:
      "作業が終わると光はその場で薄れ、動きを減らす設定でははじめから動きません。",
    comparing: "見積書を比べています",
    compared: "見積書を比べました",
    start: "もう一度",
    stop: "止める",
  },
  zh: {
    basic: "基本用法",
    basicNote: "一道白光缓缓掠过文字。",
    grounds: "在任何底色上",
    groundsNote: "深色的字在光中变亮，浅色的字平时稍暗，光到之处变为纯白。",
    quiet: "浅色文字",
    dark: "深色底色上",
    thinking: "正在思考",
    reading: "正在阅读资料",
    writing: "正在撰写回复",
    checking: "正在核对数字",
    lines: "多行文字",
    linesNote: "同一道光一起经过每一行。",
    paragraph:
      "正在对照上周的会议纪要和销售部发来的三份报价单。先整理出金额相差较大的项目，其余的列成清单，方便之后逐项确认。",
    large: "大标题",
    heading: "正在准备下一季度的预算方案",
    slow: "调整速度",
    wide: "调整光的宽度",
    colour: "调整光的颜色",
    cssNote: "CSS 变量写在文字本身或外层元素上即可。",
    end: "光如何结束",
    endNote: "工作完成后光在原处淡去，系统设为减少动态效果时文字始终静止。",
    comparing: "正在比较报价单",
    compared: "报价单已比较完",
    start: "再来一次",
    stop: "停止",
  },
  en: {
    basic: "Basic",
    basicNote: "White light passes slowly over the words.",
    grounds: "On every ground",
    groundsNote:
      "Dark letters brighten in the light; light ones rest a little dimmer and turn fully white.",
    quiet: "Quiet words",
    dark: "On a dark ground",
    thinking: "Thinking",
    reading: "Reading the files",
    writing: "Writing the reply",
    checking: "Checking the figures",
    lines: "Several lines",
    linesNote: "One light passes over all the lines together.",
    paragraph:
      "Comparing the minutes of last week’s meeting with the three quotes from the sales team. The items that differ most come first; the rest will follow as a list.",
    large: "A large heading",
    heading: "Preparing next quarter’s budget",
    slow: "Another speed",
    wide: "A wider light",
    colour: "Another colour",
    cssNote: "Set the CSS variable on the words or on anything around them.",
    end: "How the light ends",
    endNote:
      "Once the work is done the light fades where it is; with reduced motion it never moves.",
    comparing: "Comparing the quotes",
    compared: "Compared the quotes",
    start: "Again",
    stop: "Stop",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <ShimmerText>{t.thinking}</ShimmerText>;
}

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

function Grounds() {
  const t = useTexts(texts);
  return (
    <Variants by="tone" wide>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>{t.thinking}</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>{t.reading}</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>{t.checking}</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>{t.writing}</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>{t.thinking}</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>{t.checking}</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>{t.reading}</ShimmerText>
      </Surface>
    </Variants>
  );
}

function Quiet() {
  const t = useTexts(texts);
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>{t.reading}</ShimmerText>
    </span>
  );
}

function OnDark() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        padding: "var(--space-8) var(--space-12)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-accent)",
        color: "var(--color-on-solid)",
        fontWeight: 700,
      }}
    >
      <ShimmerText>{t.writing}</ShimmerText>
    </div>
  );
}

function SeveralLines() {
  const t = useTexts(texts);
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "24px",
      }}
    >
      <ShimmerText>{t.paragraph}</ShimmerText>
    </p>
  );
}

function Large() {
  const t = useTexts(texts);
  return (
    <span
      style={{
        fontSize: "var(--text-4xl)",
        fontWeight: 700,
        lineHeight: "32px",
      }}
    >
      <ShimmerText>{t.heading}</ShimmerText>
    </span>
  );
}

function Slower() {
  const t = useTexts(texts);
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      {t.checking}
    </ShimmerText>
  );
}

function Wider() {
  const t = useTexts(texts);
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      {t.checking}
    </ShimmerText>
  );
}

function Coloured() {
  const t = useTexts(texts);
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      {t.checking}
    </ShimmerText>
  );
}

function Ending() {
  const t = useTexts(texts);
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), 5200);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <span
        role="status"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-4)",
          color: "var(--color-text-2)",
        }}
      >
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? t.comparing : t.compared}
        </ShimmerText>
      </span>
      <Button
        tone="ghost"
        size="small"
        leading={
          working ? <StopGlyph size={14} /> : <Icon icon={Play} size={14} />
        }
        onClick={() => setWorking(!working)}
      >
        <StableText
          current={working ? t.stop : t.start}
          variants={[t.stop, t.start]}
          align="center"
        />
      </Button>
    </div>
  );
}

export default function ShimmerTextDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.grounds} note={t.groundsNote} of={Grounds} />
      <Example title={t.quiet} of={Quiet} />
      <Example title={t.dark} of={OnDark} />
      <Example title={t.lines} note={t.linesNote} of={SeveralLines} />
      <Example title={t.large} of={Large} />
      <Example title={t.slow} note={t.cssNote} of={Slower} />
      <Example title={t.wide} of={Wider} />
      <Example title={t.colour} of={Coloured} />
      <Example title={t.end} note={t.endNote} of={Ending} />
    </Examples>
  );
}
