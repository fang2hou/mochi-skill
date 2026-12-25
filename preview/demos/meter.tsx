import {
  Meter,
  MeterLabel,
  type MeterTone,
  MeterValue,
} from "../../registry/ui/meter";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./meter.css";

export const meta: DemoMeta = { title: "用量条", group: "展示", order: 6 };

const tones: readonly MeterTone[] = [
  "accent",
  "success",
  "ai",
  "warning",
  "danger",
];

const storage: readonly (readonly [string, number, MeterTone])[] = [
  ["録音データ", 18.4, "accent"],
  ["添付ファイル", 41.2, "warning"],
  ["書き出し", 2.6, "success"],
];

export default function MeterDemo() {
  return (
    <>
      <DemoSection title="色调" note="表示一个量占多少，不表示进展">
        {tones.map((tone, index) => (
          <DemoRow key={tone} label={tone}>
            <div className="pv-meter-width">
              <Meter value={20 + index * 16} tone={tone} label="使用量" />
            </div>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="场景" note="存储空间">
        <div className="pv-meter-scene">
          {storage.map(([name, used, tone]) => (
            <Meter key={name} value={used} max={50} tone={tone}>
              <MeterLabel>{name}</MeterLabel>
              <MeterValue>{() => `${used.toFixed(1)} / 50.0 GB`}</MeterValue>
            </Meter>
          ))}
        </div>
      </DemoSection>
    </>
  );
}
