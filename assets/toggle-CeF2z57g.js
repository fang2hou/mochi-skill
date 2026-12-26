import{t as e}from"./bell-DZyl2JVT.js";import{t}from"./letter-b-DEPB0ol3.js";import{t as n}from"./eye-jtivMxXu.js";import{t as r}from"./pin-pIXT5jbY.js";import{t as i}from"./star-COSiTpaG.js";import{Kc as a,bs as o,dc as s,dr as c,fr as l,li as u,qc as d,si as f,ur as p}from"./index-7LfY1whc.js";import{t as m}from"./toggle-Dh0o322k.js";var h=d(a(),1),g=s(),_={title:{ja:`トグルボタン`,zh:`切换按钮`,en:`Toggle`},group:`inputs`,order:16},v=f({ja:{basic:`基本`,pressed:`オンの状態`,pressedTones:`オンの色調`,iconOnly:`アイコンだけ`,pressedIcons:`オンのアイコン`,counted:`件数付き`,iconSizes:`アイコンのサイズ`,iconNote:`名前は label に書きます。`,tones:`色調`,tonesNote:`オンにすると文字は太くなりますが、幅は変わりません。`,unread:`未読のみ`,pin:`ピン留め`,disabled:`無効`,sizes:`サイズ`,star:`お気に入り`,mine:`自分の担当`,bold:`太字`,scene:`更新を受け取る`,follow:`更新を受け取る`},zh:{basic:`基本用法`,pressed:`按下状态`,pressedTones:`按下时的色调`,iconOnly:`只有图标`,pressedIcons:`按下的图标`,counted:`带数量`,iconSizes:`图标按钮尺寸`,iconNote:`名称写在 label 里。`,tones:`色调`,tonesNote:`按下后文字变粗，宽度不变。`,unread:`仅看未读`,pin:`置顶`,disabled:`禁用`,sizes:`尺寸`,star:`收藏`,mine:`我负责的`,bold:`粗体`,scene:`关注更新`,follow:`关注更新`},en:{basic:`Basic`,pressed:`Pressed`,pressedTones:`Tones, pressed`,iconOnly:`Icon alone`,pressedIcons:`Icons, pressed`,counted:`With a count`,iconSizes:`Icon sizes`,iconNote:`The name goes into label.`,tones:`Tones`,tonesNote:`Pressed, the label turns bold and the width stays.`,unread:`Unread only`,pin:`Pin`,disabled:`Disabled`,sizes:`Sizes`,star:`Favourite`,mine:`Mine`,bold:`Bold`,scene:`Following updates`,follow:`Follow updates`}});function y(){let e=u(v);return(0,g.jsx)(m,{children:e.unread})}function b(){let e=u(v);return(0,g.jsx)(m,{defaultPressed:!0,children:e.unread})}function x(){let e=u(v);return(0,g.jsxs)(l,{by:`tone`,children:[(0,g.jsx)(m,{tone:`outline`,children:e.unread}),(0,g.jsx)(m,{tone:`quiet`,children:e.unread}),(0,g.jsx)(m,{tone:`plain`,children:e.unread})]})}function S(){let e=u(v);return(0,g.jsxs)(l,{by:`tone`,children:[(0,g.jsx)(m,{tone:`outline`,defaultPressed:!0,children:e.unread}),(0,g.jsx)(m,{tone:`quiet`,defaultPressed:!0,children:e.unread}),(0,g.jsx)(m,{tone:`plain`,defaultPressed:!0,children:e.unread})]})}function C(){let e=u(v);return(0,g.jsxs)(l,{by:`tone`,children:[(0,g.jsx)(m,{tone:`outline`,label:e.pin,children:(0,g.jsx)(o,{icon:r})}),(0,g.jsx)(m,{tone:`quiet`,label:e.pin,children:(0,g.jsx)(o,{icon:r})}),(0,g.jsx)(m,{tone:`plain`,label:e.pin,children:(0,g.jsx)(o,{icon:r})})]})}function w(){let e=u(v);return(0,g.jsxs)(l,{by:`tone`,children:[(0,g.jsx)(m,{tone:`outline`,label:e.pin,defaultPressed:!0,children:(0,g.jsx)(o,{icon:r})}),(0,g.jsx)(m,{tone:`quiet`,label:e.pin,defaultPressed:!0,children:(0,g.jsx)(o,{icon:r})}),(0,g.jsx)(m,{tone:`plain`,label:e.pin,defaultPressed:!0,children:(0,g.jsx)(o,{icon:r})})]})}function T(){let e=u(v);return(0,g.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`},children:[(0,g.jsx)(m,{disabled:!0,children:e.unread}),(0,g.jsx)(m,{disabled:!0,defaultPressed:!0,children:e.unread})]})}function E(){let e=u(v);return(0,g.jsxs)(l,{by:`size`,children:[(0,g.jsx)(m,{size:`regular`,leading:(0,g.jsx)(o,{icon:i}),children:e.star}),(0,g.jsx)(m,{size:`small`,leading:(0,g.jsx)(o,{icon:i}),children:e.star}),(0,g.jsx)(m,{size:`compact`,leading:(0,g.jsx)(o,{icon:i}),children:e.star}),(0,g.jsx)(m,{size:`tiny`,leading:(0,g.jsx)(o,{icon:i,size:14}),children:e.star})]})}function D(){let e=u(v);return(0,g.jsxs)(l,{by:`size`,children:[(0,g.jsx)(m,{size:`regular`,count:12,defaultPressed:!0,children:e.mine}),(0,g.jsx)(m,{size:`small`,count:12,defaultPressed:!0,children:e.mine}),(0,g.jsx)(m,{size:`compact`,count:12,defaultPressed:!0,children:e.mine}),(0,g.jsx)(m,{size:`tiny`,count:12,defaultPressed:!0,children:e.mine})]})}function O(){let e=u(v);return(0,g.jsxs)(l,{by:`size`,children:[(0,g.jsx)(m,{size:`regular`,label:e.bold,tone:`plain`,children:(0,g.jsx)(o,{icon:t})}),(0,g.jsx)(m,{size:`small`,label:e.bold,tone:`plain`,children:(0,g.jsx)(o,{icon:t})}),(0,g.jsx)(m,{size:`compact`,label:e.bold,tone:`plain`,children:(0,g.jsx)(o,{icon:t})}),(0,g.jsx)(m,{size:`tiny`,label:e.bold,tone:`plain`,children:(0,g.jsx)(o,{icon:t,size:14})})]})}function k(){let t=u(v),[r,i]=(0,h.useState)(!1);return(0,g.jsx)(m,{pressed:r,onPressedChange:i,leading:(0,g.jsx)(o,{icon:r?e:n}),children:t.follow})}function A(){let e=u(v);return(0,g.jsxs)(c,{children:[(0,g.jsx)(p,{id:`basic`,code:{ja:`import { Toggle } from "./ui/toggle";

export function Basic() {
  return <Toggle>未読のみ</Toggle>;
}`,zh:`import { Toggle } from "./ui/toggle";

export function Basic() {
  return <Toggle>仅看未读</Toggle>;
}`,en:`import { Toggle } from "./ui/toggle";

export function Basic() {
  return <Toggle>Unread only</Toggle>;
}`},needs:[],title:e.basic,note:e.tonesNote,of:y}),(0,g.jsx)(p,{id:`pressed`,code:{ja:`import { Toggle } from "./ui/toggle";

export function Pressed() {
  return <Toggle defaultPressed>未読のみ</Toggle>;
}`,zh:`import { Toggle } from "./ui/toggle";

export function Pressed() {
  return <Toggle defaultPressed>仅看未读</Toggle>;
}`,en:`import { Toggle } from "./ui/toggle";

export function Pressed() {
  return <Toggle defaultPressed>Unread only</Toggle>;
}`},needs:[],title:e.pressed,of:b}),(0,g.jsx)(p,{id:`tones`,code:{ja:`import { Toggle } from "./ui/toggle";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline">未読のみ</Toggle>
      <Toggle tone="quiet">未読のみ</Toggle>
      <Toggle tone="plain">未読のみ</Toggle>
    </div>
  );
}`,zh:`import { Toggle } from "./ui/toggle";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline">仅看未读</Toggle>
      <Toggle tone="quiet">仅看未读</Toggle>
      <Toggle tone="plain">仅看未读</Toggle>
    </div>
  );
}`,en:`import { Toggle } from "./ui/toggle";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline">Unread only</Toggle>
      <Toggle tone="quiet">Unread only</Toggle>
      <Toggle tone="plain">Unread only</Toggle>
    </div>
  );
}`},needs:[],title:e.tones,of:x}),(0,g.jsx)(p,{id:`pressed-tones`,code:{ja:`import { Toggle } from "./ui/toggle";

export function PressedTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" defaultPressed>
        未読のみ
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        未読のみ
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        未読のみ
      </Toggle>
    </div>
  );
}`,zh:`import { Toggle } from "./ui/toggle";

export function PressedTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" defaultPressed>
        仅看未读
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        仅看未读
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        仅看未读
      </Toggle>
    </div>
  );
}`,en:`import { Toggle } from "./ui/toggle";

export function PressedTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" defaultPressed>
        Unread only
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        Unread only
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        Unread only
      </Toggle>
    </div>
  );
}`},needs:[],title:e.pressedTones,of:S}),(0,g.jsx)(p,{id:`icon-only`,code:{ja:`import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconOnly() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" label="ピン留め">
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="ピン留め">
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="ピン留め">
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,zh:`import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconOnly() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" label="置顶">
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="置顶">
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="置顶">
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,en:`import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconOnly() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" label="Pin">
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="Pin">
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="Pin">
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`},needs:[`icon`],title:e.iconOnly,note:e.iconNote,of:C}),(0,g.jsx)(p,{id:`pressed-icons`,code:{ja:`import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function PressedIcons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" label="ピン留め" defaultPressed>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="ピン留め" defaultPressed>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="ピン留め" defaultPressed>
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,zh:`import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function PressedIcons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" label="置顶" defaultPressed>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="置顶" defaultPressed>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="置顶" defaultPressed>
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,en:`import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function PressedIcons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" label="Pin" defaultPressed>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="Pin" defaultPressed>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="Pin" defaultPressed>
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`},needs:[`icon`],title:e.pressedIcons,of:w}),(0,g.jsx)(p,{id:`disabled`,code:{ja:`import { Toggle } from "./ui/toggle";

export function Disabled() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>未読のみ</Toggle>
      <Toggle disabled defaultPressed>
        未読のみ
      </Toggle>
    </div>
  );
}`,zh:`import { Toggle } from "./ui/toggle";

export function Disabled() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>仅看未读</Toggle>
      <Toggle disabled defaultPressed>
        仅看未读
      </Toggle>
    </div>
  );
}`,en:`import { Toggle } from "./ui/toggle";

export function Disabled() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>Unread only</Toggle>
      <Toggle disabled defaultPressed>
        Unread only
      </Toggle>
    </div>
  );
}`},needs:[],title:e.disabled,of:T}),(0,g.jsx)(p,{id:`sizes`,code:{ja:`import { Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" leading={<Icon icon={Star} />}>
        お気に入り
      </Toggle>
      <Toggle size="small" leading={<Icon icon={Star} />}>
        お気に入り
      </Toggle>
      <Toggle size="compact" leading={<Icon icon={Star} />}>
        お気に入り
      </Toggle>
      <Toggle size="tiny" leading={<Icon icon={Star} size={14} />}>
        お気に入り
      </Toggle>
    </div>
  );
}`,zh:`import { Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" leading={<Icon icon={Star} />}>
        收藏
      </Toggle>
      <Toggle size="small" leading={<Icon icon={Star} />}>
        收藏
      </Toggle>
      <Toggle size="compact" leading={<Icon icon={Star} />}>
        收藏
      </Toggle>
      <Toggle size="tiny" leading={<Icon icon={Star} size={14} />}>
        收藏
      </Toggle>
    </div>
  );
}`,en:`import { Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" leading={<Icon icon={Star} />}>
        Favourite
      </Toggle>
      <Toggle size="small" leading={<Icon icon={Star} />}>
        Favourite
      </Toggle>
      <Toggle size="compact" leading={<Icon icon={Star} />}>
        Favourite
      </Toggle>
      <Toggle size="tiny" leading={<Icon icon={Star} size={14} />}>
        Favourite
      </Toggle>
    </div>
  );
}`},needs:[`icon`],title:e.sizes,of:E}),(0,g.jsx)(p,{id:`with-count`,code:{ja:`import { Toggle } from "./ui/toggle";

export function WithCount() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" count={12} defaultPressed>
        自分の担当
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        自分の担当
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        自分の担当
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        自分の担当
      </Toggle>
    </div>
  );
}`,zh:`import { Toggle } from "./ui/toggle";

export function WithCount() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" count={12} defaultPressed>
        我负责的
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        我负责的
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        我负责的
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        我负责的
      </Toggle>
    </div>
  );
}`,en:`import { Toggle } from "./ui/toggle";

export function WithCount() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" count={12} defaultPressed>
        Mine
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        Mine
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        Mine
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        Mine
      </Toggle>
    </div>
  );
}`},needs:[],title:e.counted,of:D}),(0,g.jsx)(p,{id:`icon-sizes`,code:{ja:`import { Bold } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" label="太字" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label="太字" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label="太字" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label="太字" tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </div>
  );
}`,zh:`import { Bold } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" label="粗体" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label="粗体" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label="粗体" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label="粗体" tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </div>
  );
}`,en:`import { Bold } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" label="Bold" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label="Bold" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label="Bold" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label="Bold" tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </div>
  );
}`},needs:[`icon`],title:e.iconSizes,of:O}),(0,g.jsx)(p,{id:`following`,code:{ja:`import { Bell, Eye } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Following() {
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={followed ? Bell : Eye} />}
    >
      更新を受け取る
    </Toggle>
  );
}`,zh:`import { Bell, Eye } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Following() {
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={followed ? Bell : Eye} />}
    >
      关注更新
    </Toggle>
  );
}`,en:`import { Bell, Eye } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Following() {
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={followed ? Bell : Eye} />}
    >
      Follow updates
    </Toggle>
  );
}`},needs:[`icon`],title:e.scene,of:k})]})}export{A as default,_ as meta};