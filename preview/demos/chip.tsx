import { Building2, Check, X } from "lucide-react";
import { useState } from "react";
import { Chip, type ChipTone } from "../../registry/ui/chip";
import { DrawnCheck, Thinking } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./chip.css";

export const meta: DemoMeta = {
  title: { ja: "チップ", zh: "标签", en: "Chip" },
  group: "display",
  order: 2,
};

const texts = defineTexts({
  ja: {
    tones: "色調",
    tonesNote: "バッジより軽く、見出しの横や絞り込みの結果に使います。",
    before: "会議前",
    guests: "参加者",
    client: "取引先",
    logged: "記録済み",
    unsaved: "未保存",
    three: "3件",
    ai: "AI提案",
    deeper: "濃い地の上",
    around: "前後に置くもの",
    loggedAt: "14:32に記録済み",
    name: "佐藤 美咲",
    scene: "保存の状態",
    sceneNote: "見出しを押すたびに、横の状態が切り替わります。",
    title: "第4四半期の振り返り",
    state: { editing: "編集中", saving: "保存中", saved: "自動保存済み" },
  },
  zh: {
    tones: "色调",
    tonesNote: "比徽标更轻，用在标题旁和筛选结果里。",
    before: "会议前",
    guests: "参会人",
    client: "客户",
    logged: "已记录",
    unsaved: "未保存",
    three: "3 项",
    ai: "AI 建议",
    deeper: "深一层底色",
    around: "前后内容",
    loggedAt: "14:32 已记录",
    name: "林 晓雯",
    scene: "保存状态",
    sceneNote: "每次点击标题，旁边的状态就会切换。",
    title: "第四季度回顾",
    state: { editing: "编辑中", saving: "正在保存", saved: "已自动保存" },
  },
  en: {
    tones: "Tones",
    tonesNote:
      "Lighter than a badge, for the side of a title or the result of a filter.",
    before: "Before the meeting",
    guests: "Guests",
    client: "Client",
    logged: "Recorded",
    unsaved: "Unsaved",
    three: "3 items",
    ai: "AI suggestion",
    deeper: "On a darker ground",
    around: "Before and after",
    loggedAt: "Recorded at 14:32",
    name: "Maya Reed",
    scene: "State of saving",
    sceneNote: "Press the title to go through the states beside it.",
    title: "Fourth quarter review",
    state: { editing: "Editing", saving: "Saving", saved: "Saved" },
  },
});

const states = ["editing", "saving", "saved"] as const;

export default function ChipDemo() {
  const t = useTexts(texts);
  const tones: readonly (readonly [ChipTone, string])[] = [
    ["neutral", t.before],
    ["quiet", t.guests],
    ["accent", t.client],
    ["success", t.logged],
    ["warning", t.unsaved],
    ["danger", t.three],
    ["ai", t.ai],
  ];
  const [step, setStep] = useState(0);
  const state = states[step % states.length] ?? "editing";
  return (
    <>
      <DemoSection title={t.tones} props={["tone"]} note={t.tonesNote}>
        <DemoRow>
          {tones.map(([tone, label]) => (
            <Chip key={tone} tone={tone}>
              {label}
            </Chip>
          ))}
        </DemoRow>
        <DemoRow label={t.deeper}>
          <span className="pv-chip-sunken">
            <Chip tone="white">14:30</Chip>
          </span>
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.around} props={["leading", "trailing"]}>
        <DemoRow>
          <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
            {t.client}
          </Chip>
          <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
            {t.loggedAt}
          </Chip>
          <Chip tone="neutral" trailing={<Icon icon={X} size={14} />}>
            {t.name}
          </Chip>
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <button
          type="button"
          className="pv-chip-title ui-touch"
          onClick={() => setStep(step + 1)}
        >
          <strong>{t.title}</strong>
          <Chip
            tone={state === "saved" ? "success" : "quiet"}
            leading={state === "saved" ? <DrawnCheck size={16} /> : undefined}
          >
            {state === "saving" ? (
              <Thinking label={t.state.saving} />
            ) : (
              t.state[state]
            )}
          </Chip>
        </button>
      </DemoSection>
    </>
  );
}
