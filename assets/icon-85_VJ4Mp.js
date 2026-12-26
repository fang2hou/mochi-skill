import{Cc as e,Dc as t,Ns as n,Ps as r,Rc as i,Ss as a,bs as o,dc as s,dr as c,fr as l,li as u,si as d,ur as f,xs as p}from"./index-CcFqTlhz.js";import{t as m}from"./mic-DLXtSz0X.js";import{t as h}from"./settings-BmE0yB2E.js";var g=s(),_={title:{ja:`アイコン`,zh:`图标`,en:`Icon`},group:`basics`,order:2},v=d({ja:{basic:`基本`,sizes:`サイズ`,sizesNote:`線の太さは大きさに合わせて変わり、どの大きさでも同じ濃さに見えます。`,optical:`見た目の大きさ`,opticalNote:`輪郭が小さい図柄を、隣と同じ大きさに見えるまで広げます。`,before:`補正前`,after:`補正後`,own:`独自の図形`,ownNote:`Lucide にない、もっとしっかりした形が要るときに使います。`,scene:`録音の操作`,sceneNote:`アイコンはボタンに直接置き、色のついた四角には載せません。`,stop:`録音を終了`,pause:`一時停止`,mic:`マイクを確認`,search:`検索`},zh:{basic:`基本用法`,sizes:`尺寸`,sizesNote:`线宽随尺寸变化，各种尺寸看起来一样浓。`,optical:`视觉大小`,opticalNote:`让轮廓偏小的图标看起来与旁边的一样大。`,before:`未修正`,after:`已修正`,own:`自绘图形`,ownNote:`用于 Lucide 里没有、需要更饱满的形状。`,scene:`录音操作`,sceneNote:`图标直接放在按钮里，不垫有底色的方块。`,stop:`结束录音`,pause:`暂停`,mic:`检查麦克风`,search:`搜索`},en:{basic:`Basic`,sizes:`Sizes`,sizesNote:`The stroke changes with the size, so every size looks equally dark.`,optical:`Optical size`,opticalNote:`Enlarges a slight glyph until it looks as big as its neighbours.`,before:`Before`,after:`After`,own:`Shapes of its own`,ownNote:`For the solid shapes that Lucide does not have.`,scene:`Recording controls`,sceneNote:`Icons sit in the button itself, never on a tinted tile.`,stop:`Stop recording`,pause:`Pause`,mic:`Check microphone`,search:`Search`}});function y(){return(0,g.jsx)(o,{icon:t})}function b(){return(0,g.jsxs)(l,{by:`size`,children:[(0,g.jsx)(o,{icon:h,size:12}),(0,g.jsx)(o,{icon:h,size:14}),(0,g.jsx)(o,{icon:h,size:16}),(0,g.jsx)(o,{icon:h,size:20}),(0,g.jsx)(o,{icon:h,size:24})]})}function x(){let t=u(v),n={display:`flex`,alignItems:`center`,gap:`var(--space-6)`};return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`},children:[(0,g.jsxs)(`div`,{style:n,children:[(0,g.jsx)(`span`,{children:t.before}),(0,g.jsx)(o,{icon:h,size:20}),(0,g.jsx)(o,{icon:e,size:20}),(0,g.jsx)(o,{icon:i,size:20})]}),(0,g.jsxs)(`div`,{style:n,children:[(0,g.jsx)(`span`,{children:t.after}),(0,g.jsx)(o,{icon:h,size:20}),(0,g.jsx)(o,{icon:e,size:20,opticalScale:1.15}),(0,g.jsx)(o,{icon:i,size:20,opticalScale:1.1})]})]})}function S(){return(0,g.jsxs)(l,{by:`size`,children:[(0,g.jsx)(p,{size:16}),(0,g.jsx)(p,{size:20}),(0,g.jsx)(p,{size:24}),(0,g.jsx)(a,{size:20})]})}function C(){let e=u(v);return(0,g.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-5)`},children:[(0,g.jsx)(n,{tone:`danger`,leading:(0,g.jsx)(a,{}),children:e.stop}),(0,g.jsx)(n,{tone:`ghost`,leading:(0,g.jsx)(p,{}),children:e.pause}),(0,g.jsx)(n,{tone:`secondary`,leading:(0,g.jsx)(o,{icon:m}),children:e.mic}),(0,g.jsx)(r,{label:e.search,children:(0,g.jsx)(o,{icon:t,size:20})})]})}function w(){let e=u(v);return(0,g.jsxs)(c,{children:[(0,g.jsx)(f,{id:`basic`,code:{ja:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";

export function Basic() {
  return <Icon icon={Search} />;
}`,zh:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";

export function Basic() {
  return <Icon icon={Search} />;
}`,en:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";

export function Basic() {
  return <Icon icon={Search} />;
}`},needs:[],title:e.basic,of:y}),(0,g.jsx)(f,{id:`sizes`,code:{ja:`import { Settings } from "lucide-react";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={Settings} size={12} />
      <Icon icon={Settings} size={14} />
      <Icon icon={Settings} size={16} />
      <Icon icon={Settings} size={20} />
      <Icon icon={Settings} size={24} />
    </div>
  );
}`,zh:`import { Settings } from "lucide-react";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={Settings} size={12} />
      <Icon icon={Settings} size={14} />
      <Icon icon={Settings} size={16} />
      <Icon icon={Settings} size={20} />
      <Icon icon={Settings} size={24} />
    </div>
  );
}`,en:`import { Settings } from "lucide-react";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={Settings} size={12} />
      <Icon icon={Settings} size={14} />
      <Icon icon={Settings} size={16} />
      <Icon icon={Settings} size={20} />
      <Icon icon={Settings} size={24} />
    </div>
  );
}`},needs:[],title:e.sizes,note:e.sizesNote,of:b}),(0,g.jsx)(f,{id:`optical-size`,code:{ja:`import { ChevronDown, Settings, X } from "lucide-react";
import { Icon } from "./ui/icon";

export function OpticalSize() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>補正前</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} />
        <Icon icon={ChevronDown} size={20} />
      </div>
      <div style={row}>
        <span>補正後</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} opticalScale={1.15} />
        <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
      </div>
    </div>
  );
}`,zh:`import { ChevronDown, Settings, X } from "lucide-react";
import { Icon } from "./ui/icon";

export function OpticalSize() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>未修正</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} />
        <Icon icon={ChevronDown} size={20} />
      </div>
      <div style={row}>
        <span>已修正</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} opticalScale={1.15} />
        <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
      </div>
    </div>
  );
}`,en:`import { ChevronDown, Settings, X } from "lucide-react";
import { Icon } from "./ui/icon";

export function OpticalSize() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>Before</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} />
        <Icon icon={ChevronDown} size={20} />
      </div>
      <div style={row}>
        <span>After</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} opticalScale={1.15} />
        <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
      </div>
    </div>
  );
}`},needs:[],title:e.optical,note:e.opticalNote,of:x}),(0,g.jsx)(f,{id:`own-shapes`,code:{ja:`import { PauseGlyph, StopGlyph } from "./ui/icon";

export function OwnShapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PauseGlyph size={16} />
      <PauseGlyph size={20} />
      <PauseGlyph size={24} />
      <StopGlyph size={20} />
    </div>
  );
}`,zh:`import { PauseGlyph, StopGlyph } from "./ui/icon";

export function OwnShapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PauseGlyph size={16} />
      <PauseGlyph size={20} />
      <PauseGlyph size={24} />
      <StopGlyph size={20} />
    </div>
  );
}`,en:`import { PauseGlyph, StopGlyph } from "./ui/icon";

export function OwnShapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PauseGlyph size={16} />
      <PauseGlyph size={20} />
      <PauseGlyph size={24} />
      <StopGlyph size={20} />
    </div>
  );
}`},needs:[],title:e.own,note:e.ownNote,of:S}),(0,g.jsx)(f,{id:`recording-controls`,code:{ja:`import { Mic, Search } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon, PauseGlyph, StopGlyph } from "./ui/icon";

export function RecordingControls() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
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
      </IconButton>
    </div>
  );
}`,zh:`import { Mic, Search } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon, PauseGlyph, StopGlyph } from "./ui/icon";

export function RecordingControls() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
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
      </IconButton>
    </div>
  );
}`,en:`import { Mic, Search } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon, PauseGlyph, StopGlyph } from "./ui/icon";

export function RecordingControls() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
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
      </IconButton>
    </div>
  );
}`},needs:[`button`],title:e.scene,note:e.sceneNote,of:C})]})}export{w as default,_ as meta};