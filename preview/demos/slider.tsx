import { useState } from "react";
import { Slider } from "../../registry/ui/slider";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "スライダー", zh: "滑块", en: "Slider" },
  group: "inputs",
  order: 13,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    withValue: "名前と値",
    percent: "割合で表示",
    disabled: "無効",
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
    basic: "基本用法",
    withValue: "带名称与数值",
    percent: "按百分比显示",
    disabled: "禁用",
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
    basic: "Basic",
    withValue: "With label and value",
    percent: "As a percentage",
    disabled: "Disabled",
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

function Basic() {
  const t = useTexts(texts);
  return (
    <Slider aria-label={t.volume} defaultValue={60} style={{ width: 360 }} />
  );
}

function WithValue() {
  const t = useTexts(texts);
  return (
    <Slider
      label={t.volume}
      showValue
      defaultValue={40}
      style={{ width: 360 }}
    />
  );
}

function Percent() {
  const t = useTexts(texts);
  return (
    <Slider
      label={t.share}
      showValue
      defaultValue={0.25}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 360 }}
    />
  );
}

function Range() {
  const t = useTexts(texts);
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <Slider
      label={t.hours}
      showValue={(_, [from, to]) => `${from}:00 – ${to}:00`}
      thumbLabels={[t.from, t.to]}
      min={0}
      max={24}
      minStepsBetweenValues={1}
      value={hours}
      onValueChange={setHours}
      style={{ width: 360 }}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Slider
      label={t.light}
      showValue
      defaultValue={70}
      disabled
      style={{ width: 360 }}
    />
  );
}

function ReadingSize() {
  const t = useTexts(texts);
  const [size, setSize] = useState(18);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Slider
        label={t.textSize}
        showValue={(_, [value]) => `${value}px`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        {t.text}
      </p>
    </div>
  );
}
export default function SliderDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.withValue} of={WithValue} />
      <Example title={t.percent} of={Percent} />
      <Example title={t.range} of={Range} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} of={ReadingSize} />
    </Examples>
  );
}
