import { Meter, MeterLabel, MeterValue } from "../../registry/ui/meter";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メーター", zh: "用量条", en: "Meter" },
  group: "display",
  order: 6,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    withLabel: "名前と値を添える",
    tones: "色調",
    tonesNote:
      "量がどれだけを占めるかを示します。進み具合には進捗バーを使います。",
    usage: "使用量",
    scene: "保存容量",
    sceneNote: "それぞれ 50 GB まで使えます。",
    audio: "録音データ",
    attached: "添付ファイル",
    exported: "書き出し",
  },
  zh: {
    basic: "基本用法",
    withLabel: "带名称和数值",
    tones: "色调",
    tonesNote: "表示一个量占了多少。表示进展请用进度条。",
    usage: "用量",
    scene: "存储空间",
    sceneNote: "每一类最多可用 50 GB。",
    audio: "录音",
    attached: "附件",
    exported: "导出文件",
  },
  en: {
    basic: "Basic",
    withLabel: "With a name and a value",
    tones: "Tones",
    tonesNote:
      "Shows how much of something is taken. For progress, use the progress bar.",
    usage: "Usage",
    scene: "Storage",
    sceneNote: "Each kind can take up to 50 GB.",
    audio: "Recordings",
    attached: "Attachments",
    exported: "Exports",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Meter value={60} label={t.usage} style={{ width: 320 }} />;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone" wide>
      <Meter tone="accent" value={20} label={t.usage} style={{ width: 200 }} />
      <Meter tone="success" value={36} label={t.usage} style={{ width: 200 }} />
      <Meter tone="ai" value={52} label={t.usage} style={{ width: 200 }} />
      <Meter tone="warning" value={68} label={t.usage} style={{ width: 200 }} />
      <Meter tone="danger" value={84} label={t.usage} style={{ width: 200 }} />
    </Variants>
  );
}

function WithLabel() {
  const t = useTexts(texts);
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>{t.attached}</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}

function Storage() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>{t.audio}</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>{t.attached}</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>{t.exported}</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}

export default function MeterDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.tonesNote} of={Basic} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.withLabel} of={WithLabel} />
      <Example title={t.scene} note={t.sceneNote} of={Storage} />
    </Examples>
  );
}
