import{$s as e,Yr as t,Zr as n,s as r,xs as i}from"./index-BK9kha4O.js";import{t as a}from"./separator-BsUynYW8.js";var o=e(),s={title:{ja:`区切り線`,zh:`分隔线`,en:`Separator`},group:`display`,order:9},c=t({ja:{direction:`向き`,withText:`文字入り`,twelve:`12件`,updated:`14:32に更新`,name:`高橋 健`,day:`12月7日`,scene:`ログイン画面`,sceneNote:`二つのログイン方法のあいだに置きます。`,email:`メールアドレスでログイン`,or:`または`,company:`社内アカウントでログイン`},zh:{direction:`方向`,withText:`带文字`,twelve:`12 项`,updated:`14:32 更新`,name:`陈 宇`,day:`12月7日`,scene:`登录界面`,sceneNote:`放在两种登录方式之间。`,email:`用邮箱登录`,or:`或`,company:`用公司账号登录`},en:{direction:`Direction`,withText:`With text`,twelve:`12 items`,updated:`Updated 14:32`,name:`Owen Clarke`,day:`7 December`,scene:`Signing in`,sceneNote:`Between two ways to sign in.`,email:`Sign in with email`,or:`or`,company:`Sign in with a work account`}});function l(){let e=n(c);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(r,{title:e.direction,props:[`orientation`],code:{ja:`import { Separator } from "./ui/separator";

<Separator />
<div>
  <span>12件</span>
  <Separator orientation="vertical" />
  <span>14:32に更新</span>
  <Separator orientation="vertical" />
  <span>高橋 健</span>
</div>`,zh:`import { Separator } from "./ui/separator";

<Separator />
<div>
  <span>12 项</span>
  <Separator orientation="vertical" />
  <span>14:32 更新</span>
  <Separator orientation="vertical" />
  <span>陈 宇</span>
</div>`,en:`import { Separator } from "./ui/separator";

<Separator />
<div>
  <span>12 items</span>
  <Separator orientation="vertical" />
  <span>Updated 14:32</span>
  <Separator orientation="vertical" />
  <span>Owen Clarke</span>
</div>`},children:[(0,o.jsx)(a,{}),(0,o.jsxs)(`div`,{className:`pv-separator-row`,children:[(0,o.jsx)(`span`,{children:e.twelve}),(0,o.jsx)(a,{orientation:`vertical`}),(0,o.jsx)(`span`,{children:e.updated}),(0,o.jsx)(a,{orientation:`vertical`}),(0,o.jsx)(`span`,{children:e.name})]})]}),(0,o.jsx)(r,{title:e.withText,props:[`children`],code:{ja:`import { Separator } from "./ui/separator";

<Separator>12月7日</Separator>`,zh:`import { Separator } from "./ui/separator";

<Separator>12月7日</Separator>`,en:`import { Separator } from "./ui/separator";

<Separator>7 December</Separator>`},children:(0,o.jsx)(a,{children:e.day})}),(0,o.jsx)(r,{title:e.scene,note:e.sceneNote,code:{ja:`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

<div>
  <Button tone="primary">メールアドレスでログイン</Button>
  <Separator>または</Separator>
  <Button tone="ghost">社内アカウントでログイン</Button>
</div>`,zh:`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

<div>
  <Button tone="primary">用邮箱登录</Button>
  <Separator>或</Separator>
  <Button tone="ghost">用公司账号登录</Button>
</div>`,en:`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

<div>
  <Button tone="primary">Sign in with email</Button>
  <Separator>or</Separator>
  <Button tone="ghost">Sign in with a work account</Button>
</div>`},children:(0,o.jsxs)(`div`,{className:`pv-separator-scene`,children:[(0,o.jsx)(i,{tone:`primary`,children:e.email}),(0,o.jsx)(a,{children:e.or}),(0,o.jsx)(i,{tone:`ghost`,children:e.company})]})})]})}export{l as default,s as meta};