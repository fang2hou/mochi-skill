import { useState } from "react";
import { Choice } from "../../registry/ui/choice";
import { Radio, RadioGroup } from "../../registry/ui/radio-group";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ラジオボタン", zh: "单选", en: "Radio group" },
  group: "inputs",
  order: 11,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    row: "横に並べる",
    withText: "説明付き",
    cards: "カードで選ぶ",
    cardsNote: "大事な選択にはカードを使います。",
    oneDisabled: "一つだけ無効",
    disabled: "無効",
    scene: "配送方法を選ぶ",
    fee: "送料",
    free: "無料",
    yen: "480円",
    range: "通知の範囲",
    all: "すべての更新",
    mine: "自分宛てのものだけ",
    none: "受け取らない",
    digest: "1日1回まとめて",
    language: "言語",
    delivery: "配送方法",
    standard: "通常配送",
    standardNote: "3〜5日でお届けします。送料は無料です。",
    express: "お急ぎ便",
    expressNote: "翌日にお届けします。送料は480円です。",
    pickup: "店舗で受け取る",
    pickupNote: "準備ができたらメールでお知らせします。",
  },
  zh: {
    basic: "基本用法",
    row: "横排",
    withText: "带说明",
    cards: "卡片",
    cardsNote: "重要的选择用卡片。",
    oneDisabled: "禁用其中一项",
    disabled: "禁用",
    scene: "选择配送方式",
    fee: "运费",
    free: "免费",
    yen: "480 日元",
    range: "通知范围",
    all: "所有更新",
    mine: "只看提到我的",
    none: "不接收",
    digest: "每天汇总一次",
    language: "语言",
    delivery: "配送方式",
    standard: "普通配送",
    standardNote: "3 到 5 天送达，免运费。",
    express: "加急配送",
    expressNote: "次日送达，运费 480 日元。",
    pickup: "到店自取",
    pickupNote: "备好后会发邮件通知你。",
  },
  en: {
    basic: "Basic",
    row: "In a row",
    withText: "With descriptions",
    cards: "As cards",
    cardsNote: "Use cards when the choice matters.",
    oneDisabled: "One of them disabled",
    disabled: "Disabled",
    scene: "Choosing a delivery",
    fee: "Shipping",
    free: "Free",
    yen: "480 yen",
    range: "Which notifications",
    all: "Every update",
    mine: "Only those for me",
    none: "None",
    digest: "One digest a day",
    language: "Language",
    delivery: "Delivery method",
    standard: "Standard",
    standardNote: "Three to five days, free of charge.",
    express: "Express",
    expressNote: "The next day, for 480 yen.",
    pickup: "Collect in store",
    pickupNote: "We will email you when it is ready.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="all" aria-label={t.range}>
      <Choice control={<Radio value="all" />}>{t.all}</Choice>
      <Choice control={<Radio value="mention" />}>{t.mine}</Choice>
      <Choice control={<Radio value="none" />}>{t.none}</Choice>
    </RadioGroup>
  );
}

function InRow() {
  const t = useTexts(texts);
  return (
    <RadioGroup
      defaultValue="ja"
      aria-label={t.language}
      style={{ flexDirection: "row", gap: "var(--space-10)" }}
    >
      <Choice control={<Radio value="ja" />}>日本語</Choice>
      <Choice control={<Radio value="zh" />}>简体中文</Choice>
      <Choice control={<Radio value="en" />}>English</Choice>
    </RadioGroup>
  );
}

function WithDescription() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="standard" aria-label={t.delivery}>
      <Choice control={<Radio value="standard" />} description={t.standardNote}>
        {t.standard}
      </Choice>
      <Choice control={<Radio value="express" />} description={t.expressNote}>
        {t.express}
      </Choice>
    </RadioGroup>
  );
}

function Cards() {
  const t = useTexts(texts);
  return (
    <RadioGroup
      defaultValue="standard"
      aria-label={t.delivery}
      style={{ width: 420 }}
    >
      <Choice
        card
        control={<Radio value="standard" />}
        description={t.standardNote}
      >
        {t.standard}
      </Choice>
      <Choice
        card
        control={<Radio value="express" />}
        description={t.expressNote}
      >
        {t.express}
      </Choice>
      <Choice
        card
        control={<Radio value="pickup" />}
        description={t.pickupNote}
      >
        {t.pickup}
      </Choice>
    </RadioGroup>
  );
}

function OneDisabled() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="all" aria-label={t.range}>
      <Choice control={<Radio value="all" />}>{t.all}</Choice>
      <Choice control={<Radio value="mention" />}>{t.mine}</Choice>
      <Choice control={<Radio value="digest" disabled />}>{t.digest}</Choice>
    </RadioGroup>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="all" aria-label={t.range} disabled>
      <Choice control={<Radio value="all" />}>{t.all}</Choice>
      <Choice control={<Radio value="mention" />}>{t.mine}</Choice>
    </RadioGroup>
  );
}

function Delivery() {
  const t = useTexts(texts);
  const [delivery, setDelivery] = useState("standard");
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <RadioGroup
        value={delivery}
        onValueChange={setDelivery}
        aria-label={t.delivery}
      >
        <Choice card control={<Radio value="standard" />}>
          {t.standard}
        </Choice>
        <Choice card control={<Radio value="express" />}>
          {t.express}
        </Choice>
      </RadioGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>{t.fee}</span>
        <strong>{delivery === "express" ? t.yen : t.free}</strong>
      </div>
    </div>
  );
}

export default function RadioGroupDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.row} of={InRow} />
      <Example title={t.withText} of={WithDescription} />
      <Example title={t.cards} note={t.cardsNote} of={Cards} />
      <Example title={t.oneDisabled} of={OneDisabled} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} of={Delivery} />
    </Examples>
  );
}
