import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { NumberField } from "../../registry/ui/number-field";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "数値入力", zh: "数字输入", en: "Number field" },
  group: "inputs",
  order: 6,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "上下キーで増減し、Shift を押しながらだと十ずつ動きます。",
    unit: "単位を付ける",
    limits: "範囲と刻み",
    money: "金額",
    moneyNote: "大きな値には、増減のボタンを外します。",
    percent: "割合",
    sizes: "サイズ",
    empty: "空の欄",
    disabled: "無効",
    readOnly: "読み取り専用",
    invalid: "入力の誤り",
    over: "定員の30名を超えています",
    time: "時間",
    minutes: "分",
    people: "人数",
    amount: "金額",
    rate: "割合",
    limit: "上限",
    noLimit: "上限なし",
    items: "件",
    scene: "会議室の料金",
    persons: "名",
    upTo: "30名まで入室できます",
    perPerson: "1名あたりの料金",
    yen: "円",
    sum: "合計",
  },
  zh: {
    basic: "基本用法",
    basicNote: "上下键加减，按住 Shift 一次十格。",
    unit: "带单位",
    limits: "范围与步长",
    money: "金额",
    moneyNote: "数值很大时，去掉加减按钮。",
    percent: "百分比",
    sizes: "尺寸",
    empty: "空值",
    disabled: "禁用",
    readOnly: "只读",
    invalid: "输入有误",
    over: "超过了 30 人的上限",
    time: "时长",
    minutes: "分钟",
    people: "人数",
    amount: "金额",
    rate: "百分比",
    limit: "上限",
    noLimit: "不限",
    items: "件",
    scene: "会议室费用",
    persons: "人",
    upTo: "最多可容纳 30 人",
    perPerson: "每人费用",
    yen: "日元",
    sum: "合计",
  },
  en: {
    basic: "Basic",
    basicNote: "The arrow keys change it by one step, with Shift by ten.",
    unit: "With a unit",
    limits: "Limits and step",
    money: "Money",
    moneyNote: "For large values, leave out the two buttons.",
    percent: "Percent",
    sizes: "Sizes",
    empty: "Empty",
    disabled: "Disabled",
    readOnly: "Read only",
    invalid: "Invalid",
    over: "More than the 30 the room holds",
    time: "Length",
    minutes: "min",
    people: "People",
    amount: "Amount",
    rate: "Percent",
    limit: "Limit",
    noLimit: "No limit",
    items: "items",
    scene: "Cost of a room",
    persons: "people",
    upTo: "The room holds up to 30",
    perPerson: "Price per person",
    yen: "yen",
    sum: "Total",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <NumberField label={t.people} defaultValue={1} style={{ width: 184 }} />
  );
}

function WithUnit() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.time}
      defaultValue={30}
      unit={t.minutes}
      style={{ width: 184 }}
    />
  );
}

function Limits() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.time}
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit={t.minutes}
      style={{ width: 184 }}
    />
  );
}

function Money() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.amount}
      defaultValue={128000}
      step={1000}
      leading="¥"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}

function Percent() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.rate}
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <NumberField
        size="large"
        label={t.time}
        defaultValue={30}
        unit={t.minutes}
      />
      <NumberField
        size="regular"
        label={t.time}
        defaultValue={30}
        unit={t.minutes}
      />
      <NumberField
        size="small"
        label={t.time}
        defaultValue={30}
        unit={t.minutes}
      />
      <NumberField
        size="compact"
        label={t.time}
        defaultValue={30}
        unit={t.minutes}
      />
    </Variants>
  );
}

function Empty() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.limit}
      placeholder={t.noLimit}
      unit={t.items}
      style={{ width: 184 }}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <NumberField
      disabled
      label={t.time}
      defaultValue={45}
      unit={t.minutes}
      style={{ width: 184 }}
    />
  );
}

function ReadOnly() {
  const t = useTexts(texts);
  return (
    <NumberField
      readOnly
      label={t.time}
      defaultValue={45}
      unit={t.minutes}
      style={{ width: 184 }}
    />
  );
}

function Invalid() {
  const t = useTexts(texts);
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>{t.people}</FieldLabel>
      <NumberField defaultValue={42} unit={t.persons} />
      <FieldMessage error={t.over} />
    </Field>
  );
}

function RoomCost() {
  const t = useTexts(texts);
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(4800);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>{t.people}</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit={t.persons}
        />
        <FieldMessage>{t.upTo}</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>{t.perPerson}</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit={t.yen}
        />
      </Field>
      <p
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: 0,
        }}
      >
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
        >
          {t.sum}
        </span>
        <strong className="ui-tabular" style={{ fontSize: "var(--text-2xl)" }}>
          {((people ?? 0) * (price ?? 0)).toLocaleString()} {t.yen}
        </strong>
      </p>
    </div>
  );
}

export default function NumberFieldDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.unit} of={WithUnit} />
      <Example title={t.limits} of={Limits} />
      <Example title={t.money} note={t.moneyNote} of={Money} />
      <Example title={t.percent} of={Percent} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.empty} of={Empty} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.readOnly} of={ReadOnly} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.scene} of={RoomCost} />
    </Examples>
  );
}
