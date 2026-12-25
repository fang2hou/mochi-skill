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
import { DemoSection, type DemoMeta, defineTexts, useTexts } from "../src/demo";
import "./field.css";

export const meta: DemoMeta = {
  title: { ja: "フォーム項目", zh: "表单项", en: "Field" },
  group: "inputs",
  order: 3,
};

const texts = defineTexts({
  ja: {
    oneLine: "説明とエラーは同じ行に",
    oneLineNote: "エラーは説明と入れ替わりに現れ、下の内容は動きません。",
    space: "スペース名",
    sales: "営業部",
    taken: "同じ名前のスペースがあります",
    everyone: "メンバー全員に表示されます",
    optional: "任意",
    display: "表示名",
    example: "例：田中",
    clear: "エラーを消す",
    raise: "エラーを出す",
    validation: "入力の検証",
    validationNote: "入力欄を離れたときに確かめます。",
    postalWrong: "郵便番号は7桁の数字で入力してください",
    postal: "郵便番号",
    postalHelp: "ハイフンはなくてもかまいません",
    plan: "契約プラン",
    standard: "スタンダード",
    planHelp: "変更は管理者にご依頼ください",
    scene: "メンバーの招待",
    invite: "メンバーを招待",
    email: "メールアドレス",
    emailWrong: "メールアドレスの形式をご確認ください",
    emailHelp: "招待メールをお送りします",
    role: "権限",
    owner: "管理者",
    editor: "編集者",
    viewer: "閲覧者",
    valid: "有効期間",
    days: "日",
    message: "メッセージ",
    addWord: "ひとこと添える",
    notices: "通知",
    joined: "参加したら知らせる",
    copyMe: "招待メールの控えを受け取る",
    send: "招待を送る",
  },
  zh: {
    oneLine: "说明与错误共用一行",
    oneLineNote: "错误淡入取代说明，下面的内容不移动。",
    space: "空间名称",
    sales: "销售部",
    taken: "已经有同名的空间",
    everyone: "所有成员都能看到",
    optional: "选填",
    display: "显示名称",
    example: "例如：小林",
    clear: "消除错误",
    raise: "显示错误",
    validation: "自带的校验",
    validationNote: "离开输入框时检查。",
    postalWrong: "请输入七位数字的邮政编码",
    postal: "邮政编码",
    postalHelp: "可以不写连字符",
    plan: "套餐",
    standard: "标准版",
    planHelp: "如需更改，请联系管理员",
    scene: "邀请成员",
    invite: "邀请成员",
    email: "邮箱地址",
    emailWrong: "请检查邮箱地址的格式",
    emailHelp: "我们会发送邀请邮件",
    role: "权限",
    owner: "管理员",
    editor: "编辑者",
    viewer: "查看者",
    valid: "有效期",
    days: "天",
    message: "附言",
    addWord: "写一句话",
    notices: "通知",
    joined: "对方加入后通知我",
    copyMe: "抄送一份邀请邮件给我",
    send: "发送邀请",
  },
  en: {
    oneLine: "Help and error share a line",
    oneLineNote:
      "The error fades in over the help text, and nothing below it moves.",
    space: "Space name",
    sales: "Sales",
    taken: "There is already a space with this name",
    everyone: "Every member sees this",
    optional: "Optional",
    display: "Display name",
    example: "For example, Maya",
    clear: "Clear the error",
    raise: "Show the error",
    validation: "Validation",
    validationNote: "Checked when you leave the field.",
    postalWrong: "Enter the postal code as seven digits",
    postal: "Postal code",
    postalHelp: "The hyphen is optional",
    plan: "Plan",
    standard: "Standard",
    planHelp: "Ask an admin to change this",
    scene: "Inviting a member",
    invite: "Invite a member",
    email: "Email address",
    emailWrong: "Check the format of the address",
    emailHelp: "We will send an invitation",
    role: "Role",
    owner: "Admin",
    editor: "Editor",
    viewer: "Viewer",
    valid: "Valid for",
    days: "days",
    message: "Message",
    addWord: "Add a few words",
    notices: "Notifications",
    joined: "Tell me when they join",
    copyMe: "Send me a copy",
    send: "Send invitation",
  },
});

export default function FieldDemo() {
  const t = useTexts(texts);
  const roles = [
    { value: "owner", label: t.owner },
    { value: "editor", label: t.editor },
    { value: "viewer", label: t.viewer },
  ] as const;
  const [wrong, setWrong] = useState(false);
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState<(typeof roles)[number]["value"]>("editor");
  const failed = checked && !/^\S+@\S+\.\S+$/u.test(email);
  return (
    <>
      <DemoSection title={t.oneLine} note={t.oneLineNote}>
        <div className="pv-field-pair">
          <Field invalid={wrong}>
            <FieldLabel>{t.space}</FieldLabel>
            <Input defaultValue={t.sales} />
            <FieldMessage error={wrong ? t.taken : undefined}>
              {t.everyone}
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel note={t.optional}>{t.display}</FieldLabel>
            <Input placeholder={t.example} />
            <FieldMessage />
          </Field>
        </div>
        <Button
          tone="ghost"
          size="small"
          className="pv-field-switch"
          onClick={() => setWrong(!wrong)}
        >
          {wrong ? t.clear : t.raise}
        </Button>
      </DemoSection>

      <DemoSection title={t.validation} note={t.validationNote}>
        <div className="pv-field-pair">
          <Field
            validationMode="onBlur"
            validate={(value) =>
              typeof value === "string" && /^\d{3}-?\d{4}$/u.test(value)
                ? null
                : t.postalWrong
            }
          >
            <FieldLabel>{t.postal}</FieldLabel>
            <Input inputMode="numeric" placeholder="100-0001" />
            <FieldMessage>{t.postalHelp}</FieldMessage>
          </Field>
          <Field disabled>
            <FieldLabel>{t.plan}</FieldLabel>
            <Input defaultValue={t.standard} />
            <FieldMessage>{t.planHelp}</FieldMessage>
          </Field>
        </div>
      </DemoSection>

      <DemoSection title={t.scene}>
        <form
          className="pv-field-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            setChecked(true);
          }}
        >
          <Fieldset>
            <FieldsetLegend>{t.invite}</FieldsetLegend>
            <Field invalid={failed}>
              <FieldLabel>{t.email}</FieldLabel>
              <Input
                type="email"
                value={email}
                onValueChange={(next) => {
                  setEmail(next);
                  setChecked(false);
                }}
              />
              <FieldMessage error={failed ? t.emailWrong : undefined}>
                {t.emailHelp}
              </FieldMessage>
            </Field>
            <div className="pv-field-pair">
              <Field>
                <FieldLabel>{t.role}</FieldLabel>
                <SelectMenu
                  label={t.role}
                  value={role}
                  options={roles}
                  onValueChange={setRole}
                />
              </Field>
              <Field>
                <FieldLabel>{t.valid}</FieldLabel>
                <NumberField defaultValue={14} min={1} max={90} unit={t.days} />
              </Field>
            </div>
            <Field>
              <FieldLabel note={t.optional}>{t.message}</FieldLabel>
              <Textarea minRows={2} placeholder={t.addWord} />
            </Field>
            <CheckBoxGroup defaultValue={["notice"]} aria-label={t.notices}>
              <Choice control={<CheckBox name="notice" value="notice" />}>
                {t.joined}
              </Choice>
              <Choice control={<CheckBox name="copy" value="copy" />}>
                {t.copyMe}
              </Choice>
            </CheckBoxGroup>
          </Fieldset>
          <Button tone="primary" type="submit" className="pv-field-submit">
            {t.send}
          </Button>
        </form>
      </DemoSection>
    </>
  );
}
