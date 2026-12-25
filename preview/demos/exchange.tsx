import { useState } from "react";
import { Exchange, exchangedWord } from "../../registry/ui/exchange";
import { FactList } from "../../registry/ui/facts";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Surface } from "../../registry/ui/surface";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./exchange.css";

export const meta: DemoMeta = {
  title: { ja: "内容の入れ替え", zh: "内容切换", en: "Exchange" },
  group: "motion",
  order: 2,
};

type Plan = "light" | "team" | "company";

const plans: readonly Plan[] = ["light", "team", "company"];

interface ExchangeTexts {
  readonly swap: string;
  readonly swapNote: string;
  readonly plan: string;
  readonly names: Readonly<Record<Plan, string>>;
  readonly facts: Readonly<
    Record<Plan, readonly (readonly [string, string])[]>
  >;
  readonly below: string;
}

const texts = defineTexts<ExchangeTexts>({
  ja: {
    swap: "その場で入れ替える",
    swapNote:
      "前の内容が消えながら次の内容が現れ、高さも一緒に変わります。続けて押しても、見えているところから動きます。",
    plan: "プラン",
    names: { light: "個人", team: "チーム", company: "会社" },
    facts: {
      light: [
        ["人数", "1人"],
        ["保存期間", "30日"],
      ],
      team: [
        ["人数", "20人まで"],
        ["保存期間", "1年"],
        ["共有", "チーム内"],
        ["サポート", "メール"],
      ],
      company: [
        ["人数", "制限なし"],
        ["保存期間", "制限なし"],
        ["共有", "社外も可"],
      ],
    },
    below: "プランはいつでも変更できます。",
  },
  zh: {
    swap: "原地切换",
    swapNote:
      "旧内容淡出的同时新内容淡入，高度随之变化。连续点击时，从眼前的状态接着动。",
    plan: "方案",
    names: { light: "个人", team: "团队", company: "企业" },
    facts: {
      light: [
        ["人数", "1 人"],
        ["保存时间", "30 天"],
      ],
      team: [
        ["人数", "最多 20 人"],
        ["保存时间", "1 年"],
        ["共享", "团队内"],
        ["支持", "邮件"],
      ],
      company: [
        ["人数", "不限"],
        ["保存时间", "不限"],
        ["共享", "可对外"],
      ],
    },
    below: "方案可以随时更改。",
  },
  en: {
    swap: "In its place",
    swapNote:
      "The old content goes while the new comes, and the height glides along. Pressed again on the way, it goes on from what is seen.",
    plan: "Plan",
    names: { light: "Personal", team: "Team", company: "Company" },
    facts: {
      light: [
        ["People", "1"],
        ["History", "30 days"],
      ],
      team: [
        ["People", "Up to 20"],
        ["History", "1 year"],
        ["Sharing", "Within the team"],
        ["Support", "Mail"],
      ],
      company: [
        ["People", "Any number"],
        ["History", "Unlimited"],
        ["Sharing", "Outside, too"],
      ],
    },
    below: "You can change the plan at any time.",
  },
});

export default function ExchangeDemo() {
  const t = useTexts(texts);
  const [plan, setPlan] = useState<Plan>("light");
  return (
    <DemoSection
      title={t.swap}
      props={["value", "exchangedWord"]}
      note={t.swapNote}
    >
      <Surface outlined radius="section" className="pv-exchange-card">
        <SegmentedControl
          label={t.plan}
          fill
          options={plans.map((value) => ({ value, label: t.names[value] }))}
          value={plan}
          onValueChange={setPlan}
        />
        <Exchange value={plan}>
          <FactList
            items={t.facts[plan].map(([name, value]) => [
              name,
              <span key={name} className={exchangedWord}>
                {value}
              </span>,
            ])}
          />
        </Exchange>
        <p className="pv-exchange-note">{t.below}</p>
      </Surface>
    </DemoSection>
  );
}
