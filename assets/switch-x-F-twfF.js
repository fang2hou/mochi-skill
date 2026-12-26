import{Y as e,ei as t,er as n,ni as r,o as i,rc as a,s as o}from"./index-D3EcfAKz.js";var s=a(),c={title:{ja:`スイッチ`,zh:`开关`,en:`Switch`},group:`inputs`,order:12},l=t({ja:{sizes:`サイズと状態`,sizesNote:`押しているあいだ、つまみが先に伸びます。`,notices:`通知`,disabled:`無効`,scene:`会議の設定`,transcript:`文字起こし`,transcriptNote:`話した内容をその場で文字にします`,mail:`要約メール`,mailNote:`終わったあとに要点をまとめて届けます`,share:`外部との共有`,shareNote:`管理者が許可すると使えます`},zh:{sizes:`尺寸与状态`,sizesNote:`按住时滑块先伸长。`,notices:`通知`,disabled:`禁用`,scene:`会议设置`,transcript:`实时转写`,transcriptNote:`把说的话当场转成文字`,mail:`摘要邮件`,mailNote:`会后把要点整理好发给你`,share:`对外共享`,shareNote:`管理员允许后可用`},en:{sizes:`Sizes and states`,sizesNote:`While you press, the knob stretches first.`,notices:`Notifications`,disabled:`Disabled`,scene:`Meeting settings`,transcript:`Live transcript`,transcriptNote:`Turns speech into text as you talk`,mail:`Summary by email`,mailNote:`Sends the key points when the meeting ends`,share:`Sharing outside`,shareNote:`Available once an admin allows it`}});function u(){let t=r(l);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(o,{title:t.sizes,note:t.sizesNote,code:{ja:`import { Switch } from "./ui/switch";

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
<Switch label="Notifications" disabled defaultChecked />`},children:[(0,s.jsxs)(i,{name:`regular`,children:[(0,s.jsx)(e,{label:t.notices}),(0,s.jsx)(e,{label:t.notices,defaultChecked:!0})]}),(0,s.jsxs)(i,{name:`small`,children:[(0,s.jsx)(e,{label:t.notices,size:`small`}),(0,s.jsx)(e,{label:t.notices,size:`small`,defaultChecked:!0})]}),(0,s.jsxs)(i,{label:t.disabled,children:[(0,s.jsx)(e,{label:t.notices,disabled:!0}),(0,s.jsx)(e,{label:t.notices,disabled:!0,defaultChecked:!0})]})]}),(0,s.jsx)(o,{title:t.scene,code:{ja:`import { Choice } from "./ui/choice";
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
</div>`},children:(0,s.jsxs)(`div`,{className:`pv-switch-scene`,children:[(0,s.jsx)(n,{controlAtEnd:!0,control:(0,s.jsx)(e,{defaultChecked:!0}),description:t.transcriptNote,children:t.transcript}),(0,s.jsx)(n,{controlAtEnd:!0,control:(0,s.jsx)(e,{}),description:t.mailNote,children:t.mail}),(0,s.jsx)(n,{controlAtEnd:!0,control:(0,s.jsx)(e,{disabled:!0}),description:t.shareNote,children:t.share})]})})]})}export{u as default,c as meta};