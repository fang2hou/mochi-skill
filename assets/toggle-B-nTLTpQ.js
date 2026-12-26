import{t as e}from"./bell-CVm1vmrY.js";import{t}from"./letter-b-DrTFISEc.js";import{t as n}from"./eye-BpXF_4h3.js";import{t as r}from"./pin-n0uWH7hV.js";import{t as i}from"./star-N8_HoJby.js";import{Gc as a,Kc as o,ci as s,mr as c,oi as l,pr as u,uc as d,ys as f}from"./index-DISv5XuY.js";import{t as p}from"./toggle-DwNDihxh.js";var m=o(a(),1),h=d(),g={title:{ja:`トグルボタン`,zh:`切换按钮`,en:`Toggle`},group:`inputs`,order:16},_=l({ja:{tones:`色調`,tonesNote:`オンにすると文字は太くなりますが、幅は変わりません。`,unread:`未読のみ`,pin:`ピン留め`,disabled:`無効`,sizes:`サイズ`,star:`お気に入り`,mine:`自分の担当`,bold:`太字`,scene:`更新を受け取る`,follow:`更新を受け取る`},zh:{tones:`色调`,tonesNote:`按下后文字变粗，宽度不变。`,unread:`仅看未读`,pin:`置顶`,disabled:`禁用`,sizes:`尺寸`,star:`收藏`,mine:`我负责的`,bold:`粗体`,scene:`关注更新`,follow:`关注更新`},en:{tones:`Tones`,tonesNote:`Pressed, the label turns bold and the width stays.`,unread:`Unread only`,pin:`Pin`,disabled:`Disabled`,sizes:`Sizes`,star:`Favourite`,mine:`Mine`,bold:`Bold`,scene:`Following updates`,follow:`Follow updates`}}),v=[`outline`,`quiet`,`plain`],y=[`regular`,`small`,`compact`,`tiny`];function b(){let a=s(_),[o,l]=(0,m.useState)(!1);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(c,{title:a.tones,note:a.tonesNote,code:{ja:`import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, type ToggleTone } from "./ui/toggle";

const tones: readonly ToggleTone[] = ["outline", "quiet", "plain"];

{tones.map((tone) => (
  <div key={tone}>
    <Toggle tone={tone}>未読のみ</Toggle>
    <Toggle tone={tone} defaultPressed>
      未読のみ
    </Toggle>
    <Toggle tone={tone} label="ピン留め">
      <Icon icon={Pin} />
    </Toggle>
    <Toggle tone={tone} label="ピン留め" defaultPressed>
      <Icon icon={Pin} />
    </Toggle>
  </div>
))}

  <Toggle disabled>未読のみ</Toggle>
  <Toggle disabled defaultPressed>
    未読のみ
  </Toggle>`,zh:`import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, type ToggleTone } from "./ui/toggle";

const tones: readonly ToggleTone[] = ["outline", "quiet", "plain"];

{tones.map((tone) => (
  <div key={tone}>
    <Toggle tone={tone}>仅看未读</Toggle>
    <Toggle tone={tone} defaultPressed>
      仅看未读
    </Toggle>
    <Toggle tone={tone} label="置顶">
      <Icon icon={Pin} />
    </Toggle>
    <Toggle tone={tone} label="置顶" defaultPressed>
      <Icon icon={Pin} />
    </Toggle>
  </div>
))}

  <Toggle disabled>仅看未读</Toggle>
  <Toggle disabled defaultPressed>
    仅看未读
  </Toggle>`,en:`import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, type ToggleTone } from "./ui/toggle";

const tones: readonly ToggleTone[] = ["outline", "quiet", "plain"];

{tones.map((tone) => (
  <div key={tone}>
    <Toggle tone={tone}>Unread only</Toggle>
    <Toggle tone={tone} defaultPressed>
      Unread only
    </Toggle>
    <Toggle tone={tone} label="Pin">
      <Icon icon={Pin} />
    </Toggle>
    <Toggle tone={tone} label="Pin" defaultPressed>
      <Icon icon={Pin} />
    </Toggle>
  </div>
))}

  <Toggle disabled>Unread only</Toggle>
  <Toggle disabled defaultPressed>
    Unread only
  </Toggle>`},children:[v.map(e=>(0,h.jsxs)(u,{name:e,children:[(0,h.jsx)(p,{tone:e,children:a.unread}),(0,h.jsx)(p,{tone:e,defaultPressed:!0,children:a.unread}),(0,h.jsx)(p,{tone:e,label:a.pin,children:(0,h.jsx)(f,{icon:r})}),(0,h.jsx)(p,{tone:e,label:a.pin,defaultPressed:!0,children:(0,h.jsx)(f,{icon:r})})]},e)),(0,h.jsxs)(u,{label:a.disabled,children:[(0,h.jsx)(p,{disabled:!0,children:a.unread}),(0,h.jsx)(p,{disabled:!0,defaultPressed:!0,children:a.unread})]})]}),(0,h.jsx)(c,{title:a.sizes,code:{ja:`import { Bold, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, type ToggleSize } from "./ui/toggle";

const sizes: readonly ToggleSize[] = ["regular", "small", "compact", "tiny"];

{sizes.map((size) => (
  <div key={size}>
    <Toggle
      size={size}
      leading={<Icon icon={Star} size={size === "tiny" ? 14 : 16} />}
    >
      お気に入り
    </Toggle>
    <Toggle size={size} count={12} defaultPressed>
      自分の担当
    </Toggle>
    <Toggle size={size} label="太字" tone="plain">
      <Icon icon={Bold} size={size === "tiny" ? 14 : 16} />
    </Toggle>
  </div>
))}`,zh:`import { Bold, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, type ToggleSize } from "./ui/toggle";

const sizes: readonly ToggleSize[] = ["regular", "small", "compact", "tiny"];

{sizes.map((size) => (
  <div key={size}>
    <Toggle
      size={size}
      leading={<Icon icon={Star} size={size === "tiny" ? 14 : 16} />}
    >
      收藏
    </Toggle>
    <Toggle size={size} count={12} defaultPressed>
      我负责的
    </Toggle>
    <Toggle size={size} label="粗体" tone="plain">
      <Icon icon={Bold} size={size === "tiny" ? 14 : 16} />
    </Toggle>
  </div>
))}`,en:`import { Bold, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, type ToggleSize } from "./ui/toggle";

const sizes: readonly ToggleSize[] = ["regular", "small", "compact", "tiny"];

{sizes.map((size) => (
  <div key={size}>
    <Toggle
      size={size}
      leading={<Icon icon={Star} size={size === "tiny" ? 14 : 16} />}
    >
      Favourite
    </Toggle>
    <Toggle size={size} count={12} defaultPressed>
      Mine
    </Toggle>
    <Toggle size={size} label="Bold" tone="plain">
      <Icon icon={Bold} size={size === "tiny" ? 14 : 16} />
    </Toggle>
  </div>
))}`},children:y.map(e=>(0,h.jsxs)(u,{name:e,children:[(0,h.jsx)(p,{size:e,leading:(0,h.jsx)(f,{icon:i,size:e===`tiny`?14:16}),children:a.star}),(0,h.jsx)(p,{size:e,count:12,defaultPressed:!0,children:a.mine}),(0,h.jsx)(p,{size:e,label:a.bold,tone:`plain`,children:(0,h.jsx)(f,{icon:t,size:e===`tiny`?14:16})})]},e))}),(0,h.jsx)(c,{title:a.scene,code:{ja:`import { Bell, Eye } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

const [followed, setFollowed] = useState(false);

<Toggle
  pressed={followed}
  onPressedChange={setFollowed}
  leading={<Icon icon={followed ? Bell : Eye} />}
>
  更新を受け取る
</Toggle>`,zh:`import { Bell, Eye } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

const [followed, setFollowed] = useState(false);

<Toggle
  pressed={followed}
  onPressedChange={setFollowed}
  leading={<Icon icon={followed ? Bell : Eye} />}
>
  关注更新
</Toggle>`,en:`import { Bell, Eye } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

const [followed, setFollowed] = useState(false);

<Toggle
  pressed={followed}
  onPressedChange={setFollowed}
  leading={<Icon icon={followed ? Bell : Eye} />}
>
  Follow updates
</Toggle>`},children:(0,h.jsx)(u,{children:(0,h.jsx)(p,{pressed:o,onPressedChange:l,leading:(0,h.jsx)(f,{icon:o?e:n}),children:a.follow})})})]})}export{b as default,g as meta};