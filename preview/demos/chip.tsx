import { Building2, Check, X } from "lucide-react";
import { useState } from "react";
import { Chip, type ChipTone } from "../../registry/ui/chip";
import { DrawnCheck, Thinking } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./chip.css";

export const meta: DemoMeta = { title: "标签", group: "展示", order: 2 };

const tones: readonly (readonly [ChipTone, string])[] = [
  ["neutral", "会議前"],
  ["quiet", "参加者"],
  ["accent", "取引先"],
  ["success", "記録済み"],
  ["warning", "未保存"],
  ["danger", "3件"],
  ["ai", "AI提案"],
];

const states = ["編集中", "保存中", "自動保存済み"] as const;

export default function ChipDemo() {
  const [step, setStep] = useState(0);
  const state = states[step % states.length];
  return (
    <>
      <DemoSection title="色调" note="24px，比徽标更轻，用在标题旁和筛选结果里">
        <DemoRow>
          {tones.map(([tone, label]) => (
            <Chip key={tone} tone={tone}>
              {label}
            </Chip>
          ))}
        </DemoRow>
        <DemoRow label="深一层底色">
          <span className="pv-chip-sunken">
            <Chip tone="white">14:30</Chip>
          </span>
        </DemoRow>
      </DemoSection>
      <DemoSection title="前后内容" note="leading · trailing">
        <DemoRow>
          <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
            取引先
          </Chip>
          <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
            14:32に記録済み
          </Chip>
          <Chip tone="neutral" trailing={<Icon icon={X} size={14} />}>
            佐藤 美咲
          </Chip>
        </DemoRow>
      </DemoSection>
      <DemoSection title="场景" note="标题旁的保存状态，点击标题切换">
        <button
          type="button"
          className="pv-chip-title"
          onClick={() => setStep(step + 1)}
        >
          <strong>第4四半期の振り返り</strong>
          <Chip
            tone={state === "自動保存済み" ? "success" : "quiet"}
            leading={
              state === "自動保存済み" ? <DrawnCheck size={16} /> : undefined
            }
          >
            {state === "保存中" ? <Thinking label={state} /> : state}
          </Chip>
        </button>
      </DemoSection>
    </>
  );
}
