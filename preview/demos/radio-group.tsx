import { useState } from "react";
import { Choice } from "../../registry/ui/choice";
import { Radio, RadioGroup } from "../../registry/ui/radio-group";
import { DemoSection, type DemoMeta } from "../src/demo";
import "./radio-group.css";

export const meta: DemoMeta = { title: "单选", group: "输入", order: 11 };

const deliveries = [
  {
    id: "standard",
    name: "通常配送",
    note: "3〜5日でお届けします。送料は無料です。",
  },
  {
    id: "express",
    name: "お急ぎ便",
    note: "翌日にお届けします。送料は480円です。",
  },
  {
    id: "pickup",
    name: "店舗で受け取る",
    note: "準備ができたらメールでお知らせします。",
  },
];

export default function RadioGroupDemo() {
  const [delivery, setDelivery] = useState("standard");
  return (
    <>
      <DemoSection title="竖排">
        <RadioGroup defaultValue="all" aria-label="通知の範囲">
          <Choice control={<Radio value="all" />}>すべての更新</Choice>
          <Choice control={<Radio value="mention" />}>
            自分宛てのものだけ
          </Choice>
          <Choice control={<Radio value="none" />}>受け取らない</Choice>
          <Choice control={<Radio value="digest" disabled />}>
            1日1回まとめて
          </Choice>
        </RadioGroup>
      </DemoSection>
      <DemoSection title="横排与禁用">
        <RadioGroup
          defaultValue="ja"
          aria-label="言語"
          className="pv-radio-row"
        >
          <Choice control={<Radio value="ja" />}>日本語</Choice>
          <Choice control={<Radio value="zh" />}>简体中文</Choice>
          <Choice control={<Radio value="en" />}>English</Choice>
        </RadioGroup>
        <RadioGroup
          defaultValue="ja"
          aria-label="言語"
          className="pv-radio-row"
          disabled
        >
          <Choice control={<Radio value="ja" />}>日本語</Choice>
          <Choice control={<Radio value="zh" />}>简体中文</Choice>
          <Choice control={<Radio value="en" />}>English</Choice>
        </RadioGroup>
      </DemoSection>
      <DemoSection title="场景：配送方式" note="选项重要时用卡片">
        <RadioGroup
          value={delivery}
          onValueChange={setDelivery}
          aria-label="配送方法"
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
