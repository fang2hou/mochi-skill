import{$t as e,Ac as t,Ds as n,Ic as r,Lc as i,Ls as a,Ma as o,Os as s,Pc as c,Qr as l,Sa as u,Xa as d,Xs as f,Ys as p,Zr as m,Zs as h,ei as g,en as _,ho as v,ic as y,in as b,lc as x,nc as S,ni as C,nn as w,ps as T,qr as E,rc as D,rn as O,s as k,sc as A,tn as j,uc as M,xa as N}from"./index-tch2V-rW.js";import{t as ee}from"./users-CZQ2bgs-.js";/* empty css             */var P={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};P.node;var F=c(P),I={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};I.node;var L=c(I),R=i(r(),1),z=R.createContext(void 0);function B(){let e=R.useContext(z);if(e===void 0)throw Error(p(10));return e}var V=D(),H={value:()=>null},U=R.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,hiddenUntilFound:a,keepMounted:o,loopFocus:s,onValueChange:c,multiple:l=!1,orientation:d=`vertical`,value:f,defaultValue:p,style:m,...g}=e,_=p??M,v=R.useRef([]),[y,b]=u({controlled:f,default:_,name:`Accordion`,state:`value`}),x=h((e,t,n)=>{let r;r=l?t?[...y,e]:y.filter(t=>t!==e):y[0]===e?[]:[e],c?.(r,n),n.isCanceled||b(r)}),S=R.useMemo(()=>({value:y,disabled:i,orientation:d}),[y,i,d]),C=R.useMemo(()=>({disabled:i,handleValueChange:x,hiddenUntilFound:a??!1,keepMounted:o??!1,state:S,value:y}),[i,x,a,o,S,y]),w=A(`div`,e,{state:S,ref:t,props:g,stateAttributesMapping:H});return(0,V.jsx)(z.Provider,{value:C,children:(0,V.jsx)(N,{elementsRef:v,children:w})})}),W=R.createContext(void 0);function G(){let e=R.useContext(W);if(e===void 0)throw Error(p(9));return e}var K=`data-index`,q={..._,index:e=>({[K]:String(e)}),...a,value:()=>null},J=R.forwardRef(function(e,t){let{className:n,disabled:r=!1,onOpenChange:i,render:a,value:s,style:c,...l}=e,{ref:u,index:d}=o(),{disabled:f,handleValueChange:p,state:m,value:g}=B(),_=v(),y=s??_,x=r||f,S=g.includes(y),C=h((e,t)=>{i?.(e,t),t.isCanceled||p(y,e,t)}),T=b({open:S,onOpenChange:C,disabled:x}),E=R.useMemo(()=>({...m,hidden:!S&&!T.mounted,index:d,disabled:x,open:S}),[T.mounted,x,d,S,m]),D=v(),[O,k]=R.useState(),j=O===null?void 0:O??D,M=R.useMemo(()=>({defaultTriggerId:D,open:S,state:E,setTriggerId:k,triggerId:j}),[D,S,E,k,j]),N=A(`div`,e,{state:E,ref:[t,u],props:l,stateAttributesMapping:q});return(0,V.jsx)(w.Provider,{value:T,children:(0,V.jsx)(W.Provider,{value:M,children:N})})}),Y=R.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=G();return A(`h3`,e,{state:o,ref:t,props:a,stateAttributesMapping:q})}),te={...q,...j},ne=R.forwardRef(function(e,t){let{disabled:n,className:r,id:i,render:a,nativeButton:o=!0,style:c,...l}=e,{panelId:u,open:p,handleTrigger:m,disabled:h}=O(),g=n||h,{getButtonProps:_,buttonRef:v}=s({disabled:g,native:o}),{defaultTriggerId:y,state:b,setTriggerId:x}=G(),S=d({id:i||void 0,render:a},y)||void 0,C=S===y?void 0:S??null;f(()=>(x(e=>C===void 0?e===null?void 0:e:C),()=>{x(e=>e===C?null:e)}),[C,x]);let w={"aria-controls":p?u:void 0,"aria-expanded":p,id:S,onClick:m};return A(`button`,e,{state:{...b,disabled:g},ref:[t,v],props:[w,l,_],stateAttributesMapping:te})}),re=`--accordion-panel-height`,ie=`--accordion-panel-width`,ae=R.forwardRef(function(t,n){let{className:r,hiddenUntilFound:i,keepMounted:a,id:o,render:s,style:c,...l}=t,{hiddenUntilFound:u,keepMounted:d}=B(),{height:f,props:p,ref:m,shouldPreventOpenAnimation:h,shouldRender:g,transitionStatus:_,width:v}=e({externalRef:n,hiddenUntilFound:i??u,id:o,keepMounted:a??d}),{state:y,triggerId:b}=G(),S={...y,transitionStatus:_},C=x(c,S),w=A(`div`,{...t,style:void 0},{state:S,ref:m,props:[p,{"aria-labelledby":b,role:`region`,style:{[re]:f===void 0?`auto`:`${f}px`,[ie]:v===void 0?`auto`:`${v}px`}},l,C?{style:C}:void 0,h?{style:{animationName:`none`}}:void 0],stateAttributesMapping:q});return g?w:null});function X({variant:e=`surfaces`,className:t,...n}){return(0,V.jsx)(U,{className:y(`ui-accordion`,t),"data-variant":e,...n})}function Z({className:e,...t}){return(0,V.jsx)(J,{className:y(`ui-accordion__item`,e),...t})}function Q({leading:e,trailing:r,className:i,children:a,...o}){return(0,V.jsx)(Y,{className:`ui-accordion__header`,children:(0,V.jsxs)(ne,{className:y(`ui-accordion__trigger`,n,i),...o,children:[e,(0,V.jsx)(`span`,{className:`ui-accordion__label`,children:a}),r,(0,V.jsx)(`span`,{className:`ui-accordion__chevron`,children:(0,V.jsx)(T,{icon:t})})]})})}function $({className:e,children:t,...n}){return(0,V.jsx)(ae,{className:y(`ui-accordion__panel`,e),...n,children:(0,V.jsx)(`div`,{className:`ui-accordion__content`,children:t})})}var oe={title:{ja:`アコーディオン`,zh:`手风琴`,en:`Accordion`},group:`layout`,order:6},se=g({ja:{surfaces:`面で区切る`,surfacesNote:`開いても角の形は変わりません。開くのは一度に一つだけです。`,lines:`線で区切る`,linesNote:`カードの中に置き、いくつでも同時に開けます。`,q1:`招待したメンバーは何ができますか`,a1:`共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。`,q2:`支払い方法を変更できますか`,a2:`いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。`,q3:`退会するとデータはどうなりますか`,a3:`退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。`,reissue:`請求書の再発行`,soon:`準備中です。`,workspace:`ワークスペースの設定`,twelve:`12名`,members:`メンバー`,membersText:`管理者2名、編集者6名、閲覧者4名が参加しています。`,payment:`お支払い`,paymentText:`次回の請求は1月1日です。領収書は請求の翌日に届きます。`,check:`要確認`,security:`セキュリティ`,securityText:`二段階認証を設定していないメンバーが3名います。`},zh:{surfaces:`表面`,surfacesNote:`展开时圆角保持不变，一次只展开一项。`,lines:`分隔线`,linesNote:`放在卡片里，可以同时展开多项。`,q1:`受邀成员可以做什么`,a1:`可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。`,q2:`可以更改付款方式吗`,a2:`随时可以更改，新的付款方式从下次账单开始生效。`,q3:`注销后数据会怎样`,a3:`注销后 30 天内可以恢复，之后会删除所有数据。`,reissue:`重新开具账单`,soon:`即将提供。`,workspace:`工作区设置`,twelve:`12 人`,members:`成员`,membersText:`共有 2 名管理员、6 名编辑者、4 名查看者。`,payment:`付款`,paymentText:`下次账单日是 1 月 1 日，收据会在次日送达。`,check:`待确认`,security:`安全`,securityText:`有 3 名成员还没有设置两步验证。`},en:{surfaces:`On surfaces`,surfacesNote:`The corners hold as an item opens, and only one is open at a time.`,lines:`With lines`,linesNote:`For the inside of a card, with as many open as you like.`,q1:`What can invited members do`,a1:`They can read shared documents and comment on them. To let them edit, change their role in the list of members.`,q2:`Can I change how I pay`,a2:`At any time. The new method applies from the next bill.`,q3:`What happens to my data if I leave`,a3:`You can restore it for 30 days. After that, everything is deleted.`,reissue:`Reissuing an invoice`,soon:`Coming soon.`,workspace:`Workspace settings`,twelve:`12 people`,members:`Members`,membersText:`Two admins, six editors and four viewers.`,payment:`Payment`,paymentText:`The next bill is on 1 January. The receipt arrives a day later.`,check:`To check`,security:`Security`,securityText:`Three members have not set up two-step sign-in.`}});function ce(){let e=C(se),t=[[e.q1,e.a1],[e.q2,e.a2],[e.q3,e.a3]];return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(k,{title:e.surfaces,note:e.surfacesNote,code:{ja:`import {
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
</Accordion>`},children:(0,V.jsxs)(X,{defaultValue:[t[0][0]],style:{width:`min(100%, 560px)`},children:[t.map(([e,t])=>(0,V.jsxs)(Z,{value:e,children:[(0,V.jsx)(Q,{children:e}),(0,V.jsx)($,{children:t})]},e)),(0,V.jsxs)(Z,{value:`closed`,disabled:!0,children:[(0,V.jsx)(Q,{children:e.reissue}),(0,V.jsx)($,{children:e.soon})]})]})}),(0,V.jsx)(k,{title:e.lines,props:[`variant`,`multiple`],note:e.linesNote,code:{ja:`import { CreditCard, Shield, Users } from "lucide-react";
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
</div>`},children:(0,V.jsx)(`div`,{className:`pv-desk`,children:(0,V.jsxs)(E,{style:{width:`min(100%, 560px)`},children:[(0,V.jsx)(m,{children:(0,V.jsx)(l,{children:e.workspace})}),(0,V.jsxs)(X,{variant:`lines`,multiple:!0,children:[(0,V.jsxs)(Z,{value:`members`,children:[(0,V.jsx)(Q,{leading:(0,V.jsx)(T,{icon:ee}),trailing:(0,V.jsx)(S,{children:e.twelve}),children:e.members}),(0,V.jsx)($,{children:e.membersText})]}),(0,V.jsxs)(Z,{value:`payment`,children:[(0,V.jsx)(Q,{leading:(0,V.jsx)(T,{icon:F}),children:e.payment}),(0,V.jsx)($,{children:e.paymentText})]}),(0,V.jsxs)(Z,{value:`security`,children:[(0,V.jsx)(Q,{leading:(0,V.jsx)(T,{icon:L}),trailing:(0,V.jsx)(S,{tone:`warning`,children:e.check}),children:e.security}),(0,V.jsx)($,{children:e.securityText})]})]})]})})})]})}export{ce as default,oe as meta};