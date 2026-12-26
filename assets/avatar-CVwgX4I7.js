import{B as e,ci as t,dr as n,fr as r,pc as i,pr as a,ui as o,z as s}from"./index-DdVsLJx9.js";var c=i(),l={title:{ja:`アバター`,zh:`头像`,en:`Avatar`},group:`display`,order:4},u=t({ja:{basic:`基本`,image:`画像`,tones:`色調`,sizes:`サイズ`,sizesNote:`高さは 48、36、32、28、24 px。角の丸みは高さに合わせて変わり、同じ高さのボタンとそろいます。`,names:`名前ごとの表示`,tonesNote:`画像を読み込めないときは、名前が残ります。`,failed:`読み込めない画像`,scene:`会議の参加者`,sceneNote:`並べるときは少し間を空け、重ねません。`,review:`月次レビュー`,six:`参加者 6名`,guests:`参加者`,others:`ほか3名`,sato:`佐藤 美咲`,takahashi:`高橋 健`,nakamura:`中村 葵`,watanabe:`渡辺 翔`},zh:{basic:`基本用法`,image:`图片`,tones:`色调`,sizes:`尺寸`,sizesNote:`高度依次为 48、36、32、28、24 px，圆角与同高的按钮一致。`,names:`不同的姓名`,tonesNote:`图片加载失败时，会显示姓名。`,failed:`加载失败`,scene:`会议参会人`,sceneNote:`并排时留一点间隙，互不重叠。`,review:`月度回顾`,six:`6 人参加`,guests:`参会人`,others:`另外 3 人`,sato:`林 晓雯`,takahashi:`陈 宇`,nakamura:`王 思远`,watanabe:`吴 磊`},en:{basic:`Basic`,image:`Image`,tones:`Tones`,sizes:`Sizes`,sizesNote:`48, 36, 32, 28 and 24 px high. The corner follows the height, as on a button of the same size.`,names:`Names`,tonesNote:`If the image does not load, the initials remain.`,failed:`Image that fails`,scene:`Guests of a meeting`,sceneNote:`Side by side they keep a small gap and never overlap.`,review:`Monthly review`,six:`6 guests`,guests:`Guests`,others:`3 more`,sato:`Maya Reed`,takahashi:`Owen Clarke`,nakamura:`Ines Duarte`,watanabe:`Sam Weber`}}),d=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22tan%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22sienna%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2219%22%20r%3D%228%22%20fill%3D%22linen%22%2F%3E%3Cpath%20d%3D%22M8%2048a16%2016%200%200%201%2032%200%22%20fill%3D%22linen%22%2F%3E%3C%2Fsvg%3E`;function f(){let e=o(u);return(0,c.jsx)(s,{name:e.sato})}function p(){let e=o(u);return(0,c.jsx)(s,{name:e.takahashi,src:d})}function m(){let e=o(u);return(0,c.jsx)(s,{name:e.watanabe,src:`data:image/png;base64,AAAA`})}function h(){return(0,c.jsxs)(`div`,{style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,c.jsx)(s,{name:`佐々木 健`}),(0,c.jsx)(s,{name:`林 晓雯`}),(0,c.jsx)(s,{name:`김 민수`}),(0,c.jsx)(s,{name:`Emma Clark`}),(0,c.jsx)(s,{name:`アレクサンドラ`})]})}function g(){let e=o(u);return(0,c.jsxs)(a,{by:`tone`,children:[(0,c.jsx)(s,{tone:`neutral`,name:e.nakamura}),(0,c.jsx)(s,{tone:`accent`,name:e.nakamura}),(0,c.jsx)(s,{tone:`success`,name:e.nakamura}),(0,c.jsx)(s,{tone:`warning`,name:e.nakamura}),(0,c.jsx)(s,{tone:`danger`,name:e.nakamura}),(0,c.jsx)(s,{tone:`ai`,name:e.nakamura})]})}function _(){let e=o(u);return(0,c.jsxs)(a,{by:`size`,children:[(0,c.jsx)(s,{size:`large`,name:e.sato}),(0,c.jsx)(s,{size:`regular`,name:e.sato}),(0,c.jsx)(s,{size:`small`,name:e.sato}),(0,c.jsx)(s,{size:`compact`,name:e.sato}),(0,c.jsx)(s,{size:`tiny`,name:e.sato})]})}function v(){let t=o(u);return(0,c.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,width:360},children:[(0,c.jsxs)(`span`,{className:`ui-ink-box`,children:[(0,c.jsx)(`strong`,{children:t.review}),(0,c.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-xs)`,lineHeight:`18px`},children:t.six})]}),(0,c.jsxs)(e,{"aria-label":t.guests,children:[(0,c.jsx)(s,{size:`compact`,name:t.sato,tone:`accent`}),(0,c.jsx)(s,{size:`compact`,name:t.takahashi,src:d}),(0,c.jsx)(s,{size:`compact`,name:t.nakamura,tone:`success`}),(0,c.jsx)(s,{size:`compact`,"aria-label":t.others,role:`img`,children:`+3`})]})]})}function y(){let e=o(u);return(0,c.jsxs)(r,{children:[(0,c.jsx)(n,{id:`basic`,code:{ja:`import { Avatar } from "./ui/avatar";

export function Basic() {
  return <Avatar name="佐藤 美咲" />;
}`,zh:`import { Avatar } from "./ui/avatar";

export function Basic() {
  return <Avatar name="林 晓雯" />;
}`,en:`import { Avatar } from "./ui/avatar";

export function Basic() {
  return <Avatar name="Maya Reed" />;
}`},needs:{parts:[],packages:[]},title:e.basic,of:f}),(0,c.jsx)(n,{id:`with-image`,code:{ja:`import { Avatar } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function WithImage() {
  return <Avatar name="高橋 健" src={portrait} />;
}`,zh:`import { Avatar } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function WithImage() {
  return <Avatar name="陈 宇" src={portrait} />;
}`,en:`import { Avatar } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function WithImage() {
  return <Avatar name="Owen Clarke" src={portrait} />;
}`},needs:{parts:[],packages:[]},title:e.image,of:p}),(0,c.jsx)(n,{id:`image-fails`,code:{ja:`import { Avatar } from "./ui/avatar";

export function ImageFails() {
  return <Avatar name="渡辺 翔" src="data:image/png;base64,AAAA" />;
}`,zh:`import { Avatar } from "./ui/avatar";

export function ImageFails() {
  return <Avatar name="吴 磊" src="data:image/png;base64,AAAA" />;
}`,en:`import { Avatar } from "./ui/avatar";

export function ImageFails() {
  return <Avatar name="Sam Weber" src="data:image/png;base64,AAAA" />;
}`},needs:{parts:[],packages:[]},title:e.failed,note:e.tonesNote,of:m}),(0,c.jsx)(n,{id:`names`,code:{ja:`import { Avatar } from "./ui/avatar";

export function Names() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Avatar name="佐々木 健" />
      <Avatar name="林 晓雯" />
      <Avatar name="김 민수" />
      <Avatar name="Emma Clark" />
      <Avatar name="アレクサンドラ" />
    </div>
  );
}`,zh:`import { Avatar } from "./ui/avatar";

export function Names() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Avatar name="佐々木 健" />
      <Avatar name="林 晓雯" />
      <Avatar name="김 민수" />
      <Avatar name="Emma Clark" />
      <Avatar name="アレクサンドラ" />
    </div>
  );
}`,en:`import { Avatar } from "./ui/avatar";

export function Names() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Avatar name="佐々木 健" />
      <Avatar name="林 晓雯" />
      <Avatar name="김 민수" />
      <Avatar name="Emma Clark" />
      <Avatar name="アレクサンドラ" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.names,of:h}),(0,c.jsx)(n,{id:`tones`,code:{ja:`import { Avatar } from "./ui/avatar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar tone="neutral" name="中村 葵" />
      <Avatar tone="accent" name="中村 葵" />
      <Avatar tone="success" name="中村 葵" />
      <Avatar tone="warning" name="中村 葵" />
      <Avatar tone="danger" name="中村 葵" />
      <Avatar tone="ai" name="中村 葵" />
    </div>
  );
}`,zh:`import { Avatar } from "./ui/avatar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar tone="neutral" name="王 思远" />
      <Avatar tone="accent" name="王 思远" />
      <Avatar tone="success" name="王 思远" />
      <Avatar tone="warning" name="王 思远" />
      <Avatar tone="danger" name="王 思远" />
      <Avatar tone="ai" name="王 思远" />
    </div>
  );
}`,en:`import { Avatar } from "./ui/avatar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar tone="neutral" name="Ines Duarte" />
      <Avatar tone="accent" name="Ines Duarte" />
      <Avatar tone="success" name="Ines Duarte" />
      <Avatar tone="warning" name="Ines Duarte" />
      <Avatar tone="danger" name="Ines Duarte" />
      <Avatar tone="ai" name="Ines Duarte" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.tones,of:g}),(0,c.jsx)(n,{id:`sizes`,code:{ja:`import { Avatar } from "./ui/avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar size="large" name="佐藤 美咲" />
      <Avatar size="regular" name="佐藤 美咲" />
      <Avatar size="small" name="佐藤 美咲" />
      <Avatar size="compact" name="佐藤 美咲" />
      <Avatar size="tiny" name="佐藤 美咲" />
    </div>
  );
}`,zh:`import { Avatar } from "./ui/avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar size="large" name="林 晓雯" />
      <Avatar size="regular" name="林 晓雯" />
      <Avatar size="small" name="林 晓雯" />
      <Avatar size="compact" name="林 晓雯" />
      <Avatar size="tiny" name="林 晓雯" />
    </div>
  );
}`,en:`import { Avatar } from "./ui/avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar size="large" name="Maya Reed" />
      <Avatar size="regular" name="Maya Reed" />
      <Avatar size="small" name="Maya Reed" />
      <Avatar size="compact" name="Maya Reed" />
      <Avatar size="tiny" name="Maya Reed" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,note:e.sizesNote,of:_}),(0,c.jsx)(n,{id:`meeting-guests`,code:{ja:`import { Avatar, AvatarGroup } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function MeetingGuests() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 360,
      }}
    >
      <span className="ui-ink-box">
        <strong>月次レビュー</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-xs)",
            lineHeight: "18px",
          }}
        >
          参加者 6名
        </span>
      </span>
      <AvatarGroup aria-label="参加者">
        <Avatar size="compact" name="佐藤 美咲" tone="accent" />
        <Avatar size="compact" name="高橋 健" src={portrait} />
        <Avatar size="compact" name="中村 葵" tone="success" />
        <Avatar size="compact" aria-label="ほか3名" role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}`,zh:`import { Avatar, AvatarGroup } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function MeetingGuests() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 360,
      }}
    >
      <span className="ui-ink-box">
        <strong>月度回顾</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-xs)",
            lineHeight: "18px",
          }}
        >
          6 人参加
        </span>
      </span>
      <AvatarGroup aria-label="参会人">
        <Avatar size="compact" name="林 晓雯" tone="accent" />
        <Avatar size="compact" name="陈 宇" src={portrait} />
        <Avatar size="compact" name="王 思远" tone="success" />
        <Avatar size="compact" aria-label="另外 3 人" role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}`,en:`import { Avatar, AvatarGroup } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function MeetingGuests() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 360,
      }}
    >
      <span className="ui-ink-box">
        <strong>Monthly review</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-xs)",
            lineHeight: "18px",
          }}
        >
          6 guests
        </span>
      </span>
      <AvatarGroup aria-label="Guests">
        <Avatar size="compact" name="Maya Reed" tone="accent" />
        <Avatar size="compact" name="Owen Clarke" src={portrait} />
        <Avatar size="compact" name="Ines Duarte" tone="success" />
        <Avatar size="compact" aria-label="3 more" role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:v})]})}export{y as default,l as meta};