import { Building2, Check, X } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Chip } from "../../registry/ui/chip";
import { DrawnCheck, Thinking } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "チップ", zh: "标签", en: "Chip" },
  group: "display",
  order: 2,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "バッジより軽く、見出しの横や絞り込みの結果に使います。",
    tones: "色調",
    before: "会議前",
    guests: "参加者",
    client: "取引先",
    logged: "記録済み",
    unsaved: "未保存",
    three: "3件",
    ai: "AI提案",
    deeper: "濃い地の上",
    leading: "前に置くもの",
    loggedAt: "14:32に記録済み",
    trailing: "後に置くもの",
    name: "佐藤 美咲",
    scene: "保存の状態",
    sceneNote: "見出しを押すたびに、横の状態が切り替わります。",
    title: "第4四半期の振り返り",
    editing: "編集中",
    saving: "保存中",
    saved: "自動保存済み",
  },
  zh: {
    basic: "基本用法",
    basicNote: "比徽标更轻，用在标题旁和筛选结果里。",
    tones: "色调",
    before: "会议前",
    guests: "参会人",
    client: "客户",
    logged: "已记录",
    unsaved: "未保存",
    three: "3 项",
    ai: "AI 建议",
    deeper: "深一层底色上",
    leading: "前置内容",
    loggedAt: "14:32 已记录",
    trailing: "后置内容",
    name: "林 晓雯",
    scene: "保存状态",
    sceneNote: "每次点击标题，旁边的状态就会切换。",
    title: "第四季度回顾",
    editing: "编辑中",
    saving: "正在保存",
    saved: "已自动保存",
  },
  en: {
    basic: "Basic",
    basicNote:
      "Lighter than a badge, for the side of a title or the result of a filter.",
    tones: "Tones",
    before: "Before the meeting",
    guests: "Guests",
    client: "Client",
    logged: "Recorded",
    unsaved: "Unsaved",
    three: "3 items",
    ai: "AI suggestion",
    deeper: "On a darker ground",
    leading: "With something before",
    loggedAt: "Recorded at 14:32",
    trailing: "With something after",
    name: "Maya Reed",
    scene: "State of saving",
    sceneNote: "Press the title to go through the states beside it.",
    title: "Fourth quarter review",
    editing: "Editing",
    saving: "Saving",
    saved: "Saved",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Chip>{t.before}</Chip>;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Chip tone="neutral">{t.before}</Chip>
      <Chip tone="quiet">{t.guests}</Chip>
      <Chip tone="accent">{t.client}</Chip>
      <Chip tone="success">{t.logged}</Chip>
      <Chip tone="warning">{t.unsaved}</Chip>
      <Chip tone="danger">{t.three}</Chip>
      <Chip tone="ai">{t.ai}</Chip>
    </Variants>
  );
}

function OnSunken() {
  return (
    <div
      style={{
        padding: "var(--space-4)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-sunken)",
      }}
    >
      <Chip tone="white">14:30</Chip>
    </div>
  );
}

function WithIcon() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        {t.client}
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        {t.loggedAt}
      </Chip>
    </div>
  );
}

function Trailing() {
  const t = useTexts(texts);
  return <Chip trailing={<Icon icon={X} size={14} />}>{t.name}</Chip>;
}

function SavingState() {
  const t = useTexts(texts);
  const [step, setStep] = useState(0);
  const state = step % 3;
  return (
    <Button tone="plain" onClick={() => setStep(step + 1)}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-xl)",
        }}
      >
        <strong>{t.title}</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && t.editing}
          {state === 1 && <Thinking label={t.saving} />}
          {state === 2 && t.saved}
        </Chip>
      </span>
    </Button>
  );
}

export default function ChipDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.deeper} of={OnSunken} />
      <Example title={t.leading} of={WithIcon} />
      <Example title={t.trailing} of={Trailing} />
      <Example title={t.scene} note={t.sceneNote} of={SavingState} />
    </Examples>
  );
}
