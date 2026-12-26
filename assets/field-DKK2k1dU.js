import{$c as e,Bn as t,Fn as n,Fs as r,H as i,In as a,Mn as o,Nn as s,Pn as c,Pr as l,Qc as u,Vn as d,ci as f,dr as p,fr as m,pc as h,tr as g,ui as _,wi as v,zn as y}from"./index-BEZZwldl.js";import{t as b}from"./number-field-CdlIDik1.js";var x=e(u(),1),S=h(),C={title:{ja:`フォーム項目`,zh:`表单项`,en:`Field`},group:`inputs`,order:3},w=f({ja:{basic:`基本`,optionalField:`任意の項目`,disabled:`無効`,oneLine:`説明とエラーは同じ行に`,oneLineNote:`エラーは説明と入れ替わりに現れ、下の内容は動きません。`,space:`スペース名`,sales:`営業部`,taken:`同じ名前のスペースがあります`,everyone:`メンバー全員に表示されます`,optional:`任意`,display:`表示名`,example:`例：田中`,clear:`エラーを消す`,raise:`エラーを出す`,validation:`入力の検証`,validationNote:`入力欄を離れたときに確かめます。`,postalWrong:`郵便番号は7桁の数字で入力してください`,postal:`郵便番号`,postalHelp:`ハイフンはなくてもかまいません`,plan:`契約プラン`,standard:`スタンダード`,planHelp:`変更は管理者にご依頼ください`,scene:`メンバーの招待`,invite:`メンバーを招待`,email:`メールアドレス`,emailWrong:`メールアドレスの形式をご確認ください`,emailHelp:`招待メールをお送りします`,role:`権限`,owner:`管理者`,editor:`編集者`,viewer:`閲覧者`,valid:`有効期間`,days:`日`,message:`メッセージ`,addWord:`ひとこと添える`,notices:`通知`,joined:`参加したら知らせる`,copyMe:`招待メールの控えを受け取る`,send:`招待を送る`},zh:{basic:`基本用法`,optionalField:`选填项`,disabled:`禁用`,oneLine:`说明与错误共用一行`,oneLineNote:`错误淡入取代说明，下面的内容不移动。`,space:`空间名称`,sales:`销售部`,taken:`已经有同名的空间`,everyone:`所有成员都能看到`,optional:`选填`,display:`显示名称`,example:`例如：小林`,clear:`消除错误`,raise:`显示错误`,validation:`自带的校验`,validationNote:`离开输入框时检查。`,postalWrong:`请输入七位数字的邮政编码`,postal:`邮政编码`,postalHelp:`可以不写连字符`,plan:`套餐`,standard:`标准版`,planHelp:`如需更改，请联系管理员`,scene:`邀请成员`,invite:`邀请成员`,email:`邮箱地址`,emailWrong:`请检查邮箱地址的格式`,emailHelp:`我们会发送邀请邮件`,role:`权限`,owner:`管理员`,editor:`编辑者`,viewer:`查看者`,valid:`有效期`,days:`天`,message:`附言`,addWord:`写一句话`,notices:`通知`,joined:`对方加入后通知我`,copyMe:`抄送一份邀请邮件给我`,send:`发送邀请`},en:{basic:`Basic`,optionalField:`An optional field`,disabled:`Disabled`,oneLine:`Help and error share a line`,oneLineNote:`The error fades in over the help text, and nothing below it moves.`,space:`Space name`,sales:`Sales`,taken:`There is already a space with this name`,everyone:`Every member sees this`,optional:`Optional`,display:`Display name`,example:`For example, Maya`,clear:`Clear the error`,raise:`Show the error`,validation:`Validation`,validationNote:`Checked when you leave the field.`,postalWrong:`Enter the postal code as seven digits`,postal:`Postal code`,postalHelp:`The hyphen is optional`,plan:`Plan`,standard:`Standard`,planHelp:`Ask an admin to change this`,scene:`Inviting a member`,invite:`Invite a member`,email:`Email address`,emailWrong:`Check the format of the address`,emailHelp:`We will send an invitation`,role:`Role`,owner:`Admin`,editor:`Editor`,viewer:`Viewer`,valid:`Valid for`,days:`days`,message:`Message`,addWord:`Add a few words`,notices:`Notifications`,joined:`Tell me when they join`,copyMe:`Send me a copy`,send:`Send invitation`}});function T(){let e=_(w);return(0,S.jsxs)(o,{style:{width:280},children:[(0,S.jsx)(s,{children:e.space}),(0,S.jsx)(v,{defaultValue:e.sales}),(0,S.jsx)(c,{children:e.everyone})]})}function E(){let e=_(w);return(0,S.jsxs)(o,{style:{width:280},children:[(0,S.jsx)(s,{note:e.optional,children:e.display}),(0,S.jsx)(v,{placeholder:e.example}),(0,S.jsx)(c,{})]})}function D(){let e=_(w),[t,n]=(0,x.useState)(!1);return(0,S.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,width:280},children:[(0,S.jsxs)(o,{invalid:t,style:{width:`100%`},children:[(0,S.jsx)(s,{children:e.space}),(0,S.jsx)(v,{defaultValue:e.sales}),(0,S.jsx)(c,{error:t?e.taken:void 0,children:e.everyone})]}),(0,S.jsx)(r,{tone:`ghost`,size:`small`,onClick:()=>n(!t),children:(0,S.jsx)(l,{current:t?e.clear:e.raise,variants:[e.clear,e.raise],align:`center`})})]})}function O(){let e=_(w);return(0,S.jsxs)(o,{validationMode:`onBlur`,validate:t=>typeof t==`string`&&/^\d{3}-?\d{4}$/u.test(t)?null:e.postalWrong,style:{width:280},children:[(0,S.jsx)(s,{children:e.postal}),(0,S.jsx)(v,{inputMode:`numeric`,placeholder:`100-0001`}),(0,S.jsx)(c,{children:e.postalHelp})]})}function k(){let e=_(w);return(0,S.jsxs)(o,{disabled:!0,style:{width:280},children:[(0,S.jsx)(s,{children:e.plan}),(0,S.jsx)(v,{defaultValue:e.standard}),(0,S.jsx)(c,{children:e.planHelp})]})}function A(){let e=_(w),[l,u]=(0,x.useState)(`tanaka@example`),[f,p]=(0,x.useState)(!1),[m,h]=(0,x.useState)(`editor`),C=f&&!/^\S+@\S+\.\S+$/u.test(l);return(0,S.jsxs)(`form`,{noValidate:!0,onSubmit:e=>{e.preventDefault(),p(!0)},style:{display:`grid`,justifyItems:`start`,gap:`var(--space-10)`,width:480},children:[(0,S.jsxs)(n,{style:{width:`100%`},children:[(0,S.jsx)(a,{children:e.invite}),(0,S.jsxs)(o,{invalid:C,children:[(0,S.jsx)(s,{children:e.email}),(0,S.jsx)(v,{type:`email`,value:l,onValueChange:e=>{u(e),p(!1)}}),(0,S.jsx)(c,{error:C?e.emailWrong:void 0,children:e.emailHelp})]}),(0,S.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(200px, 1fr))`,gap:`var(--space-10)`},children:[(0,S.jsxs)(o,{children:[(0,S.jsx)(s,{children:e.role}),(0,S.jsx)(i,{label:e.role,value:m,options:[{value:`owner`,label:e.owner},{value:`editor`,label:e.editor},{value:`viewer`,label:e.viewer}],onValueChange:h})]}),(0,S.jsxs)(o,{children:[(0,S.jsx)(s,{children:e.valid}),(0,S.jsx)(b,{defaultValue:14,min:1,max:90,unit:e.days})]})]}),(0,S.jsxs)(o,{children:[(0,S.jsx)(s,{note:e.optional,children:e.message}),(0,S.jsx)(g,{minRows:2,placeholder:e.addWord})]}),(0,S.jsxs)(d,{defaultValue:[`notice`],"aria-label":e.notices,children:[(0,S.jsx)(y,{control:(0,S.jsx)(t,{name:`notice`,value:`notice`}),children:e.joined}),(0,S.jsx)(y,{control:(0,S.jsx)(t,{name:`copy`,value:`copy`}),children:e.copyMe})]})]}),(0,S.jsx)(r,{tone:`primary`,type:`submit`,children:e.send})]})}function j(){let e=_(w);return(0,S.jsxs)(m,{children:[(0,S.jsx)(p,{id:`basic`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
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
}`},needs:{parts:[`input`],packages:[]},title:e.basic,of:T}),(0,S.jsx)(p,{id:`optional`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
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
}`},needs:{parts:[`input`],packages:[]},title:e.optionalField,of:E}),(0,S.jsx)(p,{id:`error-in-place`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { StableText } from "./ui/stable-text";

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
        <StableText
          current={wrong ? "エラーを消す" : "エラーを出す"}
          variants={["エラーを消す", "エラーを出す"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { StableText } from "./ui/stable-text";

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
        <StableText
          current={wrong ? "消除错误" : "显示错误"}
          variants={["消除错误", "显示错误"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { StableText } from "./ui/stable-text";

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
        <StableText
          current={wrong ? "Clear the error" : "Show the error"}
          variants={["Clear the error", "Show the error"]}
          align="center"
        />
      </Button>
    </div>
  );
}`},needs:{parts:[`button`,`input`,`stable-text`],packages:[]},title:e.oneLine,note:e.oneLineNote,of:D}),(0,S.jsx)(p,{id:`validation`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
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
}`},needs:{parts:[`input`],packages:[]},title:e.validation,note:e.validationNote,of:O}),(0,S.jsx)(p,{id:`disabled`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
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
}`},needs:{parts:[`input`],packages:[]},title:e.disabled,of:k}),(0,S.jsx)(p,{id:`invitation`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[`button`,`check-box`,`choice`,`input`,`number-field`,`select-menu`,`textarea`],packages:[]},title:e.scene,of:A})]})}export{j as default,C as meta};