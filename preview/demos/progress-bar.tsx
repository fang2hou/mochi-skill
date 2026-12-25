import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  ProgressBar,
  ProgressLabel,
  type ProgressTone,
  ProgressValue,
} from "../../registry/ui/progress-bar";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./progress-bar.css";

export const meta: DemoMeta = { title: "进度条", group: "展示", order: 5 };

const tones: readonly ProgressTone[] = [
  "success",
  "accent",
  "ai",
  "warning",
  "danger",
];
const fileCount = 8;

export default function ProgressBarDemo() {
  const [finished, setFinished] = useState(3);
  return (
    <>
      <DemoSection title="色调" note="tone">
        {tones.map((tone, index) => (
          <DemoRow key={tone} label={tone}>
            <div className="pv-progress-bar-width">
              <ProgressBar
                value={(index + 1) * 18}
                tone={tone}
                label="取り込みの進捗"
              />
            </div>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection
        title="边界"
        note="空、极小、完成，以及长度未知（value 为 null）"
      >
        {[0, 2, 100, null].map((value) => (
          <DemoRow key={value} label={value === null ? "null" : `${value}%`}>
            <div className="pv-progress-bar-width">
              <ProgressBar value={value} label="読み込みの進捗" />
            </div>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="场景" note="带名称和数值，数字变化时宽度不变">
        <div className="pv-progress-bar-scene">
          <ProgressBar value={finished} max={fileCount}>
            <ProgressLabel>資料を取り込んでいます</ProgressLabel>
            <ProgressValue>{() => `${finished}/${fileCount}件`}</ProgressValue>
          </ProgressBar>
          <div className="pv-progress-bar-actions">
            <Button
              tone="ghost"
              size="small"
              disabled={finished === 0}
              onClick={() => setFinished(finished - 1)}
            >
              1件戻す
            </Button>
            <Button
              tone="primary"
              size="small"
              disabled={finished === fileCount}
              onClick={() => setFinished(finished + 1)}
            >
              1件進める
            </Button>
          </div>
        </div>
      </DemoSection>
    </>
  );
}
