import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  ProgressBar,
  ProgressLabel,
  ProgressValue,
} from "../../registry/ui/progress-bar";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "進捗バー", zh: "进度条", en: "Progress bar" },
  group: "display",
  order: 5,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    labelled: "ラベルと値",
    empty: "空",
    barely: "始まったばかり",
    complete: "完了",
    unknown: "長さが不明",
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
    basic: "基本用法",
    labelled: "带标签和数值",
    empty: "空",
    barely: "刚开始",
    complete: "完成",
    unknown: "长度未知",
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
    basic: "Basic",
    labelled: "With a label and a value",
    empty: "Empty",
    barely: "Barely begun",
    complete: "Complete",
    unknown: "Unknown length",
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

function Basic() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", width: 320 }}>
      <ProgressBar value={40} label={t.loading} />
    </div>
  );
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone" wide>
      <ProgressBar tone="success" value={18} label={t.importing} />
      <ProgressBar tone="accent" value={36} label={t.importing} />
      <ProgressBar tone="ai" value={54} label={t.importing} />
      <ProgressBar tone="warning" value={72} label={t.importing} />
      <ProgressBar tone="danger" value={90} label={t.importing} />
    </Variants>
  );
}

function Labelled() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 320 }}>
      <ProgressBar value={45}>
        <ProgressLabel>{t.files}</ProgressLabel>
        <ProgressValue />
      </ProgressBar>
    </div>
  );
}

function Empty() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", width: 320 }}>
      <ProgressBar value={0} label={t.loading} />
    </div>
  );
}

function BarelyBegun() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", width: 320 }}>
      <ProgressBar value={2} label={t.loading} />
    </div>
  );
}

function Complete() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", width: 320 }}>
      <ProgressBar value={100} label={t.loading} />
    </div>
  );
}

function UnknownLength() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", width: 320 }}>
      <ProgressBar value={null} label={t.loading} />
    </div>
  );
}

function ImportingFiles() {
  const t = useTexts(texts);
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <ProgressBar value={finished} max={8}>
        <ProgressLabel>{t.files}</ProgressLabel>
        <ProgressValue>{() => t.done(finished, 8)}</ProgressValue>
      </ProgressBar>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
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
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          {t.forward}
        </Button>
      </div>
    </div>
  );
}

export default function ProgressBarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.labelled} of={Labelled} />
      <Example title={t.empty} of={Empty} />
      <Example title={t.barely} of={BarelyBegun} />
      <Example title={t.complete} of={Complete} />
      <Example title={t.unknown} of={UnknownLength} />
      <Example title={t.scene} note={t.sceneNote} of={ImportingFiles} />
    </Examples>
  );
}
