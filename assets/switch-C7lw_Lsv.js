import{$c as e,Qc as t,V as n,ci as r,dr as i,fr as a,pc as o,pr as s,ui as c,zn as l}from"./index-BEZZwldl.js";var u=e(t(),1),d=o(),f={title:{ja:`スイッチ`,zh:`开关`,en:`Switch`},group:`inputs`,order:12},p=r({ja:{basic:`基本`,sizeTitle:`サイズ`,readOnly:`読み取り専用`,withText:`文を添える`,sizes:`サイズと状態`,sizesNote:`押しているあいだ、つまみが先に伸びます。`,notices:`通知`,disabled:`無効`,scene:`会議の設定`,transcript:`文字起こし`,transcriptNote:`話した内容をその場で文字にします`,mail:`要約メール`,mailNote:`終わったあとに要点をまとめて届けます`,share:`外部との共有`,shareNote:`管理者が許可すると使えます`},zh:{basic:`基本用法`,sizeTitle:`尺寸`,readOnly:`只读`,withText:`带文字`,sizes:`尺寸与状态`,sizesNote:`按住时滑块先伸长。`,notices:`通知`,disabled:`禁用`,scene:`会议设置`,transcript:`实时转写`,transcriptNote:`把说的话当场转成文字`,mail:`摘要邮件`,mailNote:`会后把要点整理好发给你`,share:`对外共享`,shareNote:`管理员允许后可用`},en:{basic:`Basic`,sizeTitle:`Sizes`,readOnly:`Read only`,withText:`With text`,sizes:`Sizes and states`,sizesNote:`While you press, the knob stretches first.`,notices:`Notifications`,disabled:`Disabled`,scene:`Meeting settings`,transcript:`Live transcript`,transcriptNote:`Turns speech into text as you talk`,mail:`Summary by email`,mailNote:`Sends the key points when the meeting ends`,share:`Sharing outside`,shareNote:`Available once an admin allows it`}});function m(){let e=c(p),[t,r]=(0,u.useState)(!0);return(0,d.jsx)(n,{label:e.notices,checked:t,onCheckedChange:r})}function h(){let e=c(p);return(0,d.jsxs)(s,{by:`size`,children:[(0,d.jsx)(n,{label:e.notices,size:`regular`,defaultChecked:!0}),(0,d.jsx)(n,{label:e.notices,size:`small`,defaultChecked:!0})]})}function g(){let e=c(p);return(0,d.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-6)`},children:[(0,d.jsx)(n,{label:e.notices,disabled:!0}),(0,d.jsx)(n,{label:e.notices,disabled:!0,defaultChecked:!0})]})}function _(){let e=c(p);return(0,d.jsx)(n,{label:e.notices,readOnly:!0,defaultChecked:!0})}function v(){let e=c(p);return(0,d.jsx)(l,{control:(0,d.jsx)(n,{}),description:e.mailNote,children:e.mail})}function y(){let e=c(p);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:420},children:[(0,d.jsx)(l,{controlAtEnd:!0,control:(0,d.jsx)(n,{defaultChecked:!0}),description:e.transcriptNote,children:e.transcript}),(0,d.jsx)(l,{controlAtEnd:!0,control:(0,d.jsx)(n,{}),description:e.mailNote,children:e.mail}),(0,d.jsx)(l,{controlAtEnd:!0,control:(0,d.jsx)(n,{disabled:!0}),description:e.shareNote,children:e.share})]})}function b(){let e=c(p);return(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{id:`basic`,code:{ja:`import { useState } from "react";
import { Switch } from "./ui/switch";

export function Basic() {
  const [on, setOn] = useState(true);
  return <Switch label="通知" checked={on} onCheckedChange={setOn} />;
}`,zh:`import { useState } from "react";
import { Switch } from "./ui/switch";

export function Basic() {
  const [on, setOn] = useState(true);
  return <Switch label="通知" checked={on} onCheckedChange={setOn} />;
}`,en:`import { useState } from "react";
import { Switch } from "./ui/switch";

export function Basic() {
  const [on, setOn] = useState(true);
  return <Switch label="Notifications" checked={on} onCheckedChange={setOn} />;
}`},needs:{parts:[],packages:[]},title:e.basic,of:m}),(0,d.jsx)(i,{id:`sizes`,code:{ja:`import { Switch } from "./ui/switch";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Switch label="通知" size="regular" defaultChecked />
      <Switch label="通知" size="small" defaultChecked />
    </div>
  );
}`,zh:`import { Switch } from "./ui/switch";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Switch label="通知" size="regular" defaultChecked />
      <Switch label="通知" size="small" defaultChecked />
    </div>
  );
}`,en:`import { Switch } from "./ui/switch";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Switch label="Notifications" size="regular" defaultChecked />
      <Switch label="Notifications" size="small" defaultChecked />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizeTitle,note:e.sizesNote,of:h}),(0,d.jsx)(i,{id:`disabled`,code:{ja:`import { Switch } from "./ui/switch";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label="通知" disabled />
      <Switch label="通知" disabled defaultChecked />
    </div>
  );
}`,zh:`import { Switch } from "./ui/switch";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label="通知" disabled />
      <Switch label="通知" disabled defaultChecked />
    </div>
  );
}`,en:`import { Switch } from "./ui/switch";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label="Notifications" disabled />
      <Switch label="Notifications" disabled defaultChecked />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:g}),(0,d.jsx)(i,{id:`read-only`,code:{ja:`import { Switch } from "./ui/switch";

export function ReadOnly() {
  return <Switch label="通知" readOnly defaultChecked />;
}`,zh:`import { Switch } from "./ui/switch";

export function ReadOnly() {
  return <Switch label="通知" readOnly defaultChecked />;
}`,en:`import { Switch } from "./ui/switch";

export function ReadOnly() {
  return <Switch label="Notifications" readOnly defaultChecked />;
}`},needs:{parts:[],packages:[]},title:e.readOnly,of:_}),(0,d.jsx)(i,{id:`with-text`,code:{ja:`import { Choice } from "./ui/choice";
import { Switch } from "./ui/switch";

export function WithText() {
  return (
    <Choice
      control={<Switch />}
      description="終わったあとに要点をまとめて届けます"
    >
      要約メール
    </Choice>
  );
}`,zh:`import { Choice } from "./ui/choice";
import { Switch } from "./ui/switch";

export function WithText() {
  return (
    <Choice control={<Switch />} description="会后把要点整理好发给你">
      摘要邮件
    </Choice>
  );
}`,en:`import { Choice } from "./ui/choice";
import { Switch } from "./ui/switch";

export function WithText() {
  return (
    <Choice
      control={<Switch />}
      description="Sends the key points when the meeting ends"
    >
      Summary by email
    </Choice>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.withText,of:v}),(0,d.jsx)(i,{id:`meeting-settings`,code:{ja:`import { Choice } from "./ui/choice";
import { Switch } from "./ui/switch";

export function MeetingSettings() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <Choice
        controlAtEnd
        control={<Switch defaultChecked />}
        description="話した内容をその場で文字にします"
      >
        文字起こし
      </Choice>
      <Choice
        controlAtEnd
        control={<Switch />}
        description="終わったあとに要点をまとめて届けます"
      >
        要約メール
      </Choice>
      <Choice
        controlAtEnd
        control={<Switch disabled />}
        description="管理者が許可すると使えます"
      >
        外部との共有
      </Choice>
    </div>
  );
}`,zh:`import { Choice } from "./ui/choice";
import { Switch } from "./ui/switch";

export function MeetingSettings() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <Choice
        controlAtEnd
        control={<Switch defaultChecked />}
        description="把说的话当场转成文字"
      >
        实时转写
      </Choice>
      <Choice
        controlAtEnd
        control={<Switch />}
        description="会后把要点整理好发给你"
      >
        摘要邮件
      </Choice>
      <Choice
        controlAtEnd
        control={<Switch disabled />}
        description="管理员允许后可用"
      >
        对外共享
      </Choice>
    </div>
  );
}`,en:`import { Choice } from "./ui/choice";
import { Switch } from "./ui/switch";

export function MeetingSettings() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <Choice
        controlAtEnd
        control={<Switch defaultChecked />}
        description="Turns speech into text as you talk"
      >
        Live transcript
      </Choice>
      <Choice
        controlAtEnd
        control={<Switch />}
        description="Sends the key points when the meeting ends"
      >
        Summary by email
      </Choice>
      <Choice
        controlAtEnd
        control={<Switch disabled />}
        description="Available once an admin allows it"
      >
        Sharing outside
      </Choice>
    </div>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.scene,of:y})]})}export{b as default,f as meta};