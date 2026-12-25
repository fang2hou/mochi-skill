import { useState } from "react";
import { Choice } from "../../registry/ui/choice";
import { Radio, RadioGroup } from "../../registry/ui/radio-group";
import { DemoSection, type DemoMeta, defineTexts, useTexts } from "../src/demo";
import "./radio-group.css";

export const meta: DemoMeta = {
  title: { ja: "ラジオボタン", zh: "单选", en: "Radio group" },
  group: "inputs",
  order: 11,
};

const texts = defineTexts({
  ja: {
    column: "縦に並べる",
    range: "通知の範囲",
    all: "すべての更新",
    mine: "自分宛てのものだけ",
    none: "受け取らない",
    digest: "1日1回まとめて",
    row: "横に並べる",
    language: "言語",
    scene: "配送方法",
    sceneNote: "大事な選択にはカードを使います。",
    delivery: "配送方法",
    standard: "通常配送",
    standardNote: "3〜5日でお届けします。送料は無料です。",
    express: "お急ぎ便",
    expressNote: "翌日にお届けします。送料は480円です。",
    pickup: "店舗で受け取る",
    pickupNote: "準備ができたらメールでお知らせします。",
  },
  zh: {
    column: "竖排",
    range: "通知范围",
    all: "所有更新",
    mine: "只看提到我的",
    none: "不接收",
    digest: "每天汇总一次",
    row: "横排与禁用",
    language: "语言",
    scene: "配送方式",
    sceneNote: "重要的选择用卡片。",
    delivery: "配送方式",
    standard: "普通配送",
    standardNote: "3 到 5 天送达，免运费。",
    express: "加急配送",
    expressNote: "次日送达，运费 480 日元。",
    pickup: "到店自取",
    pickupNote: "备好后会发邮件通知你。",
  },
  en: {
    column: "In a column",
    range: "Which notifications",
    all: "Every update",
    mine: "Only those for me",
    none: "None",
    digest: "One digest a day",
    row: "In a row",
    language: "Language",
    scene: "Delivery",
    sceneNote: "Use cards when the choice matters.",
    delivery: "Delivery method",
    standard: "Standard",
    standardNote: "Three to five days, free of charge.",
    express: "Express",
    expressNote: "The next day, for 480 yen.",
    pickup: "Collect in store",
    pickupNote: "We will email you when it is ready.",
  },
});

export default function RadioGroupDemo() {
  const t = useTexts(texts);
  const deliveries = [
    {
      id: "standard",
      name: t.standard,
      note: t.standardNote,
    },
    {
      id: "express",
      name: t.express,
      note: t.expressNote,
    },
    {
      id: "pickup",
      name: t.pickup,
      note: t.pickupNote,
    },
  ];
  const [delivery, setDelivery] = useState("standard");
  return (
    <>
      <DemoSection title={t.column}>
        <RadioGroup defaultValue="all" aria-label={t.range}>
          <Choice control={<Radio value="all" />}>{t.all}</Choice>
          <Choice control={<Radio value="mention" />}>{t.mine}</Choice>
          <Choice control={<Radio value="none" />}>{t.none}</Choice>
          <Choice control={<Radio value="digest" disabled />}>
            {t.digest}
          </Choice>
        </RadioGroup>
      </DemoSection>
      <DemoSection title={t.row}>
        <RadioGroup
          defaultValue="ja"
          aria-label={t.language}
          className="pv-radio-row"
        >
          <Choice control={<Radio value="ja" />}>日本語</Choice>
          <Choice control={<Radio value="zh" />}>简体中文</Choice>
          <Choice control={<Radio value="en" />}>English</Choice>
        </RadioGroup>
        <RadioGroup
          defaultValue="ja"
          aria-label={t.language}
          className="pv-radio-row"
          disabled
        >
          <Choice control={<Radio value="ja" />}>日本語</Choice>
          <Choice control={<Radio value="zh" />}>简体中文</Choice>
          <Choice control={<Radio value="en" />}>English</Choice>
        </RadioGroup>
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <RadioGroup
          value={delivery}
          onValueChange={setDelivery}
          aria-label={t.delivery}
          className="pv-radio-cards"
        >
          {deliveries.map(({ id, name, note }) => (
            <Choice
              key={id}
              card
              control={<Radio value={id} />}
              description={note}
            >
              {name}
            </Choice>
          ))}
        </RadioGroup>
      </DemoSection>
    </>
  );
}
