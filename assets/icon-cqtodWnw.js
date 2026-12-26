import{t as e}from"./calendar-CTeWFdeo.js";import{Ec as t,Lc as n,Ms as r,Ns as i,Rc as a,Sc as o,bs as s,ci as c,mr as l,oi as u,pr as d,uc as f,wc as p,xs as m,ys as h}from"./index-D9v0Er-k.js";import{t as g}from"./mic-C7FjfnMz.js";import{t as _}from"./pencil-BhMC6M-l.js";import{t as v}from"./settings-BGPZx-lC.js";import{t as y}from"./trash-CXcvdFM7.js";var b=f(),x={title:{ja:`アイコン`,zh:`图标`,en:`Icon`},group:`basics`,order:2},S=u({ja:{sizes:`サイズ`,sizesNote:`線の太さは大きさに合わせて変わり、どの大きさでも同じ濃さに見えます。`,optical:`見た目の大きさ`,opticalNote:`輪郭が小さい図柄を、隣と同じ大きさに見えるまで広げます。`,before:`補正前`,after:`補正後`,own:`独自の図形`,ownNote:`Lucide にない、もっとしっかりした形が要るときに使います。`,scene:`録音の操作`,sceneNote:`アイコンはボタンに直接置き、色のついた四角には載せません。`,stop:`録音を終了`,pause:`一時停止`,mic:`マイクを確認`,search:`検索`},zh:{sizes:`尺寸`,sizesNote:`线宽随尺寸变化，各种尺寸看起来一样浓。`,optical:`视觉大小`,opticalNote:`让轮廓偏小的图标看起来与旁边的一样大。`,before:`未修正`,after:`已修正`,own:`自绘图形`,ownNote:`用于 Lucide 里没有、需要更饱满的形状。`,scene:`录音操作`,sceneNote:`图标直接放在按钮里，不垫有底色的方块。`,stop:`结束录音`,pause:`暂停`,mic:`检查麦克风`,search:`搜索`},en:{sizes:`Sizes`,sizesNote:`The stroke changes with the size, so every size looks equally dark.`,optical:`Optical size`,opticalNote:`Enlarges a slight glyph until it looks as big as its neighbours.`,before:`Before`,after:`After`,own:`Shapes of its own`,ownNote:`For the solid shapes that Lucide does not have.`,scene:`Recording controls`,sceneNote:`Icons sit in the button itself, never on a tinted tile.`,stop:`Stop recording`,pause:`Pause`,mic:`Check microphone`,search:`Search`}}),C=[14,16,20,24],w=[t,e,v,_,y,p,a,o];function T(){let e=c(S);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(l,{title:e.sizes,note:e.sizesNote,code:{ja:`import {
  Calendar,
  Check,
  Pencil,
  Search,
  Settings,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Icon, type IconSize } from "./ui/icon";

const sizes: readonly IconSize[] = [14, 16, 20, 24];

const glyphs = [Search, Calendar, Settings, Pencil, Trash2, Sparkles, Check, X];

{sizes.map((size) => (
  <div key={size}>
    {glyphs.map((glyph) => (
      <Icon key={glyph.displayName} icon={glyph} size={size} />
    ))}
  </div>
))}`,zh:`import {
  Calendar,
  Check,
  Pencil,
  Search,
  Settings,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Icon, type IconSize } from "./ui/icon";

const sizes: readonly IconSize[] = [14, 16, 20, 24];

const glyphs = [Search, Calendar, Settings, Pencil, Trash2, Sparkles, Check, X];

{sizes.map((size) => (
  <div key={size}>
    {glyphs.map((glyph) => (
      <Icon key={glyph.displayName} icon={glyph} size={size} />
    ))}
  </div>
))}`,en:`import {
  Calendar,
  Check,
  Pencil,
  Search,
  Settings,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Icon, type IconSize } from "./ui/icon";

const sizes: readonly IconSize[] = [14, 16, 20, 24];

const glyphs = [Search, Calendar, Settings, Pencil, Trash2, Sparkles, Check, X];

{sizes.map((size) => (
  <div key={size}>
    {glyphs.map((glyph) => (
      <Icon key={glyph.displayName} icon={glyph} size={size} />
    ))}
  </div>
))}`},children:C.map(e=>(0,b.jsx)(d,{name:String(e),children:w.map(t=>(0,b.jsx)(h,{icon:t,size:e},t.displayName))},e))}),(0,b.jsxs)(l,{title:e.optical,props:[`opticalScale`],note:e.opticalNote,code:{ja:`import { ChevronDown, Settings, X } from "lucide-react";
import { Icon } from "./ui/icon";

<span>
  <Icon icon={Settings} size={20} />
  <Icon icon={X} size={20} />
  <Icon icon={ChevronDown} size={20} />
</span>

<span>
  <Icon icon={Settings} size={20} />
  <Icon icon={X} size={20} opticalScale={1.15} />
  <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
</span>`,zh:`import { ChevronDown, Settings, X } from "lucide-react";
import { Icon } from "./ui/icon";

<span>
  <Icon icon={Settings} size={20} />
  <Icon icon={X} size={20} />
  <Icon icon={ChevronDown} size={20} />
</span>

<span>
  <Icon icon={Settings} size={20} />
  <Icon icon={X} size={20} opticalScale={1.15} />
  <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
</span>`,en:`import { ChevronDown, Settings, X } from "lucide-react";
import { Icon } from "./ui/icon";

<span>
  <Icon icon={Settings} size={20} />
  <Icon icon={X} size={20} />
  <Icon icon={ChevronDown} size={20} />
</span>

<span>
  <Icon icon={Settings} size={20} />
  <Icon icon={X} size={20} opticalScale={1.15} />
  <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
</span>`},children:[(0,b.jsx)(d,{label:e.before,children:(0,b.jsxs)(`span`,{className:`pv-icon-pair`,children:[(0,b.jsx)(h,{icon:v,size:20}),(0,b.jsx)(h,{icon:o,size:20}),(0,b.jsx)(h,{icon:n,size:20})]})}),(0,b.jsx)(d,{label:e.after,children:(0,b.jsxs)(`span`,{className:`pv-icon-pair`,children:[(0,b.jsx)(h,{icon:v,size:20}),(0,b.jsx)(h,{icon:o,size:20,opticalScale:1.15}),(0,b.jsx)(h,{icon:n,size:20,opticalScale:1.1})]})})]}),(0,b.jsx)(l,{title:e.own,note:e.ownNote,code:{ja:`import { PauseGlyph, StopGlyph } from "./ui/icon";

<PauseGlyph size={16} />
<PauseGlyph size={20} />
<PauseGlyph size={24} />
<StopGlyph />`,zh:`import { PauseGlyph, StopGlyph } from "./ui/icon";

<PauseGlyph size={16} />
<PauseGlyph size={20} />
<PauseGlyph size={24} />
<StopGlyph />`,en:`import { PauseGlyph, StopGlyph } from "./ui/icon";

<PauseGlyph size={16} />
<PauseGlyph size={20} />
<PauseGlyph size={24} />
<StopGlyph />`},children:(0,b.jsxs)(d,{children:[(0,b.jsx)(s,{size:16}),(0,b.jsx)(s,{size:20}),(0,b.jsx)(s,{size:24}),(0,b.jsx)(m,{})]})}),(0,b.jsx)(l,{title:e.scene,note:e.sceneNote,code:{ja:`import { Mic, Search } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon, PauseGlyph, StopGlyph } from "./ui/icon";

<Button tone="danger" leading={<StopGlyph />}>
  録音を終了
</Button>
<Button tone="ghost" leading={<PauseGlyph />}>
  一時停止
</Button>
<Button tone="secondary" leading={<Icon icon={Mic} />}>
  マイクを確認
</Button>
<IconButton label="検索">
  <Icon icon={Search} size={20} />
</IconButton>`,zh:`import { Mic, Search } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon, PauseGlyph, StopGlyph } from "./ui/icon";

<Button tone="danger" leading={<StopGlyph />}>
  结束录音
</Button>
<Button tone="ghost" leading={<PauseGlyph />}>
  暂停
</Button>
<Button tone="secondary" leading={<Icon icon={Mic} />}>
  检查麦克风
</Button>
<IconButton label="搜索">
  <Icon icon={Search} size={20} />
</IconButton>`,en:`import { Mic, Search } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon, PauseGlyph, StopGlyph } from "./ui/icon";

<Button tone="danger" leading={<StopGlyph />}>
  Stop recording
</Button>
<Button tone="ghost" leading={<PauseGlyph />}>
  Pause
</Button>
<Button tone="secondary" leading={<Icon icon={Mic} />}>
  Check microphone
</Button>
<IconButton label="Search">
  <Icon icon={Search} size={20} />
</IconButton>`},children:(0,b.jsxs)(d,{children:[(0,b.jsx)(r,{tone:`danger`,leading:(0,b.jsx)(m,{}),children:e.stop}),(0,b.jsx)(r,{tone:`ghost`,leading:(0,b.jsx)(s,{}),children:e.pause}),(0,b.jsx)(r,{tone:`secondary`,leading:(0,b.jsx)(h,{icon:g}),children:e.mic}),(0,b.jsx)(i,{label:e.search,children:(0,b.jsx)(h,{icon:t,size:20})})]})})]})}export{T as default,x as meta};