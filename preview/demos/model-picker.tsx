import { useState } from "react";
import { ModelPicker } from "../../registry/ui/model-picker";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "モデルの選択", zh: "模型选择", en: "Model picker" },
  group: "agents",
  order: 3,
};

const texts = defineTexts({
  ja: {
    basic: "モデルだけ",
    effort: "モデルと考える時間",
    effortNote: "選び直しても幅が変わらないので、隣のボタンは動きません。",
    disabled: "無効",
    standard: "標準",
    standardNote: "ふだんの仕事に向いています",
    fast: "高速",
    fastNote: "短い質問にすぐ答えます",
    deep: "熟考",
    deepNote: "込み入った課題に時間をかけます",
    short: "短め",
    shortNote: "すぐに答え始めます",
    medium: "ふつう",
    mediumNote: "必要なだけ考えます",
    long: "長め",
    longNote: "答えを何度も確かめます",
  },
  zh: {
    basic: "只选模型",
    effort: "模型和思考时间",
    effortNote: "换了选项宽度也不变，旁边的按钮不会移动。",
    disabled: "禁用",
    standard: "标准",
    standardNote: "适合日常工作",
    fast: "快速",
    fastNote: "简短的问题马上回答",
    deep: "深思",
    deepNote: "遇到复杂的问题多花些时间",
    short: "较短",
    shortNote: "很快开始回答",
    medium: "适中",
    mediumNote: "需要多久就想多久",
    long: "较长",
    longNote: "反复核对答案",
  },
  en: {
    basic: "Model only",
    effort: "Model and thinking time",
    effortNote:
      "The width stays the same whatever is chosen, so the buttons beside it do not move.",
    disabled: "Disabled",
    standard: "Standard",
    standardNote: "For everyday work",
    fast: "Fast",
    fastNote: "Quick answers to short questions",
    deep: "Thorough",
    deepNote: "Takes its time over difficult work",
    short: "Brief",
    shortNote: "Starts to answer at once",
    medium: "Normal",
    mediumNote: "Thinks as long as it needs to",
    long: "Long",
    longNote: "Checks its answer several times",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: t.standard, note: t.standardNote },
        { value: "fast", label: t.fast, note: t.fastNote },
        { value: "deep", label: t.deep, note: t.deepNote },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}

function WithEffort() {
  const t = useTexts(texts);
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: t.standard, note: t.standardNote },
        { value: "fast", label: t.fast, note: t.fastNote },
        { value: "deep", label: t.deep, note: t.deepNote },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: t.short, note: t.shortNote },
        { value: "medium", label: t.medium, note: t.mediumNote },
        { value: "long", label: t.long, note: t.longNote },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: t.standard }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: t.medium }]}
      effort="medium"
    />
  );
}

export default function ModelPickerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.effort} note={t.effortNote} of={WithEffort} />
      <Example title={t.disabled} of={Disabled} />
    </Examples>
  );
}
