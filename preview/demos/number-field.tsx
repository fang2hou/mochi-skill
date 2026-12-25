import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import type { FieldSize } from "../../registry/ui/field-box";
import { NumberField } from "../../registry/ui/number-field";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./number-field.css";

export const meta: DemoMeta = { title: "数字输入", group: "输入", order: 6 };

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

const yen = new Intl.NumberFormat("ja-JP");

export default function NumberFieldDemo() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(4800);
  return (
    <>
      <DemoSection title="尺寸" note="上下键加减，Shift 一次十格">
        {sizes.map((size) => (
          <DemoRow key={size} label={size}>
            <NumberField
              size={size}
              label="時間"
              className="pv-number"
              defaultValue={30}
              min={0}
              step={5}
              unit="分"
            />
            <NumberField
              size={size}
              label="人数"
              className="pv-number"
              defaultValue={1}
              min={1}
              max={20}
            />
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="形式">
        <DemoRow label="金额">
          <NumberField
            label="金額"
            className="pv-number"
            defaultValue={128000}
            step={1000}
            leading="¥"
            steppers={false}
          />
        </DemoRow>
        <DemoRow label="百分比">
          <NumberField
            label="割合"
            className="pv-number"
            defaultValue={0.35}
            min={0}
            max={1}
            step={0.05}
            format={{ style: "percent" }}
          />
        </DemoRow>
        <DemoRow label="空">
          <NumberField
            label="上限"
            className="pv-number"
            placeholder="上限なし"
            unit="件"
          />
        </DemoRow>
        <DemoRow label="禁用">
          <NumberField
            label="時間"
            className="pv-number"
            defaultValue={45}
            unit="分"
            disabled
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title="场景：预约费用">
        <div className="pv-number-scene">
          <Field>
            <FieldLabel>人数</FieldLabel>
            <NumberField
              value={people}
              onValueChange={setPeople}
              min={1}
              max={30}
              unit="名"
            />
            <FieldMessage>30名まで入室できます</FieldMessage>
          </Field>
          <Field>
            <FieldLabel>1名あたりの料金</FieldLabel>
            <NumberField
              value={price}
              onValueChange={setPrice}
              min={0}
              step={100}
              unit="円"
            />
            <FieldMessage />
          </Field>
          <p className="pv-number-scene__sum">
            <span>合計</span>
            <strong className="ui-tabular">
              {yen.format((people ?? 0) * (price ?? 0))}円
            </strong>
          </p>
        </div>
      </DemoSection>
    </>
  );
}
