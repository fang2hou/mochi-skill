import { useState } from "react";
import { ModelPicker } from "../../registry/ui/model-picker";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "モデルの選択", zh: "模型选择", en: "Model picker" },
  group: "agents",
  order: 3,
};

const texts = defineTexts({
  ja: {
    both: "モデルと考える時間",
    bothNote: "選び直しても幅が変わらないので、隣のボタンは動きません。",
    one: "モデルだけ",
    disabled: "無効",
    models: [
      ["standard", "標準", "ふだんの仕事に向いています"],
      ["fast", "高速", "短い質問にすぐ答えます"],
      ["deep", "熟考", "込み入った課題に時間をかけます"],
    ],
    efforts: [
      ["short", "短め", "すぐに答え始めます"],
      ["medium", "ふつう", "必要なだけ考えます"],
      ["long", "長め", "答えを何度も確かめます"],
    ],
  },
  zh: {
    both: "模型和思考时间",
    bothNote: "换了选项宽度也不变，旁边的按钮不会移动。",
    one: "只选模型",
    disabled: "禁用",
    models: [
      ["standard", "标准", "适合日常工作"],
      ["fast", "快速", "简短的问题马上回答"],
      ["deep", "深思", "遇到复杂的问题多花些时间"],
    ],
    efforts: [
      ["short", "较短", "很快开始回答"],
      ["medium", "适中", "需要多久就想多久"],
      ["long", "较长", "反复核对答案"],
    ],
  },
  en: {
    both: "Model and thinking time",
    bothNote:
      "The width stays the same whatever is chosen, so the buttons beside it do not move.",
    one: "Model only",
    disabled: "Disabled",
    models: [
      ["standard", "Standard", "For everyday work"],
      ["fast", "Fast", "Quick answers to short questions"],
      ["deep", "Thorough", "Takes its time over difficult work"],
    ],
    efforts: [
      ["short", "Brief", "Starts to answer at once"],
      ["medium", "Normal", "Thinks as long as it needs to"],
      ["long", "Long", "Checks its answer several times"],
    ],
  },
});

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

export default function ModelPickerDemo() {
  const t = useTexts(texts);
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  const models = optionsOf(t.models);
  const efforts = optionsOf(t.efforts);
  return (
    <>
      <DemoSection
        title={t.both}
        props={["models", "efforts"]}
        note={t.bothNote}
      >
        <DemoRow measure="32px">
          <ModelPicker
            models={models}
            model={model}
            onModelChange={setModel}
            efforts={efforts}
            effort={effort}
            onEffortChange={setEffort}
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.one} props={["models"]}>
        <DemoRow>
          <ModelPicker models={models} model={model} onModelChange={setModel} />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.disabled} props={["disabled"]}>
        <DemoRow>
          <ModelPicker
            disabled
            models={models}
            model={model}
            onModelChange={setModel}
            efforts={efforts}
            effort={effort}
            onEffortChange={setEffort}
          />
        </DemoRow>
      </DemoSection>
    </>
  );
}
