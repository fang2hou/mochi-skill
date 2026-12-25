import { Plan } from "../../registry/ui/plan";
import type { RunStep } from "../../registry/ui/run-steps";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import { Replay, useStage } from "../src/replay";

export const meta: DemoMeta = {
  title: { ja: "進め方", zh: "执行计划", en: "Plan" },
  group: "agents",
  order: 12,
};

interface PlanTexts {
  readonly scene: string;
  readonly sceneNote: string;
  readonly states: string;
  readonly before: string;
  readonly stuck: string;
  readonly finished: string;
  readonly title: string;
  readonly steps: readonly string[];
  readonly missing: string;
}

const texts = defineTexts<PlanTexts>({
  ja: {
    scene: "予定を1つずつ片付ける",
    sceneNote:
      "これからする作業も最初から見えています。見出しを押すと、進み具合だけを残して畳めます。",
    states: "状態",
    before: "始める前",
    stuck: "途中で止まったとき",
    finished: "すべて終わった後",
    title: "新入社員を迎える準備",
    steps: [
      "入社する3人の配属先と初日の予定を確かめる",
      "パソコンと入館証を総務部に申し込む",
      "社内システムのアカウントを用意する",
      "初日の案内メールを書く",
      "配属先の上司に当日の流れを伝える",
    ],
    missing:
      "1人分の社員番号がまだ決まっていません。人事部で番号が決まり次第、続きを進めます。",
  },
  zh: {
    scene: "按计划一项一项完成",
    sceneNote: "还没做的事从一开始就看得到。点击标题可以收起，只留下进度。",
    states: "状态",
    before: "开始之前",
    stuck: "中途停下时",
    finished: "全部完成后",
    title: "新同事入职准备",
    steps: [
      "确认三位新同事的部门和第一天的安排",
      "向行政部申请电脑和门禁卡",
      "开通公司内部系统的账号",
      "写第一天的说明邮件",
      "把当天的流程告诉各部门主管",
    ],
    missing: "有一位同事的工号还没定下来，等人事部确定以后就可以继续。",
  },
  en: {
    scene: "One item after the other",
    sceneNote:
      "What is still to come can be seen from the start. Press the heading to close it and keep only the progress.",
    states: "States",
    before: "Before it starts",
    stuck: "Stopped partway",
    finished: "All done",
    title: "First day of the new colleagues",
    steps: [
      "Check which teams the three of them join and what the first day looks like",
      "Order laptops and door passes from the office team",
      "Set up their accounts for our systems",
      "Write the welcome email for the first day",
      "Tell their managers how the day will go",
    ],
    missing:
      "One of them does not have a staff number yet. As soon as HR has given out the number, this can go on.",
  },
});

function useSteps(current: number, stuck = false): readonly RunStep[] {
  const t = useTexts(texts);
  return t.steps.map((text, index) => ({
    id: String(index),
    text,
    state:
      index < current
        ? "done"
        : index > current || current < 0
          ? "waiting"
          : stuck
            ? "failed"
            : "running",
    detail: stuck && index === current ? t.missing : undefined,
  }));
}

function Preparations() {
  const t = useTexts(texts);
  const steps = useSteps(useStage(t.steps.length, 1800));
  return <Plan title={t.title} steps={steps} />;
}

export default function PlanDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection title={t.scene} props={["steps"]} note={t.sceneNote}>
        <Replay>
          <Preparations />
        </Replay>
      </DemoSection>
      <DemoSection title={t.states} props={["state", "defaultOpen"]}>
        <DemoRow label={t.before}>
          <Plan title={t.title} steps={useSteps(-1)} />
        </DemoRow>
        <DemoRow label={t.stuck}>
          <Plan title={t.title} steps={useSteps(2, true)} />
        </DemoRow>
        <DemoRow label={t.finished}>
          <Plan title={t.title} steps={useSteps(5)} defaultOpen={false} />
        </DemoRow>
      </DemoSection>
    </>
  );
}
