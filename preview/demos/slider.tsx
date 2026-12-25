import { useState } from "react";
import { Slider } from "../../registry/ui/slider";
import { DemoSection, type DemoMeta, defineTexts, useTexts } from "../src/demo";
import "./slider.css";

export const meta: DemoMeta = {
  title: { ja: "スライダー", zh: "滑块", en: "Slider" },
  group: "inputs",
  order: 13,
};

const texts = defineTexts({
  ja: {
    forms: "書式",
    volume: "音量",
    share: "割合",
    light: "明るさ",
    range: "範囲",
    hours: "受付時間",
    from: "開始",
    to: "終了",
    scene: "文字の大きさ",
    textSize: "文字の大きさ",
    text: "読みやすい大きさに合わせてください。",
  },
  zh: {
    forms: "形式",
    volume: "音量",
    share: "比例",
    light: "亮度",
    range: "范围",
    hours: "受理时间",
    from: "开始",
    to: "结束",
    scene: "阅读字号",
    textSize: "文字大小",
    text: "调到你读着舒服的大小。",
  },
  en: {
    forms: "Formats",
    volume: "Volume",
    share: "Share",
    light: "Brightness",
    range: "Range",
    hours: "Opening hours",
    from: "From",
    to: "To",
    scene: "Reading size",
    textSize: "Text size",
    text: "Set it to a size you find easy to read.",
  },
});

export default function SliderDemo() {
  const t = useTexts(texts);
  const [size, setSize] = useState(18);
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <>
      <DemoSection title={t.forms}>
        <div className="pv-slider-column">
          <Slider aria-label={t.volume} defaultValue={60} />
          <Slider label={t.volume} showValue defaultValue={40} />
          <Slider
            label={t.share}
            showValue
            defaultValue={0.25}
            min={0}
            max={1}
            step={0.05}
            format={{ style: "percent" }}
          />
          <Slider label={t.light} showValue defaultValue={70} disabled />
        </div>
      </DemoSection>
      <DemoSection title={t.range}>
        <div className="pv-slider-column">
          <Slider
            label={t.hours}
            showValue={(_, [from, to]) => `${from}:00 – ${to}:00`}
            thumbLabels={[t.from, t.to]}
            min={0}
            max={24}
            minStepsBetweenValues={1}
            value={hours}
            onValueChange={setHours}
          />
        </div>
      </DemoSection>
      <DemoSection title={t.scene}>
        <div className="pv-slider-column">
          <Slider
            label={t.textSize}
            showValue={(_, [value]) => `${value}px`}
            min={12}
            max={28}
            value={size}
            onValueChange={setSize}
          />
          <p className="pv-slider-text" style={{ fontSize: size }}>
            {t.text}
          </p>
        </div>
      </DemoSection>
    </>
  );
}
