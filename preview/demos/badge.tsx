import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "../../registry/ui/badge";
import { Icon } from "../../registry/ui/icon";
import {
  Example,
  Examples,
  Variants,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "バッジ", zh: "徽标", en: "Badge" },
  group: "display",
  order: 1,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    sizes: "サイズ",
    tones: "色調",
    tonesNote: "状態を示すラベルです。押せないので、枠線のない塗りにします。",
    draft: "下書き",
    selected: "選択中",
    done: "完了",
    check: "要確認",
    expired: "期限切れ",
    failed: "失敗",
    ai: "AI提案",
    withIcon: "アイコン付き",
    withIconNote:
      "アイコンの側の余白を狭め、左右が同じに見えるようにしています。",
    saved: "保存済み",
    left3: "残り3件",
    recording: "録音中",
    scene: "宿題の一覧",
    sceneNote: "状態は行の終わりにそろえます。",
    task1: "見積書の金額を再確認する",
    task2: "次回の打ち合わせ日を決める",
    task3: "導入スケジュールを共有する",
    overdue: "2日超過",
  },
  zh: {
    basic: "基本用法",
    sizes: "尺寸",
    tones: "色调",
    tonesNote: "表示状态的标签。不能点击，所以是没有描边的色块。",
    draft: "草稿",
    selected: "已选",
    done: "完成",
    check: "待确认",
    expired: "已过期",
    failed: "失败",
    ai: "AI 建议",
    withIcon: "带图标",
    withIconNote: "图标一侧的内边距收窄，看起来左右相等。",
    saved: "已保存",
    left3: "剩余 3 项",
    recording: "录音中",
    scene: "待办列表",
    sceneNote: "状态对齐在行尾。",
    task1: "再次核对报价金额",
    task2: "确定下次开会的日期",
    task3: "共享上线日程",
    overdue: "逾期 2 天",
  },
  en: {
    basic: "Basic",
    sizes: "Sizes",
    tones: "Tones",
    tonesNote:
      "A label for a state. It cannot be pressed, so it is filled and has no outline.",
    draft: "Draft",
    selected: "Selected",
    done: "Done",
    check: "To check",
    expired: "Expired",
    failed: "Failed",
    ai: "AI suggestion",
    withIcon: "With an icon",
    withIconNote:
      "The side with the icon gets less padding, so both sides look equal.",
    saved: "Saved",
    left3: "3 left",
    recording: "Recording",
    scene: "List of follow-ups",
    sceneNote: "The state goes at the end of the row.",
    task1: "Check the figures in the quote",
    task2: "Set the date of the next meeting",
    task3: "Share the launch schedule",
    overdue: "2 days late",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Badge tone="success">{t.done}</Badge>;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Badge tone="neutral">{t.draft}</Badge>
      <Badge tone="accent">{t.selected}</Badge>
      <Badge tone="success">{t.done}</Badge>
      <Badge tone="warning">{t.check}</Badge>
      <Badge tone="danger">{t.expired}</Badge>
      <Badge tone="danger-strong">{t.failed}</Badge>
      <Badge tone="ai">{t.ai}</Badge>
    </Variants>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Badge size="regular">{t.draft}</Badge>
      <Badge size="row">{t.draft}</Badge>
    </Variants>
  );
}

function WithIcon() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Badge
        tone="success"
        size="row"
        leading={<Icon icon={Check} size={14} />}
      >
        {t.saved}
      </Badge>
      <Badge
        tone="warning"
        size="row"
        leading={<Icon icon={TriangleAlert} size={14} />}
      >
        {t.left3}
      </Badge>
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        {t.recording}
      </Badge>
    </div>
  );
}

function InAList() {
  const t = useTexts(texts);
  const tasks = [
    { title: t.task1, tone: "warning", state: t.check },
    { title: t.task2, tone: "success", state: t.done },
    { title: t.task3, tone: "danger", state: t.overdue },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}

export default function BadgeDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.tones} note={t.tonesNote} of={Tones} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.withIcon} note={t.withIconNote} of={WithIcon} />
      <Example title={t.scene} note={t.sceneNote} of={InAList} />
    </Examples>
  );
}
