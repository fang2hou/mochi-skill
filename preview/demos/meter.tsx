import {
  Meter,
  MeterLabel,
  type MeterTone,
  MeterValue,
} from "../../registry/ui/meter";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./meter.css";

export const meta: DemoMeta = {
  title: { ja: "メーター", zh: "用量条", en: "Meter" },
  group: "display",
  order: 6,
};

const texts = defineTexts({
  ja: {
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

const tones: readonly MeterTone[] = [
  "accent",
  "success",
  "ai",
  "warning",
  "danger",
];

export default function MeterDemo() {
  const t = useTexts(texts);
  const storage: readonly (readonly [string, number, MeterTone])[] = [
    [t.audio, 18.4, "accent"],
    [t.attached, 41.2, "warning"],
    [t.exported, 2.6, "success"],
  ];
  return (
    <>
      <DemoSection title={t.tones} props={["tone"]} note={t.tonesNote}>
        {tones.map((tone, index) => (
          <DemoRow key={tone} name={tone}>
            <div className="pv-meter-width">
              <Meter value={20 + index * 16} tone={tone} label={t.usage} />
            </div>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-meter-scene">
          {storage.map(([name, used, tone]) => (
            <Meter key={name} value={used} max={50} tone={tone}>
              <MeterLabel>{name}</MeterLabel>
              <MeterValue>{() => `${used.toFixed(1)} GB`}</MeterValue>
            </Meter>
          ))}
        </div>
      </DemoSection>
    </>
  );
}
