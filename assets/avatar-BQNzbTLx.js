import{B as e,ci as t,mr as n,oi as r,pr as i,uc as a,z as o}from"./index-DxttYhgb.js";var s=a(),c={title:{ja:`アバター`,zh:`头像`,en:`Avatar`},group:`display`,order:4},l=r({ja:{sizes:`サイズ`,sizesNote:`角の丸みは高さに合わせて変わり、同じ高さのボタンとそろいます。`,names:`名前ごとの表示`,tonesImage:`色調と画像`,tonesNote:`画像を読み込めないときは、名前が残ります。`,failed:`読み込めない画像`,scene:`会議の参加者`,sceneNote:`並べるときは少し間を空け、重ねません。`,review:`月次レビュー`,six:`参加者 6名`,guests:`参加者`,others:`ほか3名`,sato:`佐藤 美咲`,takahashi:`高橋 健`,nakamura:`中村 葵`,watanabe:`渡辺 翔`},zh:{sizes:`尺寸`,sizesNote:`圆角随高度变化，与同高的按钮一致。`,names:`不同的姓名`,tonesImage:`色调与图片`,tonesNote:`图片加载失败时，会显示姓名。`,failed:`加载失败`,scene:`会议参会人`,sceneNote:`并排时留一点间隙，互不重叠。`,review:`月度回顾`,six:`6 人参加`,guests:`参会人`,others:`另外 3 人`,sato:`林 晓雯`,takahashi:`陈 宇`,nakamura:`王 思远`,watanabe:`吴 磊`},en:{sizes:`Sizes`,sizesNote:`The corner follows the height, as on a button of the same size.`,names:`Names`,tonesImage:`Tone and image`,tonesNote:`If the image does not load, the initials remain.`,failed:`Image that fails`,scene:`Guests of a meeting`,sceneNote:`Side by side they keep a small gap and never overlap.`,review:`Monthly review`,six:`6 guests`,guests:`Guests`,others:`3 more`,sato:`Maya Reed`,takahashi:`Owen Clarke`,nakamura:`Ines Duarte`,watanabe:`Sam Weber`}}),u=[[`large`,`48`],[`regular`,`36`],[`small`,`32`],[`compact`,`28`],[`tiny`,`24`]],d=[`佐々木 健`,`林 晓雯`,`김 민수`,`Emma Clark`,`アレクサンドラ`],f=[`neutral`,`accent`,`success`,`warning`,`danger`,`ai`],p=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22tan%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22sienna%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2219%22%20r%3D%228%22%20fill%3D%22linen%22%2F%3E%3Cpath%20d%3D%22M8%2048a16%2016%200%200%201%2032%200%22%20fill%3D%22linen%22%2F%3E%3C%2Fsvg%3E`;function m(){let r=t(l);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(n,{title:r.sizes,note:r.sizesNote,code:{ja:`import { Avatar, type AvatarSize } from "./ui/avatar";

const sizes: readonly (readonly [AvatarSize, string])[] = [
  ["large", "48"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];

const names = [
  "佐々木 健",
  "林 晓雯",
  "김 민수",
  "Emma Clark",
  "アレクサンドラ",
] as const;

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

{sizes.map(([size, height]) => (
  <div key={size}>
    <Avatar size={size} name="佐藤 美咲" />
    <Avatar size={size} name="Emma Clark" tone="accent" />
    <Avatar size={size} name="高橋 健" src={portrait} />
  </div>
))}

  {names.map((name) => (
    <Avatar key={name} name={name} />
  ))}`,zh:`import { Avatar, type AvatarSize } from "./ui/avatar";

const sizes: readonly (readonly [AvatarSize, string])[] = [
  ["large", "48"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];

const names = [
  "佐々木 健",
  "林 晓雯",
  "김 민수",
  "Emma Clark",
  "アレクサンドラ",
] as const;

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

{sizes.map(([size, height]) => (
  <div key={size}>
    <Avatar size={size} name="林 晓雯" />
    <Avatar size={size} name="Emma Clark" tone="accent" />
    <Avatar size={size} name="陈 宇" src={portrait} />
  </div>
))}

  {names.map((name) => (
    <Avatar key={name} name={name} />
  ))}`,en:`import { Avatar, type AvatarSize } from "./ui/avatar";

const sizes: readonly (readonly [AvatarSize, string])[] = [
  ["large", "48"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];

const names = [
  "佐々木 健",
  "林 晓雯",
  "김 민수",
  "Emma Clark",
  "アレクサンドラ",
] as const;

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

{sizes.map(([size, height]) => (
  <div key={size}>
    <Avatar size={size} name="Maya Reed" />
    <Avatar size={size} name="Emma Clark" tone="accent" />
    <Avatar size={size} name="Owen Clarke" src={portrait} />
  </div>
))}

  {names.map((name) => (
    <Avatar key={name} name={name} />
  ))}`},children:[u.map(([e,t])=>(0,s.jsxs)(i,{name:e,measure:`${t}px`,children:[(0,s.jsx)(o,{size:e,name:r.sato}),(0,s.jsx)(o,{size:e,name:`Emma Clark`,tone:`accent`}),(0,s.jsx)(o,{size:e,name:r.takahashi,src:p})]},e)),(0,s.jsx)(i,{label:r.names,children:d.map(e=>(0,s.jsx)(o,{name:e},e))})]}),(0,s.jsxs)(n,{title:r.tonesImage,note:r.tonesNote,code:{ja:`import { Avatar, type AvatarTone } from "./ui/avatar";

const tones: readonly AvatarTone[] = [
  "neutral",
  "accent",
  "success",
  "warning",
  "danger",
  "ai",
];

{tones.map((tone) => (
  <Avatar key={tone} tone={tone} name="中村 葵" />
))}

<Avatar name="渡辺 翔" src="data:image/png;base64,AAAA" />`,zh:`import { Avatar, type AvatarTone } from "./ui/avatar";

const tones: readonly AvatarTone[] = [
  "neutral",
  "accent",
  "success",
  "warning",
  "danger",
  "ai",
];

{tones.map((tone) => (
  <Avatar key={tone} tone={tone} name="王 思远" />
))}

<Avatar name="吴 磊" src="data:image/png;base64,AAAA" />`,en:`import { Avatar, type AvatarTone } from "./ui/avatar";

const tones: readonly AvatarTone[] = [
  "neutral",
  "accent",
  "success",
  "warning",
  "danger",
  "ai",
];

{tones.map((tone) => (
  <Avatar key={tone} tone={tone} name="Ines Duarte" />
))}

<Avatar name="Sam Weber" src="data:image/png;base64,AAAA" />`},children:[(0,s.jsx)(i,{name:`tone`,children:f.map(e=>(0,s.jsx)(o,{tone:e,name:r.nakamura},e))}),(0,s.jsx)(i,{label:r.failed,children:(0,s.jsx)(o,{name:r.watanabe,src:`data:image/png;base64,AAAA`})})]}),(0,s.jsx)(n,{title:r.scene,note:r.sceneNote,code:{ja:`import { Avatar, AvatarGroup } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

<div>
  <span className="ui-ink-box">
    <strong>月次レビュー</strong>
    <span>参加者 6名</span>
  </span>
  <AvatarGroup aria-label="参加者">
    <Avatar size="compact" name="佐藤 美咲" tone="accent" />
    <Avatar size="compact" name="高橋 健" src={portrait} />
    <Avatar size="compact" name="中村 葵" tone="success" />
    <Avatar size="compact" aria-label="ほか3名" role="img">
      +3
    </Avatar>
  </AvatarGroup>
</div>`,zh:`import { Avatar, AvatarGroup } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

<div>
  <span className="ui-ink-box">
    <strong>月度回顾</strong>
    <span>6 人参加</span>
  </span>
  <AvatarGroup aria-label="参会人">
    <Avatar size="compact" name="林 晓雯" tone="accent" />
    <Avatar size="compact" name="陈 宇" src={portrait} />
    <Avatar size="compact" name="王 思远" tone="success" />
    <Avatar size="compact" aria-label="另外 3 人" role="img">
      +3
    </Avatar>
  </AvatarGroup>
</div>`,en:`import { Avatar, AvatarGroup } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

<div>
  <span className="ui-ink-box">
    <strong>Monthly review</strong>
    <span>6 guests</span>
  </span>
  <AvatarGroup aria-label="Guests">
    <Avatar size="compact" name="Maya Reed" tone="accent" />
    <Avatar size="compact" name="Owen Clarke" src={portrait} />
    <Avatar size="compact" name="Ines Duarte" tone="success" />
    <Avatar size="compact" aria-label="3 more" role="img">
      +3
    </Avatar>
  </AvatarGroup>
</div>`},children:(0,s.jsxs)(`div`,{className:`pv-avatar-scene`,children:[(0,s.jsxs)(`span`,{className:`ui-ink-box`,children:[(0,s.jsx)(`strong`,{children:r.review}),(0,s.jsx)(`span`,{className:`pv-avatar-note`,children:r.six})]}),(0,s.jsxs)(e,{"aria-label":r.guests,children:[(0,s.jsx)(o,{size:`compact`,name:r.sato,tone:`accent`}),(0,s.jsx)(o,{size:`compact`,name:r.takahashi,src:p}),(0,s.jsx)(o,{size:`compact`,name:r.nakamura,tone:`success`}),(0,s.jsx)(o,{size:`compact`,"aria-label":r.others,role:`img`,children:`+3`})]})]})})]})}export{m as default,c as meta};