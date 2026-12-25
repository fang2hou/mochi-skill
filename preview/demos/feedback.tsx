import { ArrowRight, Copy, RefreshCw, Save } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  DrawnCheck,
  type Feedback,
  FeedbackButton,
  Spinner,
  Thinking,
  useFeedback,
} from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./feedback.css";

export const meta: DemoMeta = {
  title: { ja: "操作の応答", zh: "操作反馈", en: "Feedback" },
  group: "display",
  order: 10,
};

const texts = defineTexts({
  ja: {
    states: "状態",
    statesNote: "幅は最初から最後まで変わりません。",
    saveChanges: "変更を保存",
    copy: "コピー",
    rewrite: "書き直す",
    alone: "単体で使う",
    drafting: "下書きを作成中",
    working: "処理中",
    again: "もう一度描く",
    scene: "ボタンの中で完了まで",
    sceneNote:
      "押すと1秒あまり処理し、緑のチェックを描き終えると、縁から光が一度だけ広がります。",
    saving: "保存中",
    saved: "保存しました",
    copyMinutes: "議事録をコピー",
    copying: "コピー中",
    copied: "コピーしました",
    summarise: "要約を作成",
    writing: "作成中",
    written: "作成しました",
  },
  zh: {
    states: "状态",
    statesNote: "宽度从头到尾不变。",
    saveChanges: "保存更改",
    copy: "复制",
    rewrite: "改写",
    alone: "单独使用",
    drafting: "正在起草",
    working: "处理中",
    again: "再画一次",
    scene: "在按钮里完成",
    sceneNote:
      "点击后处理一秒多，再画出绿色的对勾，画完后边缘的光向外扩散一次。",
    saving: "正在保存",
    saved: "已保存",
    copyMinutes: "复制会议纪要",
    copying: "正在复制",
    copied: "已复制",
    summarise: "生成摘要",
    writing: "正在生成",
    written: "已生成",
  },
  en: {
    states: "States",
    statesNote: "The width stays the same from start to finish.",
    saveChanges: "Save changes",
    copy: "Copy",
    rewrite: "Rewrite",
    alone: "On their own",
    drafting: "Writing a draft",
    working: "Working",
    again: "Draw again",
    scene: "From start to finish in the button",
    sceneNote:
      "Press one: it works for a second or so, draws a green check, and then light spreads once from its edge.",
    saving: "Saving",
    saved: "Saved",
    copyMinutes: "Copy the minutes",
    copying: "Copying",
    copied: "Copied",
    summarise: "Summarise",
    writing: "Writing",
    written: "Written",
  },
});

const states: readonly Feedback[] = ["idle", "working", "done"];
const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export default function FeedbackDemo() {
  const t = useTexts(texts);

  const [round, setRound] = useState(0);
  const saving = useFeedback();
  const copying = useFeedback();
  const sending = useFeedback();
  return (
    <>
      <DemoSection title={t.states} props={["feedback"]} note={t.statesNote}>
        {states.map((state) => (
          <DemoRow key={state} name={state}>
            <FeedbackButton
              tone="primary"
              feedback={state}
              leading={<Icon icon={Save} />}
            >
              {t.saveChanges}
            </FeedbackButton>
            <FeedbackButton
              tone="ghost"
              size="small"
              feedback={state}
              leading={<Icon icon={Copy} />}
            >
              {t.copy}
            </FeedbackButton>
            <FeedbackButton
              tone="ai"
              size="compact"
              feedback={state}
              trailing={<Icon icon={ArrowRight} />}
            >
              {t.rewrite}
            </FeedbackButton>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection
        title={t.alone}
        props={["Spinner", "Thinking", "DrawnCheck"]}
      >
        <DemoRow name="Spinner">
          <Spinner />
          <Spinner size={20} />
        </DemoRow>
        <DemoRow name="Thinking">
          <Thinking label={t.drafting} />
          <Thinking aria-label={t.working} />
        </DemoRow>
        <DemoRow name="DrawnCheck">
          <span key={round} className="pv-feedback-checks">
            <DrawnCheck size={16} />
            <DrawnCheck />
          </span>
          <Button
            tone="quiet"
            size="compact"
            leading={<Icon icon={RefreshCw} />}
            onClick={() => setRound(round + 1)}
          >
            {t.again}
          </Button>
        </DemoRow>
      </DemoSection>
      <DemoSection
        title={t.scene}
        props={["FeedbackButton", "useFeedback"]}
        note={t.sceneNote}
      >
        <DemoRow>
          <FeedbackButton
            tone="primary"
            feedback={saving.state}
            workingLabel={t.saving}
            doneLabel={t.saved}
            leading={<Icon icon={Save} />}
            onClick={() => void saving.run(() => wait(1400))}
          >
            {t.saveChanges}
          </FeedbackButton>
          <FeedbackButton
            tone="ghost"
            feedback={copying.state}
            workingLabel={t.copying}
            doneLabel={t.copied}
            leading={<Icon icon={Copy} />}
            onClick={() => void copying.run(() => wait(200))}
          >
            {t.copyMinutes}
          </FeedbackButton>
          <FeedbackButton
            tone="ai"
            feedback={sending.state}
            workingLabel={t.writing}
            doneLabel={t.written}
            onClick={() => void sending.run(() => wait(2400))}
          >
            {t.summarise}
          </FeedbackButton>
        </DemoRow>
      </DemoSection>
    </>
  );
}
