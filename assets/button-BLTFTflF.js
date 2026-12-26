import{Ec as e,Es as t,Lc as n,Nc as r,Rc as i,Tc as a,Ts as o,_c as s,a as c,ei as l,hc as u,i as d,jc as f,ni as p,o as m,ps as h,r as g,rc as _,s as v}from"./index-D3EcfAKz.js";import{t as y}from"./ellipsis-BBK-40mh.js";import{t as b}from"./pencil-UnlEo4Ys.js";import{t as x}from"./plus-Daw_7-Zm.js";import{t as S}from"./settings-CyTb0bM5.js";import{t as C}from"./trash-Bp3v3qpB.js";var w=i(n(),1),T=_(),E={title:{ja:`ボタン`,zh:`按钮`,en:`Button`},group:`basics`,order:1},D=l({ja:{tones:`色調`,disabled:`無効`,sizes:`サイズ`,saveIt:`保存する`,backToDraft:`下書きに戻す`,cancelIt:`キャンセル`,details:`詳細を見る`,later:`あとで`,sort:`並べ替え`,remove:`削除する`,revoke:`取り消す`,leave:`退出する`,overwrite:`上書きする`,review:`確認する`,summary:`要約を作成`,sizesNote:`角の丸みは高さだけで決まり、色調や幅では変わりません。`,start:`会議を開始`,addItem:`項目を追加`,next:`次へ進む`,settings:`設定`,iconButtons:`アイコンボタン`,iconButtonsNote:`ポインターを重ねるか、フォーカスすると名前が出ます。`,pressed:`オンとオフ`,pin:`ピン留め`,copy:`コピー`,edit:`編集`,scene:`議事録の書き出し`,sceneNote:`並ぶボタンは同じ幅にし、主な操作は一つに絞ります。`,exportMinutes:`議事録を書き出す`,close:`閉じる`,sceneText:`決定事項と宿題をまとめた議事録を、参加者に共有できる形式で保存します。`,more:`その他`,polish:`要約を整える`,exportIt:`書き出す`,compare:`主な操作は一つ`,compareDo:`いちばんしてほしいことが、ひと目でわかります。`,compareDont:`どちらも濃いと、読んで比べるまで選べません。`},zh:{tones:`色调`,disabled:`禁用`,sizes:`尺寸`,saveIt:`保存`,backToDraft:`退回草稿`,cancelIt:`取消`,details:`查看详情`,later:`以后再说`,sort:`排序`,remove:`删除`,revoke:`撤销`,leave:`退出`,overwrite:`覆盖`,review:`去确认`,summary:`生成摘要`,sizesNote:`圆角只由高度决定，与色调、宽度无关。`,start:`开始会议`,addItem:`添加一项`,next:`下一步`,settings:`设置`,iconButtons:`图标按钮`,iconButtonsNote:`悬停或聚焦时显示名称。`,pressed:`按下状态`,pin:`置顶`,copy:`复制`,edit:`编辑`,scene:`导出会议纪要`,sceneNote:`同级按钮等宽，主操作只有一个。`,exportMinutes:`导出会议纪要`,close:`关闭`,sceneText:`把决定与待办整理成会议纪要，存为可以分享给参会者的格式。`,more:`更多`,polish:`润色摘要`,exportIt:`导出`,compare:`主操作只有一个`,compareDo:`一眼就知道该点哪一个。`,compareDont:`两个都很重，得逐个读完才能选。`},en:{tones:`Tones`,disabled:`Disabled`,sizes:`Sizes`,saveIt:`Save`,backToDraft:`Back to draft`,cancelIt:`Cancel`,details:`See details`,later:`Later`,sort:`Sort`,remove:`Delete`,revoke:`Revoke`,leave:`Leave`,overwrite:`Overwrite`,review:`Review`,summary:`Write a summary`,sizesNote:`The corner follows the height alone, whatever the tone or width.`,start:`Start meeting`,addItem:`Add item`,next:`Continue`,settings:`Settings`,iconButtons:`Icon buttons`,iconButtonsNote:`The name appears on hover and on focus.`,pressed:`Pressed`,pin:`Pin`,copy:`Copy`,edit:`Edit`,scene:`Exporting the minutes`,sceneNote:`Buttons side by side share one width, and only one of them leads.`,exportMinutes:`Export the minutes`,close:`Close`,sceneText:`Saves the decisions and follow-ups in a format you can share with everyone who attended.`,more:`More`,polish:`Refine summary`,exportIt:`Export`,compare:`One button leads`,compareDo:`You can tell at a glance what to press.`,compareDont:`When both are heavy, you have to read them to choose.`}}),O=[[`regular`,`36`],[`small`,`32`],[`compact`,`28`],[`tiny`,`24`]],k=[`quiet`,`plain`,`ghost`,`secondary`,`danger`,`success`],A={regular:20,small:16,compact:16,tiny:14};function j(){let n=p(D),i=[[`primary`,n.saveIt],[`secondary`,n.backToDraft],[`ghost`,n.cancelIt],[`quiet`,n.details],[`plain`,n.later],[`surface`,n.sort],[`danger`,n.remove],[`danger-soft`,n.revoke],[`danger-tint`,n.leave],[`warning`,n.overwrite],[`warning-soft`,n.review],[`ai`,n.summary]],[l,_]=(0,w.useState)(!0);return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(v,{title:n.tones,props:[`tone`],code:{ja:`import { Button, type ButtonTone } from "./ui/button";

const tones: readonly (readonly [ButtonTone, string])[] = [
  ["primary", "保存する"],
  ["secondary", "下書きに戻す"],
  ["ghost", "キャンセル"],
  ["quiet", "詳細を見る"],
  ["plain", "あとで"],
  ["surface", "並べ替え"],
  ["danger", "削除する"],
  ["danger-soft", "取り消す"],
  ["danger-tint", "退出する"],
  ["warning", "上書きする"],
  ["warning-soft", "確認する"],
  ["ai", "要約を作成"],
];

{tones.map(([tone, label]) => (
  <Button key={tone} tone={tone}>
    {label}
  </Button>
))}

{tones.slice(0, 4).map(([tone, label]) => (
  <Button key={tone} tone={tone} disabled>
    {label}
  </Button>
))}`,zh:`import { Button, type ButtonTone } from "./ui/button";

const tones: readonly (readonly [ButtonTone, string])[] = [
  ["primary", "保存"],
  ["secondary", "退回草稿"],
  ["ghost", "取消"],
  ["quiet", "查看详情"],
  ["plain", "以后再说"],
  ["surface", "排序"],
  ["danger", "删除"],
  ["danger-soft", "撤销"],
  ["danger-tint", "退出"],
  ["warning", "覆盖"],
  ["warning-soft", "去确认"],
  ["ai", "生成摘要"],
];

{tones.map(([tone, label]) => (
  <Button key={tone} tone={tone}>
    {label}
  </Button>
))}

{tones.slice(0, 4).map(([tone, label]) => (
  <Button key={tone} tone={tone} disabled>
    {label}
  </Button>
))}`,en:`import { Button, type ButtonTone } from "./ui/button";

const tones: readonly (readonly [ButtonTone, string])[] = [
  ["primary", "Save"],
  ["secondary", "Back to draft"],
  ["ghost", "Cancel"],
  ["quiet", "See details"],
  ["plain", "Later"],
  ["surface", "Sort"],
  ["danger", "Delete"],
  ["danger-soft", "Revoke"],
  ["danger-tint", "Leave"],
  ["warning", "Overwrite"],
  ["warning-soft", "Review"],
  ["ai", "Write a summary"],
];

{tones.map(([tone, label]) => (
  <Button key={tone} tone={tone}>
    {label}
  </Button>
))}

{tones.slice(0, 4).map(([tone, label]) => (
  <Button key={tone} tone={tone} disabled>
    {label}
  </Button>
))}`},children:[(0,T.jsx)(m,{children:i.map(([e,t])=>(0,T.jsx)(o,{tone:e,children:t},e))}),(0,T.jsx)(m,{label:n.disabled,children:i.slice(0,4).map(([e,t])=>(0,T.jsx)(o,{tone:e,disabled:!0,children:t},e))})]}),(0,T.jsx)(v,{title:n.sizes,note:n.sizesNote,code:{ja:`import { ArrowRight, Plus, Settings } from "lucide-react";
import { Button, IconButton, type ButtonSize } from "./ui/button";
import { Icon } from "./ui/icon";

const sizes: readonly (readonly [ButtonSize, string])[] = [
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];

const iconSizeBySize = {
  regular: 20,
  small: 16,
  compact: 16,
  tiny: 14,
} as const;

{sizes.map(([size, height]) => (
  <div key={size}>
    <Button tone="primary" size={size}>
      会議を開始
    </Button>
    <Button
      tone="ghost"
      size={size}
      leading={<Icon icon={Plus} size={size === "tiny" ? 14 : 16} />}
    >
      項目を追加
    </Button>
    <Button
      tone="secondary"
      size={size}
      trailing={
        <Icon icon={ArrowRight} size={size === "tiny" ? 14 : 16} />
      }
    >
      次へ進む
    </Button>
    <IconButton label="設定" size={size}>
      <Icon icon={Settings} size={iconSizeBySize[size]} />
    </IconButton>
  </div>
))}`,zh:`import { ArrowRight, Plus, Settings } from "lucide-react";
import { Button, IconButton, type ButtonSize } from "./ui/button";
import { Icon } from "./ui/icon";

const sizes: readonly (readonly [ButtonSize, string])[] = [
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];

const iconSizeBySize = {
  regular: 20,
  small: 16,
  compact: 16,
  tiny: 14,
} as const;

{sizes.map(([size, height]) => (
  <div key={size}>
    <Button tone="primary" size={size}>
      开始会议
    </Button>
    <Button
      tone="ghost"
      size={size}
      leading={<Icon icon={Plus} size={size === "tiny" ? 14 : 16} />}
    >
      添加一项
    </Button>
    <Button
      tone="secondary"
      size={size}
      trailing={
        <Icon icon={ArrowRight} size={size === "tiny" ? 14 : 16} />
      }
    >
      下一步
    </Button>
    <IconButton label="设置" size={size}>
      <Icon icon={Settings} size={iconSizeBySize[size]} />
    </IconButton>
  </div>
))}`,en:`import { ArrowRight, Plus, Settings } from "lucide-react";
import { Button, IconButton, type ButtonSize } from "./ui/button";
import { Icon } from "./ui/icon";

const sizes: readonly (readonly [ButtonSize, string])[] = [
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];

const iconSizeBySize = {
  regular: 20,
  small: 16,
  compact: 16,
  tiny: 14,
} as const;

{sizes.map(([size, height]) => (
  <div key={size}>
    <Button tone="primary" size={size}>
      Start meeting
    </Button>
    <Button
      tone="ghost"
      size={size}
      leading={<Icon icon={Plus} size={size === "tiny" ? 14 : 16} />}
    >
      Add item
    </Button>
    <Button
      tone="secondary"
      size={size}
      trailing={
        <Icon icon={ArrowRight} size={size === "tiny" ? 14 : 16} />
      }
    >
      Continue
    </Button>
    <IconButton label="Settings" size={size}>
      <Icon icon={Settings} size={iconSizeBySize[size]} />
    </IconButton>
  </div>
))}`},children:O.map(([e,i])=>(0,T.jsxs)(m,{name:e,measure:`${i}px`,children:[(0,T.jsx)(o,{tone:`primary`,size:e,children:n.start}),(0,T.jsx)(o,{tone:`ghost`,size:e,leading:(0,T.jsx)(h,{icon:x,size:e===`tiny`?14:16}),children:n.addItem}),(0,T.jsx)(o,{tone:`secondary`,size:e,trailing:(0,T.jsx)(h,{icon:r,size:e===`tiny`?14:16}),children:n.next}),(0,T.jsx)(t,{label:n.settings,size:e,children:(0,T.jsx)(h,{icon:S,size:A[e]})})]},e))}),(0,T.jsxs)(v,{title:n.iconButtons,note:n.iconButtonsNote,code:{ja:`import { Check, Copy, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton, type IconButtonTone } from "./ui/button";
import { Icon } from "./ui/icon";

const iconTones: readonly IconButtonTone[] = [
  "quiet",
  "plain",
  "ghost",
  "secondary",
  "danger",
  "success",
];

const [pinned, setPinned] = useState(true);

{iconTones.map((tone) => (
  <IconButton key={tone} label="編集" tone={tone}>
    <Icon icon={tone === "danger" ? Trash2 : Pencil} size={20} />
  </IconButton>
))}

<IconButton
  label="ピン留め"
  tone="ghost"
  aria-pressed={pinned}
  onClick={() => setPinned((value) => !value)}
>
  <Icon icon={Check} size={20} />
</IconButton>
<IconButton
  label="ピン留め"
  tone="secondary"
  aria-pressed={pinned}
  onClick={() => setPinned((value) => !value)}
>
  <Icon icon={Check} size={20} />
</IconButton>
<IconButton label="コピー" disabled>
  <Icon icon={Copy} size={20} />
</IconButton>`,zh:`import { Check, Copy, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton, type IconButtonTone } from "./ui/button";
import { Icon } from "./ui/icon";

const iconTones: readonly IconButtonTone[] = [
  "quiet",
  "plain",
  "ghost",
  "secondary",
  "danger",
  "success",
];

const [pinned, setPinned] = useState(true);

{iconTones.map((tone) => (
  <IconButton key={tone} label="编辑" tone={tone}>
    <Icon icon={tone === "danger" ? Trash2 : Pencil} size={20} />
  </IconButton>
))}

<IconButton
  label="置顶"
  tone="ghost"
  aria-pressed={pinned}
  onClick={() => setPinned((value) => !value)}
>
  <Icon icon={Check} size={20} />
</IconButton>
<IconButton
  label="置顶"
  tone="secondary"
  aria-pressed={pinned}
  onClick={() => setPinned((value) => !value)}
>
  <Icon icon={Check} size={20} />
</IconButton>
<IconButton label="复制" disabled>
  <Icon icon={Copy} size={20} />
</IconButton>`,en:`import { Check, Copy, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton, type IconButtonTone } from "./ui/button";
import { Icon } from "./ui/icon";

const iconTones: readonly IconButtonTone[] = [
  "quiet",
  "plain",
  "ghost",
  "secondary",
  "danger",
  "success",
];

const [pinned, setPinned] = useState(true);

{iconTones.map((tone) => (
  <IconButton key={tone} label="Edit" tone={tone}>
    <Icon icon={tone === "danger" ? Trash2 : Pencil} size={20} />
  </IconButton>
))}

<IconButton
  label="Pin"
  tone="ghost"
  aria-pressed={pinned}
  onClick={() => setPinned((value) => !value)}
>
  <Icon icon={Check} size={20} />
</IconButton>
<IconButton
  label="Pin"
  tone="secondary"
  aria-pressed={pinned}
  onClick={() => setPinned((value) => !value)}
>
  <Icon icon={Check} size={20} />
</IconButton>
<IconButton label="Copy" disabled>
  <Icon icon={Copy} size={20} />
</IconButton>`},children:[(0,T.jsx)(m,{label:n.tones,children:k.map(e=>(0,T.jsx)(t,{label:n.edit,tone:e,children:(0,T.jsx)(h,{icon:e===`danger`?C:b,size:20})},e))}),(0,T.jsxs)(m,{label:n.pressed,children:[(0,T.jsx)(t,{label:n.pin,tone:`ghost`,"aria-pressed":l,onClick:()=>_(e=>!e),children:(0,T.jsx)(h,{icon:f,size:20})}),(0,T.jsx)(t,{label:n.pin,tone:`secondary`,"aria-pressed":l,onClick:()=>_(e=>!e),children:(0,T.jsx)(h,{icon:f,size:20})}),(0,T.jsx)(t,{label:n.copy,disabled:!0,children:(0,T.jsx)(h,{icon:e,size:20})})]})]}),(0,T.jsx)(v,{title:n.scene,note:n.sceneNote,code:{ja:`import { Download, MoreHorizontal, Sparkles, X } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

<div>
  <header>
    <strong>議事録を書き出す</strong>
    <IconButton label="閉じる" tone="plain" size="small">
      <Icon icon={X} size={16} />
    </IconButton>
  </header>
  <p>決定事項と宿題をまとめた議事録を、参加者に共有できる形式で保存します。</p>
  <footer>
    <IconButton label="その他" tone="ghost">
      <Icon icon={MoreHorizontal} size={20} />
    </IconButton>
    <Button
      tone="ai"
      leading={<Icon icon={Sparkles} size={16} />}
    >
      要約を整える
    </Button>
    <Button
      tone="primary"
      leading={<Icon icon={Download} size={16} />}
    >
      書き出す
    </Button>
  </footer>
</div>`,zh:`import { Download, MoreHorizontal, Sparkles, X } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

<div>
  <header>
    <strong>导出会议纪要</strong>
    <IconButton label="关闭" tone="plain" size="small">
      <Icon icon={X} size={16} />
    </IconButton>
  </header>
  <p>把决定与待办整理成会议纪要，存为可以分享给参会者的格式。</p>
  <footer>
    <IconButton label="更多" tone="ghost">
      <Icon icon={MoreHorizontal} size={20} />
    </IconButton>
    <Button
      tone="ai"
      leading={<Icon icon={Sparkles} size={16} />}
    >
      润色摘要
    </Button>
    <Button
      tone="primary"
      leading={<Icon icon={Download} size={16} />}
    >
      导出
    </Button>
  </footer>
</div>`,en:`import { Download, MoreHorizontal, Sparkles, X } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

<div>
  <header>
    <strong>Export the minutes</strong>
    <IconButton label="Close" tone="plain" size="small">
      <Icon icon={X} size={16} />
    </IconButton>
  </header>
  <p>Saves the decisions and follow-ups in a format you can share with everyone who attended.</p>
  <footer>
    <IconButton label="More" tone="ghost">
      <Icon icon={MoreHorizontal} size={20} />
    </IconButton>
    <Button
      tone="ai"
      leading={<Icon icon={Sparkles} size={16} />}
    >
      Refine summary
    </Button>
    <Button
      tone="primary"
      leading={<Icon icon={Download} size={16} />}
    >
      Export
    </Button>
  </footer>
</div>`},children:(0,T.jsxs)(`div`,{className:`pv-button-scene`,children:[(0,T.jsxs)(`header`,{className:`pv-button-scene__head`,children:[(0,T.jsx)(`strong`,{children:n.exportMinutes}),(0,T.jsx)(t,{label:n.close,tone:`plain`,size:`small`,children:(0,T.jsx)(h,{icon:u,size:16})})]}),(0,T.jsx)(`p`,{className:`pv-button-scene__text`,children:n.sceneText}),(0,T.jsxs)(`footer`,{className:`pv-button-scene__actions`,children:[(0,T.jsx)(t,{label:n.more,tone:`ghost`,children:(0,T.jsx)(h,{icon:y,size:20})}),(0,T.jsx)(o,{tone:`ai`,leading:(0,T.jsx)(h,{icon:s,size:16}),className:`pv-button-scene__grow`,children:n.polish}),(0,T.jsx)(o,{tone:`primary`,leading:(0,T.jsx)(h,{icon:a,size:16}),className:`pv-button-scene__grow`,children:n.exportIt})]})]})}),(0,T.jsx)(v,{title:n.compare,code:{ja:`import { Button } from "./ui/button";

<div>
  <Button tone="ghost">キャンセル</Button>
  <Button tone="primary">保存する</Button>
</div>

<div>
  <Button tone="primary">キャンセル</Button>
  <Button tone="primary">保存する</Button>
</div>`,zh:`import { Button } from "./ui/button";

<div>
  <Button tone="ghost">取消</Button>
  <Button tone="primary">保存</Button>
</div>

<div>
  <Button tone="primary">取消</Button>
  <Button tone="primary">保存</Button>
</div>`,en:`import { Button } from "./ui/button";

<div>
  <Button tone="ghost">Cancel</Button>
  <Button tone="primary">Save</Button>
</div>

<div>
  <Button tone="primary">Cancel</Button>
  <Button tone="primary">Save</Button>
</div>`},children:(0,T.jsxs)(g,{children:[(0,T.jsx)(d,{note:n.compareDo,children:(0,T.jsxs)(`div`,{className:`pv-button-choice`,children:[(0,T.jsx)(o,{tone:`ghost`,children:n.cancelIt}),(0,T.jsx)(o,{tone:`primary`,children:n.saveIt})]})}),(0,T.jsx)(c,{note:n.compareDont,children:(0,T.jsxs)(`div`,{className:`pv-button-choice`,children:[(0,T.jsx)(o,{tone:`primary`,children:n.cancelIt}),(0,T.jsx)(o,{tone:`primary`,children:n.saveIt})]})})]})})]})}export{j as default,E as meta};