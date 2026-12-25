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
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./feedback.css";

export const meta: DemoMeta = { title: "操作反馈", group: "展示", order: 10 };

const states: readonly Feedback[] = ["idle", "working", "done"];
const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export default function FeedbackDemo() {
  const [round, setRound] = useState(0);
  const saving = useFeedback();
  const copying = useFeedback();
  const sending = useFeedback();
  return (
    <>
      <DemoSection title="状态" note="feedback：宽度从头到尾不变">
        {states.map((state) => (
          <DemoRow key={state} label={state}>
            <FeedbackButton
              tone="primary"
              feedback={state}
              leading={<Icon icon={Save} />}
            >
              変更を保存
            </FeedbackButton>
            <FeedbackButton
              tone="ghost"
              size="small"
              feedback={state}
              leading={<Icon icon={Copy} />}
            >
              コピー
            </FeedbackButton>
            <FeedbackButton
              tone="ai"
              size="compact"
              feedback={state}
              trailing={<Icon icon={ArrowRight} />}
            >
              書き直す
            </FeedbackButton>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="单独使用" note="Spinner · Thinking · DrawnCheck">
        <DemoRow label="Spinner">
          <Spinner />
          <Spinner size={20} />
        </DemoRow>
        <DemoRow label="Thinking">
          <Thinking label="下書きを作成中" />
          <Thinking aria-label="処理中" />
        </DemoRow>
        <DemoRow label="DrawnCheck">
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
            もう一度描く
          </Button>
        </DemoRow>
      </DemoSection>
      <DemoSection title="场景" note="点击后处理一秒多，再显示绿色的对勾">
        <DemoRow>
          <FeedbackButton
            tone="primary"
            feedback={saving.state}
            workingLabel="保存中"
            doneLabel="保存しました"
            leading={<Icon icon={Save} />}
            onClick={() => void saving.run(() => wait(1400))}
          >
            変更を保存
          </FeedbackButton>
          <FeedbackButton
            tone="ghost"
            feedback={copying.state}
            workingLabel="コピー中"
            doneLabel="コピーしました"
            leading={<Icon icon={Copy} />}
            onClick={() => void copying.run(() => wait(200))}
          >
            議事録をコピー
          </FeedbackButton>
          <FeedbackButton
            tone="ai"
            feedback={sending.state}
            workingLabel="作成中"
            doneLabel="作成しました"
            onClick={() => void sending.run(() => wait(2400))}
          >
            要約を作成
          </FeedbackButton>
        </DemoRow>
      </DemoSection>
    </>
  );
}
