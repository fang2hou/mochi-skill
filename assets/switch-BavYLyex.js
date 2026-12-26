import{Rn as e,V as t,ci as n,mr as r,oi as i,pr as a,uc as o}from"./index-D9v0Er-k.js";var s=o(),c={title:{ja:`スイッチ`,zh:`开关`,en:`Switch`},group:`inputs`,order:12},l=i({ja:{sizes:`サイズと状態`,sizesNote:`押しているあいだ、つまみが先に伸びます。`,notices:`通知`,disabled:`無効`,scene:`会議の設定`,transcript:`文字起こし`,transcriptNote:`話した内容をその場で文字にします`,mail:`要約メール`,mailNote:`終わったあとに要点をまとめて届けます`,share:`外部との共有`,shareNote:`管理者が許可すると使えます`},zh:{sizes:`尺寸与状态`,sizesNote:`按住时滑块先伸长。`,notices:`通知`,disabled:`禁用`,scene:`会议设置`,transcript:`实时转写`,transcriptNote:`把说的话当场转成文字`,mail:`摘要邮件`,mailNote:`会后把要点整理好发给你`,share:`对外共享`,shareNote:`管理员允许后可用`},en:{sizes:`Sizes and states`,sizesNote:`While you press, the knob stretches first.`,notices:`Notifications`,disabled:`Disabled`,scene:`Meeting settings`,transcript:`Live transcript`,transcriptNote:`Turns speech into text as you talk`,mail:`Summary by email`,mailNote:`Sends the key points when the meeting ends`,share:`Sharing outside`,shareNote:`Available once an admin allows it`}});function u(){let i=n(l);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r,{title:i.sizes,note:i.sizesNote,code:{ja:`import { Switch } from "./ui/switch";

<Switch label="通知" />
<Switch label="通知" defaultChecked />

<Switch label="通知" size="small" />
<Switch label="通知" size="small" defaultChecked />

<Switch label="通知" disabled />
<Switch label="通知" disabled defaultChecked />`,zh:`import { Switch } from "./ui/switch";

<Switch label="通知" />
<Switch label="通知" defaultChecked />

<Switch label="通知" size="small" />
<Switch label="通知" size="small" defaultChecked />

<Switch label="通知" disabled />
<Switch label="通知" disabled defaultChecked />`,en:`import { Switch } from "./ui/switch";

<Switch label="Notifications" />
<Switch label="Notifications" defaultChecked />

<Switch label="Notifications" size="small" />
<Switch label="Notifications" size="small" defaultChecked />

<Switch label="Notifications" disabled />
<Switch label="Notifications" disabled defaultChecked />`},children:[(0,s.jsxs)(a,{name:`regular`,children:[(0,s.jsx)(t,{label:i.notices}),(0,s.jsx)(t,{label:i.notices,defaultChecked:!0})]}),(0,s.jsxs)(a,{name:`small`,children:[(0,s.jsx)(t,{label:i.notices,size:`small`}),(0,s.jsx)(t,{label:i.notices,size:`small`,defaultChecked:!0})]}),(0,s.jsxs)(a,{label:i.disabled,children:[(0,s.jsx)(t,{label:i.notices,disabled:!0}),(0,s.jsx)(t,{label:i.notices,disabled:!0,defaultChecked:!0})]})]}),(0,s.jsx)(r,{title:i.scene,code:{ja:`import { Choice } from "./ui/choice";
import { Switch } from "./ui/switch";

<div>
  <Choice
    controlAtEnd
    control={<Switch defaultChecked />}
    description="話した内容をその場で文字にします"
  >
    文字起こし
  </Choice>
  <Choice controlAtEnd control={<Switch />} description="終わったあとに要点をまとめて届けます">
    要約メール
  </Choice>
  <Choice
    controlAtEnd
    control={<Switch disabled />}
    description="管理者が許可すると使えます"
  >
    外部との共有
  </Choice>
</div>`,zh:`import { Choice } from "./ui/choice";
import { Switch } from "./ui/switch";

<div>
  <Choice
    controlAtEnd
    control={<Switch defaultChecked />}
    description="把说的话当场转成文字"
  >
    实时转写
  </Choice>
  <Choice controlAtEnd control={<Switch />} description="会后把要点整理好发给你">
    摘要邮件
  </Choice>
  <Choice
    controlAtEnd
    control={<Switch disabled />}
    description="管理员允许后可用"
  >
    对外共享
  </Choice>
</div>`,en:`import { Choice } from "./ui/choice";
import { Switch } from "./ui/switch";

<div>
  <Choice
    controlAtEnd
    control={<Switch defaultChecked />}
    description="Turns speech into text as you talk"
  >
    Live transcript
  </Choice>
  <Choice controlAtEnd control={<Switch />} description="Sends the key points when the meeting ends">
    Summary by email
  </Choice>
  <Choice
    controlAtEnd
    control={<Switch disabled />}
    description="Available once an admin allows it"
  >
    Sharing outside
  </Choice>
</div>`},children:(0,s.jsxs)(`div`,{className:`pv-switch-scene`,children:[(0,s.jsx)(e,{controlAtEnd:!0,control:(0,s.jsx)(t,{defaultChecked:!0}),description:i.transcriptNote,children:i.transcript}),(0,s.jsx)(e,{controlAtEnd:!0,control:(0,s.jsx)(t,{}),description:i.mailNote,children:i.mail}),(0,s.jsx)(e,{controlAtEnd:!0,control:(0,s.jsx)(t,{disabled:!0}),description:i.shareNote,children:i.share})]})})]})}export{u as default,c as meta};