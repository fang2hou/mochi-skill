import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import type { FieldSize } from "../../registry/ui/field-box";
import { NumberField } from "../../registry/ui/number-field";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./number-field.css";

export const meta: DemoMeta = {
  title: { ja: "数値入力", zh: "数字输入", en: "Number field" },
  group: "inputs",
  order: 6,
};

const texts = defineTexts({
  ja: {
    sizes: "サイズ",
    sizesNote: "上下キーで増減し、Shift を押しながらだと十ずつ動きます。",
    time: "時間",
    minutes: "分",
    people: "人数",
    forms: "書式",
    money: "金額",
    percent: "割合",
    empty: "空",
    limit: "上限",
    noLimit: "上限なし",
    items: "件",
    disabled: "無効",
    scene: "会議室の料金",
    persons: "名",
    upTo: "30名まで入室できます",
    perPerson: "1名あたりの料金",
    yen: "円",
    sum: "合計",
  },
  zh: {
    sizes: "尺寸",
    sizesNote: "上下键加减，按住 Shift 一次十格。",
    time: "时长",
    minutes: "分钟",
    people: "人数",
    forms: "形式",
    money: "金额",
    percent: "百分比",
    empty: "空",
    limit: "上限",
    noLimit: "不限",
    items: "件",
    disabled: "禁用",
    scene: "会议室费用",
    persons: "人",
    upTo: "最多可容纳 30 人",
    perPerson: "每人费用",
    yen: "日元",
    sum: "合计",
  },
  en: {
    sizes: "Sizes",
    sizesNote: "The arrow keys change it by one step, with Shift by ten.",
    time: "Length",
    minutes: "min",
    people: "People",
    forms: "Formats",
    money: "Amount",
    percent: "Percent",
    empty: "Empty",
    limit: "Limit",
    noLimit: "No limit",
    items: "items",
    disabled: "Disabled",
    scene: "Cost of a room",
    persons: "people",
    upTo: "The room holds up to 30",
    perPerson: "Price per person",
    yen: "yen",
    sum: "Total",
  },
});

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

const amount = new Intl.NumberFormat();

export default function NumberFieldDemo() {
  const t = useTexts(texts);
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(4800);
  return (
    <>
      <DemoSection title={t.sizes} note={t.sizesNote}>
        {sizes.map((size) => (
          <DemoRow key={size} name={size}>
            <NumberField
              size={size}
              label={t.time}
              className="pv-number"
              defaultValue={30}
              min={0}
              step={5}
              unit={t.minutes}
            />
            <NumberField
              size={size}
              label={t.people}
              className="pv-number"
              defaultValue={1}
              min={1}
              max={20}
            />
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title={t.forms}>
        <DemoRow label={t.money}>
          <NumberField
            label={t.money}
            className="pv-number"
            defaultValue={128000}
            step={1000}
            leading="¥"
            steppers={false}
          />
        </DemoRow>
        <DemoRow label={t.percent}>
          <NumberField
            label={t.percent}
            className="pv-number"
            defaultValue={0.35}
            min={0}
            max={1}
            step={0.05}
            format={{ style: "percent" }}
          />
        </DemoRow>
        <DemoRow label={t.empty}>
          <NumberField
            label={t.limit}
            className="pv-number"
            placeholder={t.noLimit}
            unit={t.items}
          />
        </DemoRow>
        <DemoRow label={t.disabled}>
          <NumberField
            label={t.time}
            className="pv-number"
            defaultValue={45}
            unit={t.minutes}
            disabled
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene}>
        <div className="pv-number-scene">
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
            <FieldMessage />
          </Field>
          <p className="pv-number-scene__sum">
            <span>{t.sum}</span>
            <strong className="ui-tabular">
              {amount.format((people ?? 0) * (price ?? 0))} {t.yen}
            </strong>
          </p>
        </div>
      </DemoSection>
    </>
  );
}
