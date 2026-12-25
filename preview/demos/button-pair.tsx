import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { ButtonPair } from "../../registry/ui/button-pair";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = {
  title: { ja: "ボタンのペア", zh: "按钮对", en: "Button pair" },
  group: "layout",
  order: 4,
};

const texts = defineTexts({
  ja: {
    forms: "三つの形",
    formsNote:
      "幅に応じて、二つとも文字、片方だけ矢印、上下に並ぶ形へ変わります。矢印は、重ねるかフォーカスすると文字と入れ替わります。",
    back: "一覧へ戻る",
    start: "会議を開始",
    scene: "カードの中で",
    prepare: "会議の準備",
    prepareText: "確認リストに8件あります。開始してからも追加できます。",
    width: "幅を切り替える",
  },
  zh: {
    forms: "三种形态",
    formsNote:
      "宽度决定形态：两个都显示文字、一个收成箭头、上下排列。悬停或聚焦时，箭头与文字互换。",
    back: "返回列表",
    start: "开始会议",
    scene: "在卡片里",
    prepare: "会议准备",
    prepareText: "确认清单里有 8 项，开始后也能继续添加。",
    width: "切换宽度",
  },
  en: {
    forms: "Three forms",
    formsNote:
      "By width: both with text, one as an arrow, or one above the other. Hover or focus swaps the arrow and the text.",
    back: "Back to the list",
    start: "Start meeting",
    scene: "In a card",
    prepare: "Getting ready",
    prepareText:
      "There are eight things on the checklist. You can add more once it has begun.",
    width: "Change the width",
  },
});

const widths = [360, 200, 140] as const;

function Pair() {
  const t = useTexts(texts);

  return (
    <ButtonPair
      first={{ label: t.back, icon: ArrowLeft, tone: "ghost" }}
      second={{ label: t.start, icon: ArrowRight, tone: "primary" }}
    />
  );
}

export default function ButtonPairDemo() {
  const t = useTexts(texts);

  const [narrow, setNarrow] = useState(false);
  return (
    <>
      <DemoSection title={t.forms} note={t.formsNote}>
        {widths.map((width) => (
          <DemoRow key={width} measure={`${width}px`}>
            <div style={{ width }}>
              <Pair />
            </div>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title={t.scene}>
        <div className="pv-desk">
          <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
            <CardHeader>
              <CardTitle>{t.prepare}</CardTitle>
            </CardHeader>
            {t.prepareText}
            <Pair />
          </Card>
          <Button
            tone="ghost"
            size="small"
            onClick={() => setNarrow((now) => !now)}
          >
            {t.width}
          </Button>
        </div>
      </DemoSection>
    </>
  );
}
