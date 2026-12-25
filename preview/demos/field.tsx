import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { CheckBox, CheckBoxGroup } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "../../registry/ui/field";
import { Input } from "../../registry/ui/input";
import { NumberField } from "../../registry/ui/number-field";
import { SelectMenu } from "../../registry/ui/select-menu";
import { Textarea } from "../../registry/ui/textarea";
import { DemoSection, type DemoMeta } from "../src/demo";
import "./field.css";

export const meta: DemoMeta = { title: "表单项", group: "输入", order: 3 };

const roles = [
  { value: "owner", label: "管理者" },
  { value: "editor", label: "編集者" },
  { value: "viewer", label: "閲覧者" },
] as const;

export default function FieldDemo() {
  const [wrong, setWrong] = useState(false);
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState<(typeof roles)[number]["value"]>("editor");
  const failed = checked && !/^\S+@\S+\.\S+$/u.test(email);
  return (
    <>
      <DemoSection
        title="说明与错误同占一行"
        note="错误淡入时取代说明，下面的内容不移动"
      >
        <div className="pv-field-pair">
          <Field invalid={wrong}>
            <FieldLabel>スペース名</FieldLabel>
            <Input defaultValue="営業部" />
            <FieldMessage
              error={wrong ? "同じ名前のスペースがあります" : undefined}
            >
              メンバー全員に表示されます
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel note="任意">表示名</FieldLabel>
            <Input placeholder="例：田中" />
            <FieldMessage />
          </Field>
        </div>
        <Button
          tone="ghost"
          size="small"
          className="pv-field-switch"
          onClick={() => setWrong(!wrong)}
        >
          {wrong ? "エラーを消す" : "エラーを出す"}
        </Button>
      </DemoSection>

      <DemoSection title="自带的校验" note="离开输入框时检查">
        <div className="pv-field-pair">
          <Field
            validationMode="onBlur"
            validate={(value) =>
              typeof value === "string" && /^\d{3}-?\d{4}$/u.test(value)
                ? null
                : "郵便番号は7桁の数字で入力してください"
            }
          >
            <FieldLabel>郵便番号</FieldLabel>
            <Input inputMode="numeric" placeholder="100-0001" />
            <FieldMessage>ハイフンはなくてもかまいません</FieldMessage>
          </Field>
          <Field disabled>
            <FieldLabel>契約プラン</FieldLabel>
            <Input defaultValue="スタンダード" />
            <FieldMessage>変更は管理者にご依頼ください</FieldMessage>
          </Field>
        </div>
      </DemoSection>

      <DemoSection title="场景：邀请成员">
        <form
          className="pv-field-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            setChecked(true);
          }}
        >
          <Fieldset>
            <FieldsetLegend>メンバーを招待</FieldsetLegend>
            <Field invalid={failed}>
              <FieldLabel>メールアドレス</FieldLabel>
              <Input
                type="email"
                value={email}
                onValueChange={(next) => {
                  setEmail(next);
                  setChecked(false);
                }}
              />
              <FieldMessage
                error={
                  failed ? "メールアドレスの形式をご確認ください" : undefined
                }
              >
                招待メールをお送りします
              </FieldMessage>
            </Field>
            <div className="pv-field-pair">
              <Field>
                <FieldLabel>権限</FieldLabel>
                <SelectMenu
                  label="権限"
                  value={role}
                  options={roles}
                  onValueChange={setRole}
                />
              </Field>
              <Field>
                <FieldLabel>有効期間</FieldLabel>
                <NumberField defaultValue={14} min={1} max={90} unit="日" />
              </Field>
            </div>
            <Field>
              <FieldLabel note="任意">メッセージ</FieldLabel>
              <Textarea minRows={2} placeholder="ひとこと添える" />
            </Field>
            <CheckBoxGroup defaultValue={["notice"]} aria-label="通知">
              <Choice control={<CheckBox name="notice" value="notice" />}>
                参加したら知らせる
              </Choice>
              <Choice control={<CheckBox name="copy" value="copy" />}>
                招待メールの控えを受け取る
              </Choice>
            </CheckBoxGroup>
          </Fieldset>
          <Button tone="primary" type="submit" className="pv-field-submit">
            招待を送る
          </Button>
        </form>
      </DemoSection>
    </>
  );
}
