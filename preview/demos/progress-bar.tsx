import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  ProgressBar,
  ProgressLabel,
  type ProgressTone,
  ProgressValue,
} from "../../registry/ui/progress-bar";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./progress-bar.css";

export const meta: DemoMeta = {
  title: { ja: "進捗バー", zh: "进度条", en: "Progress bar" },
  group: "display",
  order: 5,
};

const texts = defineTexts({
  ja: {
    tones: "色調",
    importing: "取り込みの進捗",
    edges: "端の値",
    edgesNote: "空、わずか、完了、そして長さがわからないときです。",
    loading: "読み込みの進捗",
    scene: "資料の取り込み",
    sceneNote: "数字が変わっても幅は変わりません。",
    files: "資料を取り込んでいます",
    done: (done: number, all: number) => `${all}件中${done}件`,
    back: "1件戻す",
    forward: "1件進める",
  },
  zh: {
    tones: "色调",
    importing: "导入进度",
    edges: "边界",
    edgesNote: "空、极小、完成，以及长度未知。",
    loading: "读取进度",
    scene: "导入资料",
    sceneNote: "数字变化时宽度不变。",
    files: "正在导入资料",
    done: (done: number, all: number) => `共 ${all} 份，已完成 ${done} 份`,
    back: "退回一份",
    forward: "前进一份",
  },
  en: {
    tones: "Tones",
    importing: "Import progress",
    edges: "Edges",
    edgesNote: "Empty, barely begun, complete, and of unknown length.",
    loading: "Loading progress",
    scene: "Importing files",
    sceneNote: "The width holds while the figures change.",
    files: "Importing files",
    done: (done: number, all: number) => `${done} of ${all}`,
    back: "One back",
    forward: "One more",
  },
});

const tones: readonly ProgressTone[] = [
  "success",
  "accent",
  "ai",
  "warning",
  "danger",
];
const fileCount = 8;

export default function ProgressBarDemo() {
  const t = useTexts(texts);
  const [finished, setFinished] = useState(3);
  return (
    <>
      <DemoSection title={t.tones} props={["tone"]}>
        {tones.map((tone, index) => (
          <DemoRow key={tone} name={tone}>
            <div className="pv-progress-bar-width">
              <ProgressBar
                value={(index + 1) * 18}
                tone={tone}
                label={t.importing}
              />
            </div>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title={t.edges} props={["value"]} note={t.edgesNote}>
        {[0, 2, 100, null].map((value) => (
          <DemoRow key={value} name={String(value)}>
            <div className="pv-progress-bar-width">
              <ProgressBar value={value} label={t.loading} />
            </div>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-progress-bar-scene">
          <ProgressBar value={finished} max={fileCount}>
            <ProgressLabel>{t.files}</ProgressLabel>
            <ProgressValue>{() => t.done(finished, fileCount)}</ProgressValue>
          </ProgressBar>
          <div className="pv-progress-bar-actions">
            <Button
              tone="ghost"
              size="small"
              disabled={finished === 0}
              onClick={() => setFinished(finished - 1)}
            >
              {t.back}
            </Button>
            <Button
              tone="primary"
              size="small"
              disabled={finished === fileCount}
              onClick={() => setFinished(finished + 1)}
            >
              {t.forward}
            </Button>
          </div>
        </div>
      </DemoSection>
    </>
  );
}
