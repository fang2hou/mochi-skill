import{Ps as e,ci as t,dr as n,fc as r,fr as i,ui as a}from"./index-Bz7w2ZOD.js";import{t as o}from"./separator-CSaY6Iq6.js";var s=r(),c={title:{ja:`区切り線`,zh:`分隔线`,en:`Separator`},group:`display`,order:9},l=t({ja:{basic:`基本`,vertical:`縦の線`,withText:`文字入り`,twelve:`12件`,updated:`14:32に更新`,name:`高橋 健`,day:`12月7日`,scene:`ログイン画面`,sceneNote:`二つのログイン方法のあいだに置きます。`,email:`メールアドレスでログイン`,or:`または`,company:`社内アカウントでログイン`},zh:{basic:`基本用法`,vertical:`竖线`,withText:`带文字`,twelve:`12 项`,updated:`14:32 更新`,name:`陈 宇`,day:`12月7日`,scene:`登录界面`,sceneNote:`放在两种登录方式之间。`,email:`用邮箱登录`,or:`或`,company:`用公司账号登录`},en:{basic:`Basic`,vertical:`Vertical`,withText:`With text`,twelve:`12 items`,updated:`Updated 14:32`,name:`Owen Clarke`,day:`7 December`,scene:`Signing in`,sceneNote:`Between two ways to sign in.`,email:`Sign in with email`,or:`or`,company:`Sign in with a work account`}});function u(){return(0,s.jsx)(o,{style:{width:360}})}function d(){let e=a(l);return(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-6)`,height:20,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:[(0,s.jsx)(`span`,{children:e.twelve}),(0,s.jsx)(o,{orientation:`vertical`}),(0,s.jsx)(`span`,{children:e.updated}),(0,s.jsx)(o,{orientation:`vertical`}),(0,s.jsx)(`span`,{children:e.name})]})}function f(){let e=a(l);return(0,s.jsx)(o,{style:{width:360},children:e.day})}function p(){let t=a(l);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`,width:300},children:[(0,s.jsx)(e,{tone:`primary`,children:t.email}),(0,s.jsx)(o,{children:t.or}),(0,s.jsx)(e,{tone:`ghost`,children:t.company})]})}function m(){let e=a(l);return(0,s.jsxs)(i,{children:[(0,s.jsx)(n,{id:`basic`,code:{ja:`import { Separator } from "./ui/separator";

export function Basic() {
  return <Separator style={{ width: 360 }} />;
}`,zh:`import { Separator } from "./ui/separator";

export function Basic() {
  return <Separator style={{ width: 360 }} />;
}`,en:`import { Separator } from "./ui/separator";

export function Basic() {
  return <Separator style={{ width: 360 }} />;
}`},needs:{parts:[],packages:[]},title:e.basic,of:u}),(0,s.jsx)(n,{id:`vertical`,code:{ja:`import { Separator } from "./ui/separator";

export function Vertical() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 20,
        color: "var(--color-text-2)",
        fontSize: "var(--text-sm)",
      }}
    >
      <span>12件</span>
      <Separator orientation="vertical" />
      <span>14:32に更新</span>
      <Separator orientation="vertical" />
      <span>高橋 健</span>
    </div>
  );
}`,zh:`import { Separator } from "./ui/separator";

export function Vertical() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 20,
        color: "var(--color-text-2)",
        fontSize: "var(--text-sm)",
      }}
    >
      <span>12 项</span>
      <Separator orientation="vertical" />
      <span>14:32 更新</span>
      <Separator orientation="vertical" />
      <span>陈 宇</span>
    </div>
  );
}`,en:`import { Separator } from "./ui/separator";

export function Vertical() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 20,
        color: "var(--color-text-2)",
        fontSize: "var(--text-sm)",
      }}
    >
      <span>12 items</span>
      <Separator orientation="vertical" />
      <span>Updated 14:32</span>
      <Separator orientation="vertical" />
      <span>Owen Clarke</span>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.vertical,of:d}),(0,s.jsx)(n,{id:`with-text`,code:{ja:`import { Separator } from "./ui/separator";

export function WithText() {
  return <Separator style={{ width: 360 }}>12月7日</Separator>;
}`,zh:`import { Separator } from "./ui/separator";

export function WithText() {
  return <Separator style={{ width: 360 }}>12月7日</Separator>;
}`,en:`import { Separator } from "./ui/separator";

export function WithText() {
  return <Separator style={{ width: 360 }}>7 December</Separator>;
}`},needs:{parts:[],packages:[]},title:e.withText,of:f}),(0,s.jsx)(n,{id:`signing-in`,code:{ja:`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export function SigningIn() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">メールアドレスでログイン</Button>
      <Separator>または</Separator>
      <Button tone="ghost">社内アカウントでログイン</Button>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export function SigningIn() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">用邮箱登录</Button>
      <Separator>或</Separator>
      <Button tone="ghost">用公司账号登录</Button>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export function SigningIn() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">Sign in with email</Button>
      <Separator>or</Separator>
      <Button tone="ghost">Sign in with a work account</Button>
    </div>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.scene,note:e.sceneNote,of:p})]})}export{m as default,c as meta};