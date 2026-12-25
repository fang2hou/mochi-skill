import { Check, Play, Square } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import { Spinner } from "../../registry/ui/spinner";
import { StableText } from "../../registry/ui/stable-text";
import { Surface, type SurfaceTone } from "../../registry/ui/surface";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./shimmer-text.css";

export const meta: DemoMeta = {
  title: { ja: "光る文字", zh: "流光文字", en: "Shimmer text" },
  group: "motion",
  order: 4,
};

const texts = defineTexts({
  ja: {
    grounds: "どの面の上でも",
    groundsNote:
      "文字の上を、白い光がゆっくり通り過ぎます。濃い文字は光の中で明るくなり、淡い文字は少し落ち着いた色から白く輝きます。",
    thinking: "考えています",
    reading: "資料を読んでいます",
    writing: "返信を書いています",
    checking: "数字を確認しています",
    lines: "数行にわたる文",
    linesNote: "一つの光が、すべての行を一緒に通ります。",
    paragraph:
      "先週の会議の議事録と、営業部から届いた三つの見積書を読み比べています。金額の違いが大きい項目を先にまとめ、残りは一覧にします。",
    heading: "来期の予算案を準備しています",
    tuning: "速さと色",
    tuningNote:
      "この三つは、文字そのものか、それを囲む要素に CSS で指定します。",
    end: "光の消えかた",
    endNote:
      "作業が終わると光はその場で薄れ、文字だけが残ります。動きを減らす設定では、文字ははじめから動きません。",
    comparing: "見積書を比べています",
    compared: "見積書を比べました",
    start: "もう一度",
    stop: "止める",
  },
  zh: {
    grounds: "在任何底色上",
    groundsNote:
      "一道白光缓缓掠过文字。深色的字在光中变亮，浅色的字平时稍暗，光到之处变为纯白。",
    thinking: "正在思考",
    reading: "正在阅读资料",
    writing: "正在撰写回复",
    checking: "正在核对数字",
    lines: "多行文字",
    linesNote: "同一道光一起经过每一行。",
    paragraph:
      "正在对照上周的会议纪要和销售部发来的三份报价单。先整理出金额相差较大的项目，其余的列成清单，方便之后逐项确认。",
    heading: "正在准备下一季度的预算方案",
    tuning: "速度与颜色",
    tuningNote: "这三项用 CSS 写在文字本身或外层元素上即可。",
    end: "光如何结束",
    endNote:
      "工作完成后，光在原处渐渐淡去，只留下文字。系统设为减少动态效果时，文字始终静止。",
    comparing: "正在比较报价单",
    compared: "报价单已比较完",
    start: "再来一次",
    stop: "停止",
  },
  en: {
    grounds: "On every ground",
    groundsNote:
      "White light passes slowly over the words. Dark letters brighten in it; light ones rest a little dimmer and turn fully white.",
    thinking: "Thinking",
    reading: "Reading the files",
    writing: "Writing the reply",
    checking: "Checking the figures",
    lines: "Several lines",
    linesNote: "One light passes over all the lines together.",
    paragraph:
      "Comparing the minutes of last week’s meeting with the three quotes from the sales team. The items that differ most come first; the rest will follow as a list.",
    heading: "Preparing next quarter’s budget",
    tuning: "Speed and colour",
    tuningNote:
      "All three are set in CSS, on the words or on anything around them.",
    end: "How the light ends",
    endNote:
      "Once the work is done the light fades where it is and the words remain. With reduced motion they never move.",
    comparing: "Comparing the quotes",
    compared: "Compared the quotes",
    start: "Again",
    stop: "Stop",
  },
});

const workMs = 5200;

export default function ShimmerTextDemo() {
  const t = useTexts(texts);
  const grounds: readonly (readonly [SurfaceTone, string])[] = [
    ["surface", t.thinking],
    ["subtle", t.reading],
    ["sunken", t.checking],
    ["accent", t.writing],
    ["ai", t.thinking],
    ["success", t.checking],
    ["danger", t.reading],
  ];
  return (
    <>
      <DemoSection title={t.grounds} note={t.groundsNote}>
        <div className="pv-shimmer-text-grounds">
          {grounds.map(([tone, words]) => (
            <Surface
              key={tone}
              tone={tone}
              radius="control"
              outlined={tone === "surface"}
              className="pv-shimmer-text-ground"
            >
              <ShimmerText>{words}</ShimmerText>
            </Surface>
          ))}
          <Surface
            radius="control"
            outlined
            className="pv-shimmer-text-ground pv-shimmer-text-ground--quiet"
          >
            <ShimmerText>{t.reading}</ShimmerText>
          </Surface>
          <div className="pv-shimmer-text-ground pv-shimmer-text-ground--dark">
            <ShimmerText>{t.writing}</ShimmerText>
          </div>
        </div>
      </DemoSection>
      <DemoSection title={t.lines} note={t.linesNote}>
        <DemoRow>
          <p className="pv-shimmer-text-lines">
            <ShimmerText>{t.paragraph}</ShimmerText>
          </p>
        </DemoRow>
        <DemoRow>
          <ShimmerText className="pv-shimmer-text-large">
            {t.heading}
          </ShimmerText>
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.tuning} note={t.tuningNote}>
        <DemoRow name="--shimmer-duration" measure="5s">
          <span className="pv-shimmer-text-slow">
            <ShimmerText>{t.checking}</ShimmerText>
          </span>
        </DemoRow>
        <DemoRow name="--shimmer-spread" measure="120px">
          <span className="pv-shimmer-text-wide">
            <ShimmerText>{t.checking}</ShimmerText>
          </span>
        </DemoRow>
        <DemoRow name="--shimmer-color" measure="--color-ai-strong">
          <span className="pv-shimmer-text-violet">
            <ShimmerText>{t.checking}</ShimmerText>
          </span>
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.end} props={["active"]} note={t.endNote}>
        <Work />
      </DemoSection>
    </>
  );
}

function Work() {
  const t = useTexts(texts);
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), workMs);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div className="pv-shimmer-text-scene">
      <span className="pv-shimmer-text-status" role="status">
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? t.comparing : t.compared}
        </ShimmerText>
      </span>
      <Button
        tone="ghost"
        size="small"
        leading={<Icon icon={working ? Square : Play} size={14} />}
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
