import{$r as e,$t as t,Ac as n,Ds as r,Ic as i,Kr as a,Lc as o,Ls as ee,Os as s,Pc as c,Xr as l,Xs as u,Ya as d,Ys as f,Zr as p,Zs as m,ba as h,en as g,fs as _,ic as v,in as y,ja as b,lc as x,mo as S,nc as C,nn as te,rc as w,rn as T,s as E,sc as D,ti as O,tn as k,uc as A,xa as j}from"./index-Ceqs20oN.js";import{t as M}from"./users-DYZ-yEqw.js";/* empty css             */var N={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};N.node;var P=c(N),F={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};F.node;var ne=c(F),I=o(i(),1),L=I.createContext(void 0);function R(){let e=I.useContext(L);if(e===void 0)throw Error(f(10));return e}var z=w(),re={value:()=>null},ie=I.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,hiddenUntilFound:a,keepMounted:o,loopFocus:ee,onValueChange:s,multiple:c=!1,orientation:l=`vertical`,value:u,defaultValue:d,style:f,...p}=e,g=d??A,_=I.useRef([]),[v,y]=j({controlled:u,default:g,name:`Accordion`,state:`value`}),b=m((e,t,n)=>{let r;r=c?t?[...v,e]:v.filter(t=>t!==e):v[0]===e?[]:[e],s?.(r,n),n.isCanceled||y(r)}),x=I.useMemo(()=>({value:v,disabled:i,orientation:l}),[v,i,l]),S=I.useMemo(()=>({disabled:i,handleValueChange:b,hiddenUntilFound:a??!1,keepMounted:o??!1,state:x,value:v}),[i,b,a,o,x,v]),C=D(`div`,e,{state:x,ref:t,props:p,stateAttributesMapping:re});return(0,z.jsx)(L.Provider,{value:S,children:(0,z.jsx)(h,{elementsRef:_,children:C})})}),B=I.createContext(void 0);function V(){let e=I.useContext(B);if(e===void 0)throw Error(f(9));return e}var H=`data-index`,U={...g,index:e=>({[H]:String(e)}),...ee,value:()=>null},W=I.forwardRef(function(e,t){let{className:n,disabled:r=!1,onOpenChange:i,render:a,value:o,style:ee,...s}=e,{ref:c,index:l}=b(),{disabled:u,handleValueChange:d,state:f,value:p}=R(),h=S(),g=o??h,_=r||u,v=p.includes(g),x=m((e,t)=>{i?.(e,t),t.isCanceled||d(g,e,t)}),C=y({open:v,onOpenChange:x,disabled:_}),w=I.useMemo(()=>({...f,hidden:!v&&!C.mounted,index:l,disabled:_,open:v}),[C.mounted,_,l,v,f]),T=S(),[E,O]=I.useState(),k=E===null?void 0:E??T,A=I.useMemo(()=>({defaultTriggerId:T,open:v,state:w,setTriggerId:O,triggerId:k}),[T,v,w,O,k]),j=D(`div`,e,{state:w,ref:[t,c],props:s,stateAttributesMapping:U});return(0,z.jsx)(te.Provider,{value:C,children:(0,z.jsx)(B.Provider,{value:A,children:j})})}),G=I.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=V();return D(`h3`,e,{state:o,ref:t,props:a,stateAttributesMapping:U})}),K={...U,...k},q=I.forwardRef(function(e,t){let{disabled:n,className:r,id:i,render:a,nativeButton:o=!0,style:ee,...c}=e,{panelId:l,open:f,handleTrigger:p,disabled:m}=T(),h=n||m,{getButtonProps:g,buttonRef:_}=s({disabled:h,native:o}),{defaultTriggerId:v,state:y,setTriggerId:b}=V(),x=d({id:i||void 0,render:a},v)||void 0,S=x===v?void 0:x??null;u(()=>(b(e=>S===void 0?e===null?void 0:e:S),()=>{b(e=>e===S?null:e)}),[S,b]);let C={"aria-controls":f?l:void 0,"aria-expanded":f,id:x,onClick:p};return D(`button`,e,{state:{...y,disabled:h},ref:[t,_],props:[C,c,g],stateAttributesMapping:K})}),J=`--accordion-panel-height`,ae=`--accordion-panel-width`,Y=I.forwardRef(function(e,n){let{className:r,hiddenUntilFound:i,keepMounted:a,id:o,render:ee,style:s,...c}=e,{hiddenUntilFound:l,keepMounted:u}=R(),{height:d,props:f,ref:p,shouldPreventOpenAnimation:m,shouldRender:h,transitionStatus:g,width:_}=t({externalRef:n,hiddenUntilFound:i??l,id:o,keepMounted:a??u}),{state:v,triggerId:y}=V(),b={...v,transitionStatus:g},S=x(s,b),C=D(`div`,{...e,style:void 0},{state:b,ref:p,props:[f,{"aria-labelledby":y,role:`region`,style:{[J]:d===void 0?`auto`:`${d}px`,[ae]:_===void 0?`auto`:`${_}px`}},c,S?{style:S}:void 0,m?{style:{animationName:`none`}}:void 0],stateAttributesMapping:U});return h?C:null});function X({variant:e=`surfaces`,className:t,...n}){return(0,z.jsx)(ie,{className:v(`ui-accordion`,t),"data-variant":e,...n})}function Z({className:e,...t}){return(0,z.jsx)(W,{className:v(`ui-accordion__item`,e),...t})}function Q({leading:e,trailing:t,className:i,children:a,...o}){return(0,z.jsx)(G,{className:`ui-accordion__header`,children:(0,z.jsxs)(q,{className:v(`ui-accordion__trigger`,r,i),...o,children:[e,(0,z.jsx)(`span`,{className:`ui-accordion__label`,children:a}),t,(0,z.jsx)(`span`,{className:`ui-accordion__chevron`,children:(0,z.jsx)(_,{icon:n})})]})})}function $({className:e,children:t,...n}){return(0,z.jsx)(Y,{className:v(`ui-accordion__panel`,e),...n,children:(0,z.jsx)(`div`,{className:`ui-accordion__content`,children:t})})}var oe={title:{ja:`アコーディオン`,zh:`手风琴`,en:`Accordion`},group:`layout`,order:6},se=e({ja:{surfaces:`面で区切る`,surfacesNote:`開いても角の形は変わりません。開くのは一度に一つだけです。`,lines:`線で区切る`,linesNote:`カードの中に置き、いくつでも同時に開けます。`,q1:`招待したメンバーは何ができますか`,a1:`共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。`,q2:`支払い方法を変更できますか`,a2:`いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。`,q3:`退会するとデータはどうなりますか`,a3:`退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。`,reissue:`請求書の再発行`,soon:`準備中です。`,workspace:`ワークスペースの設定`,twelve:`12名`,members:`メンバー`,membersText:`管理者2名、編集者6名、閲覧者4名が参加しています。`,payment:`お支払い`,paymentText:`次回の請求は1月1日です。領収書は請求の翌日に届きます。`,check:`要確認`,security:`セキュリティ`,securityText:`二段階認証を設定していないメンバーが3名います。`},zh:{surfaces:`表面`,surfacesNote:`展开时圆角保持不变，一次只展开一项。`,lines:`分隔线`,linesNote:`放在卡片里，可以同时展开多项。`,q1:`受邀成员可以做什么`,a1:`可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。`,q2:`可以更改付款方式吗`,a2:`随时可以更改，新的付款方式从下次账单开始生效。`,q3:`注销后数据会怎样`,a3:`注销后 30 天内可以恢复，之后会删除所有数据。`,reissue:`重新开具账单`,soon:`即将提供。`,workspace:`工作区设置`,twelve:`12 人`,members:`成员`,membersText:`共有 2 名管理员、6 名编辑者、4 名查看者。`,payment:`付款`,paymentText:`下次账单日是 1 月 1 日，收据会在次日送达。`,check:`待确认`,security:`安全`,securityText:`有 3 名成员还没有设置两步验证。`},en:{surfaces:`On surfaces`,surfacesNote:`The corners hold as an item opens, and only one is open at a time.`,lines:`With lines`,linesNote:`For the inside of a card, with as many open as you like.`,q1:`What can invited members do`,a1:`They can read shared documents and comment on them. To let them edit, change their role in the list of members.`,q2:`Can I change how I pay`,a2:`At any time. The new method applies from the next bill.`,q3:`What happens to my data if I leave`,a3:`You can restore it for 30 days. After that, everything is deleted.`,reissue:`Reissuing an invoice`,soon:`Coming soon.`,workspace:`Workspace settings`,twelve:`12 people`,members:`Members`,membersText:`Two admins, six editors and four viewers.`,payment:`Payment`,paymentText:`The next bill is on 1 January. The receipt arrives a day later.`,check:`To check`,security:`Security`,securityText:`Three members have not set up two-step sign-in.`}});function ce(){let e=O(se),t=[[e.q1,e.a1],[e.q2,e.a2],[e.q3,e.a3]];return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(E,{title:e.surfaces,note:e.surfacesNote,code:{ja:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

const questions = [
  ["招待したメンバーは何ができますか", "共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。"],
  ["支払い方法を変更できますか", "いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。"],
  ["退会するとデータはどうなりますか", "退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。"],
] as const;

<Accordion
  defaultValue={[questions[0][0]]}
  style={{ width: "min(100%, 560px)" }}
>
  {questions.map(([question, answer]) => (
    <AccordionItem key={question} value={question}>
      <AccordionTrigger>{question}</AccordionTrigger>
      <AccordionPanel>{answer}</AccordionPanel>
    </AccordionItem>
  ))}
  <AccordionItem value="closed" disabled>
    <AccordionTrigger>請求書の再発行</AccordionTrigger>
    <AccordionPanel>準備中です。</AccordionPanel>
  </AccordionItem>
</Accordion>`,zh:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

const questions = [
  ["受邀成员可以做什么", "可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。"],
  ["可以更改付款方式吗", "随时可以更改，新的付款方式从下次账单开始生效。"],
  ["注销后数据会怎样", "注销后 30 天内可以恢复，之后会删除所有数据。"],
] as const;

<Accordion
  defaultValue={[questions[0][0]]}
  style={{ width: "min(100%, 560px)" }}
>
  {questions.map(([question, answer]) => (
    <AccordionItem key={question} value={question}>
      <AccordionTrigger>{question}</AccordionTrigger>
      <AccordionPanel>{answer}</AccordionPanel>
    </AccordionItem>
  ))}
  <AccordionItem value="closed" disabled>
    <AccordionTrigger>重新开具账单</AccordionTrigger>
    <AccordionPanel>即将提供。</AccordionPanel>
  </AccordionItem>
</Accordion>`,en:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

const questions = [
  ["What can invited members do", "They can read shared documents and comment on them. To let them edit, change their role in the list of members."],
  ["Can I change how I pay", "At any time. The new method applies from the next bill."],
  ["What happens to my data if I leave", "You can restore it for 30 days. After that, everything is deleted."],
] as const;

<Accordion
  defaultValue={[questions[0][0]]}
  style={{ width: "min(100%, 560px)" }}
>
  {questions.map(([question, answer]) => (
    <AccordionItem key={question} value={question}>
      <AccordionTrigger>{question}</AccordionTrigger>
      <AccordionPanel>{answer}</AccordionPanel>
    </AccordionItem>
  ))}
  <AccordionItem value="closed" disabled>
    <AccordionTrigger>Reissuing an invoice</AccordionTrigger>
    <AccordionPanel>Coming soon.</AccordionPanel>
  </AccordionItem>
</Accordion>`},children:(0,z.jsxs)(X,{defaultValue:[t[0][0]],style:{width:`min(100%, 560px)`},children:[t.map(([e,t])=>(0,z.jsxs)(Z,{value:e,children:[(0,z.jsx)(Q,{children:e}),(0,z.jsx)($,{children:t})]},e)),(0,z.jsxs)(Z,{value:`closed`,disabled:!0,children:[(0,z.jsx)(Q,{children:e.reissue}),(0,z.jsx)($,{children:e.soon})]})]})}),(0,z.jsx)(E,{title:e.lines,props:[`variant`,`multiple`],note:e.linesNote,code:{ja:`import { CreditCard, Shield, Users } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

<div>
  <Card style={{ width: "min(100%, 560px)" }}>
    <CardHeader>
      <CardTitle>ワークスペースの設定</CardTitle>
    </CardHeader>
    <Accordion variant="lines" multiple>
      <AccordionItem value="members">
        <AccordionTrigger
          leading={<Icon icon={Users} />}
          trailing={<Badge>12名</Badge>}
        >
          メンバー
        </AccordionTrigger>
        <AccordionPanel>管理者2名、編集者6名、閲覧者4名が参加しています。</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger leading={<Icon icon={CreditCard} />}>
          お支払い
        </AccordionTrigger>
        <AccordionPanel>次回の請求は1月1日です。領収書は請求の翌日に届きます。</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="security">
        <AccordionTrigger
          leading={<Icon icon={Shield} />}
          trailing={<Badge tone="warning">要確認</Badge>}
        >
          セキュリティ
        </AccordionTrigger>
        <AccordionPanel>二段階認証を設定していないメンバーが3名います。</AccordionPanel>
      </AccordionItem>
    </Accordion>
  </Card>
</div>`,zh:`import { CreditCard, Shield, Users } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

<div>
  <Card style={{ width: "min(100%, 560px)" }}>
    <CardHeader>
      <CardTitle>工作区设置</CardTitle>
    </CardHeader>
    <Accordion variant="lines" multiple>
      <AccordionItem value="members">
        <AccordionTrigger
          leading={<Icon icon={Users} />}
          trailing={<Badge>12 人</Badge>}
        >
          成员
        </AccordionTrigger>
        <AccordionPanel>共有 2 名管理员、6 名编辑者、4 名查看者。</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger leading={<Icon icon={CreditCard} />}>
          付款
        </AccordionTrigger>
        <AccordionPanel>下次账单日是 1 月 1 日，收据会在次日送达。</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="security">
        <AccordionTrigger
          leading={<Icon icon={Shield} />}
          trailing={<Badge tone="warning">待确认</Badge>}
        >
          安全
        </AccordionTrigger>
        <AccordionPanel>有 3 名成员还没有设置两步验证。</AccordionPanel>
      </AccordionItem>
    </Accordion>
  </Card>
</div>`,en:`import { CreditCard, Shield, Users } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

<div>
  <Card style={{ width: "min(100%, 560px)" }}>
    <CardHeader>
      <CardTitle>Workspace settings</CardTitle>
    </CardHeader>
    <Accordion variant="lines" multiple>
      <AccordionItem value="members">
        <AccordionTrigger
          leading={<Icon icon={Users} />}
          trailing={<Badge>12 people</Badge>}
        >
          Members
        </AccordionTrigger>
        <AccordionPanel>Two admins, six editors and four viewers.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger leading={<Icon icon={CreditCard} />}>
          Payment
        </AccordionTrigger>
        <AccordionPanel>The next bill is on 1 January. The receipt arrives a day later.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="security">
        <AccordionTrigger
          leading={<Icon icon={Shield} />}
          trailing={<Badge tone="warning">To check</Badge>}
        >
          Security
        </AccordionTrigger>
        <AccordionPanel>Three members have not set up two-step sign-in.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  </Card>
</div>`},children:(0,z.jsx)(`div`,{className:`pv-desk`,children:(0,z.jsxs)(a,{style:{width:`min(100%, 560px)`},children:[(0,z.jsx)(l,{children:(0,z.jsx)(p,{children:e.workspace})}),(0,z.jsxs)(X,{variant:`lines`,multiple:!0,children:[(0,z.jsxs)(Z,{value:`members`,children:[(0,z.jsx)(Q,{leading:(0,z.jsx)(_,{icon:M}),trailing:(0,z.jsx)(C,{children:e.twelve}),children:e.members}),(0,z.jsx)($,{children:e.membersText})]}),(0,z.jsxs)(Z,{value:`payment`,children:[(0,z.jsx)(Q,{leading:(0,z.jsx)(_,{icon:P}),children:e.payment}),(0,z.jsx)($,{children:e.paymentText})]}),(0,z.jsxs)(Z,{value:`security`,children:[(0,z.jsx)(Q,{leading:(0,z.jsx)(_,{icon:ne}),trailing:(0,z.jsx)(C,{tone:`warning`,children:e.check}),children:e.security}),(0,z.jsx)($,{children:e.securityText})]})]})]})})})]})}export{ce as default,oe as meta};