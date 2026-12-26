import{Bn as e,Fn as t,Gc as n,H as r,Kc as i,Mn as a,Ms as o,Nn as s,Pn as c,Rn as l,Si as u,ci as d,er as f,jn as p,mr as m,oi as h,uc as g,zn as _}from"./index-D9v0Er-k.js";import{t as v}from"./number-field-BNDFWcwr.js";var y=i(n(),1),b=g(),x={title:{ja:`フォーム項目`,zh:`表单项`,en:`Field`},group:`inputs`,order:3},S=h({ja:{oneLine:`説明とエラーは同じ行に`,oneLineNote:`エラーは説明と入れ替わりに現れ、下の内容は動きません。`,space:`スペース名`,sales:`営業部`,taken:`同じ名前のスペースがあります`,everyone:`メンバー全員に表示されます`,optional:`任意`,display:`表示名`,example:`例：田中`,clear:`エラーを消す`,raise:`エラーを出す`,validation:`入力の検証`,validationNote:`入力欄を離れたときに確かめます。`,postalWrong:`郵便番号は7桁の数字で入力してください`,postal:`郵便番号`,postalHelp:`ハイフンはなくてもかまいません`,plan:`契約プラン`,standard:`スタンダード`,planHelp:`変更は管理者にご依頼ください`,scene:`メンバーの招待`,invite:`メンバーを招待`,email:`メールアドレス`,emailWrong:`メールアドレスの形式をご確認ください`,emailHelp:`招待メールをお送りします`,role:`権限`,owner:`管理者`,editor:`編集者`,viewer:`閲覧者`,valid:`有効期間`,days:`日`,message:`メッセージ`,addWord:`ひとこと添える`,notices:`通知`,joined:`参加したら知らせる`,copyMe:`招待メールの控えを受け取る`,send:`招待を送る`},zh:{oneLine:`说明与错误共用一行`,oneLineNote:`错误淡入取代说明，下面的内容不移动。`,space:`空间名称`,sales:`销售部`,taken:`已经有同名的空间`,everyone:`所有成员都能看到`,optional:`选填`,display:`显示名称`,example:`例如：小林`,clear:`消除错误`,raise:`显示错误`,validation:`自带的校验`,validationNote:`离开输入框时检查。`,postalWrong:`请输入七位数字的邮政编码`,postal:`邮政编码`,postalHelp:`可以不写连字符`,plan:`套餐`,standard:`标准版`,planHelp:`如需更改，请联系管理员`,scene:`邀请成员`,invite:`邀请成员`,email:`邮箱地址`,emailWrong:`请检查邮箱地址的格式`,emailHelp:`我们会发送邀请邮件`,role:`权限`,owner:`管理员`,editor:`编辑者`,viewer:`查看者`,valid:`有效期`,days:`天`,message:`附言`,addWord:`写一句话`,notices:`通知`,joined:`对方加入后通知我`,copyMe:`抄送一份邀请邮件给我`,send:`发送邀请`},en:{oneLine:`Help and error share a line`,oneLineNote:`The error fades in over the help text, and nothing below it moves.`,space:`Space name`,sales:`Sales`,taken:`There is already a space with this name`,everyone:`Every member sees this`,optional:`Optional`,display:`Display name`,example:`For example, Maya`,clear:`Clear the error`,raise:`Show the error`,validation:`Validation`,validationNote:`Checked when you leave the field.`,postalWrong:`Enter the postal code as seven digits`,postal:`Postal code`,postalHelp:`The hyphen is optional`,plan:`Plan`,standard:`Standard`,planHelp:`Ask an admin to change this`,scene:`Inviting a member`,invite:`Invite a member`,email:`Email address`,emailWrong:`Check the format of the address`,emailHelp:`We will send an invitation`,role:`Role`,owner:`Admin`,editor:`Editor`,viewer:`Viewer`,valid:`Valid for`,days:`days`,message:`Message`,addWord:`Add a few words`,notices:`Notifications`,joined:`Tell me when they join`,copyMe:`Send me a copy`,send:`Send invitation`}});function C(){let n=d(S),i=[{value:`owner`,label:n.owner},{value:`editor`,label:n.editor},{value:`viewer`,label:n.viewer}],[h,g]=(0,y.useState)(!1),[x,C]=(0,y.useState)(`tanaka@example`),[w,T]=(0,y.useState)(!1),[E,D]=(0,y.useState)(`editor`),O=w&&!/^\S+@\S+\.\S+$/u.test(x);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(m,{title:n.oneLine,note:n.oneLineNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

const [wrong, setWrong] = useState(false);

<div>
  <Field invalid={wrong}>
    <FieldLabel>スペース名</FieldLabel>
    <Input defaultValue="営業部" />
    <FieldMessage error={wrong ? "同じ名前のスペースがあります" : undefined}>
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
  onClick={() => setWrong(!wrong)}
>
  {wrong ? "エラーを消す" : "エラーを出す"}
</Button>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

const [wrong, setWrong] = useState(false);

<div>
  <Field invalid={wrong}>
    <FieldLabel>空间名称</FieldLabel>
    <Input defaultValue="销售部" />
    <FieldMessage error={wrong ? "已经有同名的空间" : undefined}>
      所有成员都能看到
    </FieldMessage>
  </Field>
  <Field>
    <FieldLabel note="选填">显示名称</FieldLabel>
    <Input placeholder="例如：小林" />
    <FieldMessage />
  </Field>
</div>
<Button
  tone="ghost"
  size="small"
  onClick={() => setWrong(!wrong)}
>
  {wrong ? "消除错误" : "显示错误"}
</Button>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

const [wrong, setWrong] = useState(false);

<div>
  <Field invalid={wrong}>
    <FieldLabel>Space name</FieldLabel>
    <Input defaultValue="Sales" />
    <FieldMessage error={wrong ? "There is already a space with this name" : undefined}>
      Every member sees this
    </FieldMessage>
  </Field>
  <Field>
    <FieldLabel note="Optional">Display name</FieldLabel>
    <Input placeholder="For example, Maya" />
    <FieldMessage />
  </Field>
</div>
<Button
  tone="ghost"
  size="small"
  onClick={() => setWrong(!wrong)}
>
  {wrong ? "Clear the error" : "Show the error"}
</Button>`},children:[(0,b.jsxs)(`div`,{className:`pv-field-pair`,children:[(0,b.jsxs)(p,{invalid:h,children:[(0,b.jsx)(a,{children:n.space}),(0,b.jsx)(u,{defaultValue:n.sales}),(0,b.jsx)(s,{error:h?n.taken:void 0,children:n.everyone})]}),(0,b.jsxs)(p,{children:[(0,b.jsx)(a,{note:n.optional,children:n.display}),(0,b.jsx)(u,{placeholder:n.example}),(0,b.jsx)(s,{})]})]}),(0,b.jsx)(o,{tone:`ghost`,size:`small`,className:`pv-field-switch`,onClick:()=>g(!h),children:h?n.clear:n.raise})]}),(0,b.jsx)(m,{title:n.validation,note:n.validationNote,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

<div>
  <Field
    validationMode="onBlur"
    validate={(value) =>
      typeof value === "string" && /^\\d{3}-?\\d{4}$/u.test(value)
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
</div>`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

<div>
  <Field
    validationMode="onBlur"
    validate={(value) =>
      typeof value === "string" && /^\\d{3}-?\\d{4}$/u.test(value)
        ? null
        : "请输入七位数字的邮政编码"
    }
  >
    <FieldLabel>邮政编码</FieldLabel>
    <Input inputMode="numeric" placeholder="100-0001" />
    <FieldMessage>可以不写连字符</FieldMessage>
  </Field>
  <Field disabled>
    <FieldLabel>套餐</FieldLabel>
    <Input defaultValue="标准版" />
    <FieldMessage>如需更改，请联系管理员</FieldMessage>
  </Field>
</div>`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

<div>
  <Field
    validationMode="onBlur"
    validate={(value) =>
      typeof value === "string" && /^\\d{3}-?\\d{4}$/u.test(value)
        ? null
        : "Enter the postal code as seven digits"
    }
  >
    <FieldLabel>Postal code</FieldLabel>
    <Input inputMode="numeric" placeholder="100-0001" />
    <FieldMessage>The hyphen is optional</FieldMessage>
  </Field>
  <Field disabled>
    <FieldLabel>Plan</FieldLabel>
    <Input defaultValue="Standard" />
    <FieldMessage>Ask an admin to change this</FieldMessage>
  </Field>
</div>`},children:(0,b.jsxs)(`div`,{className:`pv-field-pair`,children:[(0,b.jsxs)(p,{validationMode:`onBlur`,validate:e=>typeof e==`string`&&/^\d{3}-?\d{4}$/u.test(e)?null:n.postalWrong,children:[(0,b.jsx)(a,{children:n.postal}),(0,b.jsx)(u,{inputMode:`numeric`,placeholder:`100-0001`}),(0,b.jsx)(s,{children:n.postalHelp})]}),(0,b.jsxs)(p,{disabled:!0,children:[(0,b.jsx)(a,{children:n.plan}),(0,b.jsx)(u,{defaultValue:n.standard}),(0,b.jsx)(s,{children:n.planHelp})]})]})}),(0,b.jsx)(m,{title:n.scene,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { CheckBox, CheckBoxGroup } from "./ui/check-box";
import { Choice } from "./ui/choice";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "./ui/field";
import { Input } from "./ui/input";
import { NumberField } from "./ui/number-field";
import { SelectMenu } from "./ui/select-menu";
import { Textarea } from "./ui/textarea";

const roles = [
  { value: "owner", label: "管理者" },
  { value: "editor", label: "編集者" },
  { value: "viewer", label: "閲覧者" },
] as const;
const [email, setEmail] = useState("tanaka@example");
const [checked, setChecked] = useState(false);
const [role, setRole] = useState<(typeof roles)[number]["value"]>("editor");
const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);

<form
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
      <FieldMessage error={failed ? "メールアドレスの形式をご確認ください" : undefined}>
        招待メールをお送りします
      </FieldMessage>
    </Field>
    <div>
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
  <Button tone="primary" type="submit">
    招待を送る
  </Button>
</form>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { CheckBox, CheckBoxGroup } from "./ui/check-box";
import { Choice } from "./ui/choice";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "./ui/field";
import { Input } from "./ui/input";
import { NumberField } from "./ui/number-field";
import { SelectMenu } from "./ui/select-menu";
import { Textarea } from "./ui/textarea";

const roles = [
  { value: "owner", label: "管理员" },
  { value: "editor", label: "编辑者" },
  { value: "viewer", label: "查看者" },
] as const;
const [email, setEmail] = useState("tanaka@example");
const [checked, setChecked] = useState(false);
const [role, setRole] = useState<(typeof roles)[number]["value"]>("editor");
const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);

<form
  noValidate
  onSubmit={(event) => {
    event.preventDefault();
    setChecked(true);
  }}
>
  <Fieldset>
    <FieldsetLegend>邀请成员</FieldsetLegend>
    <Field invalid={failed}>
      <FieldLabel>邮箱地址</FieldLabel>
      <Input
        type="email"
        value={email}
        onValueChange={(next) => {
          setEmail(next);
          setChecked(false);
        }}
      />
      <FieldMessage error={failed ? "请检查邮箱地址的格式" : undefined}>
        我们会发送邀请邮件
      </FieldMessage>
    </Field>
    <div>
      <Field>
        <FieldLabel>权限</FieldLabel>
        <SelectMenu
          label="权限"
          value={role}
          options={roles}
          onValueChange={setRole}
        />
      </Field>
      <Field>
        <FieldLabel>有效期</FieldLabel>
        <NumberField defaultValue={14} min={1} max={90} unit="天" />
      </Field>
    </div>
    <Field>
      <FieldLabel note="选填">附言</FieldLabel>
      <Textarea minRows={2} placeholder="写一句话" />
    </Field>
    <CheckBoxGroup defaultValue={["notice"]} aria-label="通知">
      <Choice control={<CheckBox name="notice" value="notice" />}>
        对方加入后通知我
      </Choice>
      <Choice control={<CheckBox name="copy" value="copy" />}>
        抄送一份邀请邮件给我
      </Choice>
    </CheckBoxGroup>
  </Fieldset>
  <Button tone="primary" type="submit">
    发送邀请
  </Button>
</form>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { CheckBox, CheckBoxGroup } from "./ui/check-box";
import { Choice } from "./ui/choice";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "./ui/field";
import { Input } from "./ui/input";
import { NumberField } from "./ui/number-field";
import { SelectMenu } from "./ui/select-menu";
import { Textarea } from "./ui/textarea";

const roles = [
  { value: "owner", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
] as const;
const [email, setEmail] = useState("tanaka@example");
const [checked, setChecked] = useState(false);
const [role, setRole] = useState<(typeof roles)[number]["value"]>("editor");
const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);

<form
  noValidate
  onSubmit={(event) => {
    event.preventDefault();
    setChecked(true);
  }}
>
  <Fieldset>
    <FieldsetLegend>Invite a member</FieldsetLegend>
    <Field invalid={failed}>
      <FieldLabel>Email address</FieldLabel>
      <Input
        type="email"
        value={email}
        onValueChange={(next) => {
          setEmail(next);
          setChecked(false);
        }}
      />
      <FieldMessage error={failed ? "Check the format of the address" : undefined}>
        We will send an invitation
      </FieldMessage>
    </Field>
    <div>
      <Field>
        <FieldLabel>Role</FieldLabel>
        <SelectMenu
          label="Role"
          value={role}
          options={roles}
          onValueChange={setRole}
        />
      </Field>
      <Field>
        <FieldLabel>Valid for</FieldLabel>
        <NumberField defaultValue={14} min={1} max={90} unit="days" />
      </Field>
    </div>
    <Field>
      <FieldLabel note="Optional">Message</FieldLabel>
      <Textarea minRows={2} placeholder="Add a few words" />
    </Field>
    <CheckBoxGroup defaultValue={["notice"]} aria-label="Notifications">
      <Choice control={<CheckBox name="notice" value="notice" />}>
        Tell me when they join
      </Choice>
      <Choice control={<CheckBox name="copy" value="copy" />}>
        Send me a copy
      </Choice>
    </CheckBoxGroup>
  </Fieldset>
  <Button tone="primary" type="submit">
    Send invitation
  </Button>
</form>`},children:(0,b.jsxs)(`form`,{className:`pv-field-form`,noValidate:!0,onSubmit:e=>{e.preventDefault(),T(!0)},children:[(0,b.jsxs)(c,{children:[(0,b.jsx)(t,{children:n.invite}),(0,b.jsxs)(p,{invalid:O,children:[(0,b.jsx)(a,{children:n.email}),(0,b.jsx)(u,{type:`email`,value:x,onValueChange:e=>{C(e),T(!1)}}),(0,b.jsx)(s,{error:O?n.emailWrong:void 0,children:n.emailHelp})]}),(0,b.jsxs)(`div`,{className:`pv-field-pair`,children:[(0,b.jsxs)(p,{children:[(0,b.jsx)(a,{children:n.role}),(0,b.jsx)(r,{label:n.role,value:E,options:i,onValueChange:D})]}),(0,b.jsxs)(p,{children:[(0,b.jsx)(a,{children:n.valid}),(0,b.jsx)(v,{defaultValue:14,min:1,max:90,unit:n.days})]})]}),(0,b.jsxs)(p,{children:[(0,b.jsx)(a,{note:n.optional,children:n.message}),(0,b.jsx)(f,{minRows:2,placeholder:n.addWord})]}),(0,b.jsxs)(e,{defaultValue:[`notice`],"aria-label":n.notices,children:[(0,b.jsx)(l,{control:(0,b.jsx)(_,{name:`notice`,value:`notice`}),children:n.joined}),(0,b.jsx)(l,{control:(0,b.jsx)(_,{name:`copy`,value:`copy`}),children:n.copyMe})]})]}),(0,b.jsx)(o,{tone:`primary`,type:`submit`,className:`pv-field-submit`,children:n.send})]})})]})}export{C as default,x as meta};