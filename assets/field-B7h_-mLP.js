import{Bn as e,Fn as t,H as n,Hc as r,Mn as i,Nn as a,Pn as o,Rn as s,Uc as c,ai as l,cr as u,er as d,jn as f,ks as p,ri as m,sc as h,sr as g,yi as _,zn as v}from"./index-6cQKwXtY.js";import{t as y}from"./number-field-CBWBa4tO.js";var b=c(r(),1),x=h(),S={title:{ja:`フォーム項目`,zh:`表单项`,en:`Field`},group:`inputs`,order:3},C=m({ja:{basic:`基本`,optionalField:`任意の項目`,disabled:`無効`,oneLine:`説明とエラーは同じ行に`,oneLineNote:`エラーは説明と入れ替わりに現れ、下の内容は動きません。`,space:`スペース名`,sales:`営業部`,taken:`同じ名前のスペースがあります`,everyone:`メンバー全員に表示されます`,optional:`任意`,display:`表示名`,example:`例：田中`,clear:`エラーを消す`,raise:`エラーを出す`,validation:`入力の検証`,validationNote:`入力欄を離れたときに確かめます。`,postalWrong:`郵便番号は7桁の数字で入力してください`,postal:`郵便番号`,postalHelp:`ハイフンはなくてもかまいません`,plan:`契約プラン`,standard:`スタンダード`,planHelp:`変更は管理者にご依頼ください`,scene:`メンバーの招待`,invite:`メンバーを招待`,email:`メールアドレス`,emailWrong:`メールアドレスの形式をご確認ください`,emailHelp:`招待メールをお送りします`,role:`権限`,owner:`管理者`,editor:`編集者`,viewer:`閲覧者`,valid:`有効期間`,days:`日`,message:`メッセージ`,addWord:`ひとこと添える`,notices:`通知`,joined:`参加したら知らせる`,copyMe:`招待メールの控えを受け取る`,send:`招待を送る`},zh:{basic:`基本用法`,optionalField:`选填项`,disabled:`禁用`,oneLine:`说明与错误共用一行`,oneLineNote:`错误淡入取代说明，下面的内容不移动。`,space:`空间名称`,sales:`销售部`,taken:`已经有同名的空间`,everyone:`所有成员都能看到`,optional:`选填`,display:`显示名称`,example:`例如：小林`,clear:`消除错误`,raise:`显示错误`,validation:`自带的校验`,validationNote:`离开输入框时检查。`,postalWrong:`请输入七位数字的邮政编码`,postal:`邮政编码`,postalHelp:`可以不写连字符`,plan:`套餐`,standard:`标准版`,planHelp:`如需更改，请联系管理员`,scene:`邀请成员`,invite:`邀请成员`,email:`邮箱地址`,emailWrong:`请检查邮箱地址的格式`,emailHelp:`我们会发送邀请邮件`,role:`权限`,owner:`管理员`,editor:`编辑者`,viewer:`查看者`,valid:`有效期`,days:`天`,message:`附言`,addWord:`写一句话`,notices:`通知`,joined:`对方加入后通知我`,copyMe:`抄送一份邀请邮件给我`,send:`发送邀请`},en:{basic:`Basic`,optionalField:`An optional field`,disabled:`Disabled`,oneLine:`Help and error share a line`,oneLineNote:`The error fades in over the help text, and nothing below it moves.`,space:`Space name`,sales:`Sales`,taken:`There is already a space with this name`,everyone:`Every member sees this`,optional:`Optional`,display:`Display name`,example:`For example, Maya`,clear:`Clear the error`,raise:`Show the error`,validation:`Validation`,validationNote:`Checked when you leave the field.`,postalWrong:`Enter the postal code as seven digits`,postal:`Postal code`,postalHelp:`The hyphen is optional`,plan:`Plan`,standard:`Standard`,planHelp:`Ask an admin to change this`,scene:`Inviting a member`,invite:`Invite a member`,email:`Email address`,emailWrong:`Check the format of the address`,emailHelp:`We will send an invitation`,role:`Role`,owner:`Admin`,editor:`Editor`,viewer:`Viewer`,valid:`Valid for`,days:`days`,message:`Message`,addWord:`Add a few words`,notices:`Notifications`,joined:`Tell me when they join`,copyMe:`Send me a copy`,send:`Send invitation`}});function w(){let e=l(C);return(0,x.jsxs)(f,{style:{width:280},children:[(0,x.jsx)(i,{children:e.space}),(0,x.jsx)(_,{defaultValue:e.sales}),(0,x.jsx)(a,{children:e.everyone})]})}function T(){let e=l(C);return(0,x.jsxs)(f,{style:{width:280},children:[(0,x.jsx)(i,{note:e.optional,children:e.display}),(0,x.jsx)(_,{placeholder:e.example}),(0,x.jsx)(a,{})]})}function E(){let e=l(C),[t,n]=(0,b.useState)(!1);return(0,x.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,width:280},children:[(0,x.jsxs)(f,{invalid:t,style:{width:`100%`},children:[(0,x.jsx)(i,{children:e.space}),(0,x.jsx)(_,{defaultValue:e.sales}),(0,x.jsx)(a,{error:t?e.taken:void 0,children:e.everyone})]}),(0,x.jsx)(p,{tone:`ghost`,size:`small`,onClick:()=>n(!t),children:t?e.clear:e.raise})]})}function D(){let e=l(C);return(0,x.jsxs)(f,{validationMode:`onBlur`,validate:t=>typeof t==`string`&&/^\d{3}-?\d{4}$/u.test(t)?null:e.postalWrong,style:{width:280},children:[(0,x.jsx)(i,{children:e.postal}),(0,x.jsx)(_,{inputMode:`numeric`,placeholder:`100-0001`}),(0,x.jsx)(a,{children:e.postalHelp})]})}function O(){let e=l(C);return(0,x.jsxs)(f,{disabled:!0,style:{width:280},children:[(0,x.jsx)(i,{children:e.plan}),(0,x.jsx)(_,{defaultValue:e.standard}),(0,x.jsx)(a,{children:e.planHelp})]})}function k(){let r=l(C),[c,u]=(0,b.useState)(`tanaka@example`),[m,h]=(0,b.useState)(!1),[g,S]=(0,b.useState)(`editor`),w=m&&!/^\S+@\S+\.\S+$/u.test(c);return(0,x.jsxs)(`form`,{noValidate:!0,onSubmit:e=>{e.preventDefault(),h(!0)},style:{display:`grid`,justifyItems:`start`,gap:`var(--space-10)`,width:480},children:[(0,x.jsxs)(o,{style:{width:`100%`},children:[(0,x.jsx)(t,{children:r.invite}),(0,x.jsxs)(f,{invalid:w,children:[(0,x.jsx)(i,{children:r.email}),(0,x.jsx)(_,{type:`email`,value:c,onValueChange:e=>{u(e),h(!1)}}),(0,x.jsx)(a,{error:w?r.emailWrong:void 0,children:r.emailHelp})]}),(0,x.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(200px, 1fr))`,gap:`var(--space-10)`},children:[(0,x.jsxs)(f,{children:[(0,x.jsx)(i,{children:r.role}),(0,x.jsx)(n,{label:r.role,value:g,options:[{value:`owner`,label:r.owner},{value:`editor`,label:r.editor},{value:`viewer`,label:r.viewer}],onValueChange:S})]}),(0,x.jsxs)(f,{children:[(0,x.jsx)(i,{children:r.valid}),(0,x.jsx)(y,{defaultValue:14,min:1,max:90,unit:r.days})]})]}),(0,x.jsxs)(f,{children:[(0,x.jsx)(i,{note:r.optional,children:r.message}),(0,x.jsx)(d,{minRows:2,placeholder:r.addWord})]}),(0,x.jsxs)(e,{defaultValue:[`notice`],"aria-label":r.notices,children:[(0,x.jsx)(s,{control:(0,x.jsx)(v,{name:`notice`,value:`notice`}),children:r.joined}),(0,x.jsx)(s,{control:(0,x.jsx)(v,{name:`copy`,value:`copy`}),children:r.copyMe})]})]}),(0,x.jsx)(p,{tone:`primary`,type:`submit`,children:r.send})]})}function A(){let e=l(C);return(0,x.jsxs)(u,{children:[(0,x.jsx)(g,{id:`basic`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Basic() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>スペース名</FieldLabel>
      <Input defaultValue="営業部" />
      <FieldMessage>メンバー全員に表示されます</FieldMessage>
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Basic() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>空间名称</FieldLabel>
      <Input defaultValue="销售部" />
      <FieldMessage>所有成员都能看到</FieldMessage>
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Basic() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>Space name</FieldLabel>
      <Input defaultValue="Sales" />
      <FieldMessage>Every member sees this</FieldMessage>
    </Field>
  );
}`},needs:[`input`],title:e.basic,of:w}),(0,x.jsx)(g,{id:`optional`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Optional() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note="任意">表示名</FieldLabel>
      <Input placeholder="例：田中" />
      <FieldMessage />
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Optional() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note="选填">显示名称</FieldLabel>
      <Input placeholder="例如：小林" />
      <FieldMessage />
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Optional() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note="Optional">Display name</FieldLabel>
      <Input placeholder="For example, Maya" />
      <FieldMessage />
    </Field>
  );
}`},needs:[`input`],title:e.optionalField,of:T}),(0,x.jsx)(g,{id:`error-in-place`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function ErrorInPlace() {
  const [wrong, setWrong] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 280 }}>
      <Field invalid={wrong} style={{ width: "100%" }}>
        <FieldLabel>スペース名</FieldLabel>
        <Input defaultValue="営業部" />
        <FieldMessage
          error={wrong ? "同じ名前のスペースがあります" : undefined}
        >
          メンバー全員に表示されます
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        {wrong ? "エラーを消す" : "エラーを出す"}
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function ErrorInPlace() {
  const [wrong, setWrong] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 280 }}>
      <Field invalid={wrong} style={{ width: "100%" }}>
        <FieldLabel>空间名称</FieldLabel>
        <Input defaultValue="销售部" />
        <FieldMessage error={wrong ? "已经有同名的空间" : undefined}>
          所有成员都能看到
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        {wrong ? "消除错误" : "显示错误"}
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function ErrorInPlace() {
  const [wrong, setWrong] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 280 }}>
      <Field invalid={wrong} style={{ width: "100%" }}>
        <FieldLabel>Space name</FieldLabel>
        <Input defaultValue="Sales" />
        <FieldMessage
          error={wrong ? "There is already a space with this name" : undefined}
        >
          Every member sees this
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        {wrong ? "Clear the error" : "Show the error"}
      </Button>
    </div>
  );
}`},needs:[`button`,`input`],title:e.oneLine,note:e.oneLineNote,of:E}),(0,x.jsx)(g,{id:`validation`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Validation() {
  return (
    <Field
      validationMode="onBlur"
      validate={(value) =>
        typeof value === "string" && /^\\d{3}-?\\d{4}$/u.test(value)
          ? null
          : "郵便番号は7桁の数字で入力してください"
      }
      style={{ width: 280 }}
    >
      <FieldLabel>郵便番号</FieldLabel>
      <Input inputMode="numeric" placeholder="100-0001" />
      <FieldMessage>ハイフンはなくてもかまいません</FieldMessage>
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Validation() {
  return (
    <Field
      validationMode="onBlur"
      validate={(value) =>
        typeof value === "string" && /^\\d{3}-?\\d{4}$/u.test(value)
          ? null
          : "请输入七位数字的邮政编码"
      }
      style={{ width: 280 }}
    >
      <FieldLabel>邮政编码</FieldLabel>
      <Input inputMode="numeric" placeholder="100-0001" />
      <FieldMessage>可以不写连字符</FieldMessage>
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Validation() {
  return (
    <Field
      validationMode="onBlur"
      validate={(value) =>
        typeof value === "string" && /^\\d{3}-?\\d{4}$/u.test(value)
          ? null
          : "Enter the postal code as seven digits"
      }
      style={{ width: 280 }}
    >
      <FieldLabel>Postal code</FieldLabel>
      <Input inputMode="numeric" placeholder="100-0001" />
      <FieldMessage>The hyphen is optional</FieldMessage>
    </Field>
  );
}`},needs:[`input`],title:e.validation,note:e.validationNote,of:D}),(0,x.jsx)(g,{id:`disabled`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>契約プラン</FieldLabel>
      <Input defaultValue="スタンダード" />
      <FieldMessage>変更は管理者にご依頼ください</FieldMessage>
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>套餐</FieldLabel>
      <Input defaultValue="标准版" />
      <FieldMessage>如需更改，请联系管理员</FieldMessage>
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>Plan</FieldLabel>
      <Input defaultValue="Standard" />
      <FieldMessage>Ask an admin to change this</FieldMessage>
    </Field>
  );
}`},needs:[`input`],title:e.disabled,of:O}),(0,x.jsx)(g,{id:`invitation`,code:{ja:`import { useState } from "react";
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

export function Invitation() {
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState("editor");
  const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-10)",
        width: 480,
      }}
    >
      <Fieldset style={{ width: "100%" }}>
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
            error={failed ? "メールアドレスの形式をご確認ください" : undefined}
          >
            招待メールをお送りします
          </FieldMessage>
        </Field>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "var(--space-10)",
          }}
        >
          <Field>
            <FieldLabel>権限</FieldLabel>
            <SelectMenu
              label="権限"
              value={role}
              options={[
                { value: "owner", label: "管理者" },
                { value: "editor", label: "編集者" },
                { value: "viewer", label: "閲覧者" },
              ]}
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
    </form>
  );
}`,zh:`import { useState } from "react";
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

export function Invitation() {
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState("editor");
  const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-10)",
        width: 480,
      }}
    >
      <Fieldset style={{ width: "100%" }}>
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
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "var(--space-10)",
          }}
        >
          <Field>
            <FieldLabel>权限</FieldLabel>
            <SelectMenu
              label="权限"
              value={role}
              options={[
                { value: "owner", label: "管理员" },
                { value: "editor", label: "编辑者" },
                { value: "viewer", label: "查看者" },
              ]}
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
    </form>
  );
}`,en:`import { useState } from "react";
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

export function Invitation() {
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState("editor");
  const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-10)",
        width: 480,
      }}
    >
      <Fieldset style={{ width: "100%" }}>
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
          <FieldMessage
            error={failed ? "Check the format of the address" : undefined}
          >
            We will send an invitation
          </FieldMessage>
        </Field>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "var(--space-10)",
          }}
        >
          <Field>
            <FieldLabel>Role</FieldLabel>
            <SelectMenu
              label="Role"
              value={role}
              options={[
                { value: "owner", label: "Admin" },
                { value: "editor", label: "Editor" },
                { value: "viewer", label: "Viewer" },
              ]}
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
    </form>
  );
}`},needs:[`button`,`check-box`,`choice`,`input`,`number-field`,`select-menu`,`textarea`],title:e.scene,of:k})]})}export{A as default,S as meta};