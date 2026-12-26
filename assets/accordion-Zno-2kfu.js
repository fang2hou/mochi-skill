import{$r as e,$s as t,$t as n,As as r,Bs as i,Ca as a,Hc as o,Nc as s,Pa as c,Qa as l,Qs as u,Qt as d,Vc as f,Yr as p,_o as m,ac as h,ec as g,ei as _,en as v,fc as y,hs as b,ii as x,js as S,ni as C,nn as w,oc as T,pc as E,rn as ee,s as D,sc as O,tn as k,uc as A,wa as j,zc as M}from"./index-DhEqkKWZ.js";import{t as te}from"./users-D7VM4iVT.js";/* empty css             */var N={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};N.node;var P=M(N),F={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};F.node;var I=M(F),L=o(f(),1),R=L.createContext(void 0);function z(){let e=L.useContext(R);if(e===void 0)throw Error(u(10));return e}var B=T(),V={value:()=>null},H=L.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,hiddenUntilFound:o,keepMounted:s,loopFocus:c,onValueChange:l,multiple:u=!1,orientation:d=`vertical`,value:f,defaultValue:p,style:m,...h}=e,_=p??E,v=L.useRef([]),[y,b]=j({controlled:f,default:_,name:`Accordion`,state:`value`}),x=g((e,t,n)=>{let r;r=u?t?[...y,e]:y.filter(t=>t!==e):y[0]===e?[]:[e],l?.(r,n),n.isCanceled||b(r)}),S=L.useMemo(()=>({value:y,disabled:i,orientation:d}),[y,i,d]),C=L.useMemo(()=>({disabled:i,handleValueChange:x,hiddenUntilFound:o??!1,keepMounted:s??!1,state:S,value:y}),[i,x,o,s,S,y]),w=A(`div`,e,{state:S,ref:t,props:h,stateAttributesMapping:V});return(0,B.jsx)(R.Provider,{value:C,children:(0,B.jsx)(a,{elementsRef:v,children:w})})}),U=L.createContext(void 0);function W(){let e=L.useContext(U);if(e===void 0)throw Error(u(9));return e}var G=`data-index`,K={...n,index:e=>({[G]:String(e)}),...i,value:()=>null},q=L.forwardRef(function(e,t){let{className:n,disabled:r=!1,onOpenChange:i,render:a,value:o,style:s,...l}=e,{ref:u,index:d}=c(),{disabled:f,handleValueChange:p,state:h,value:_}=z(),v=m(),y=o??v,b=r||f,x=_.includes(y),S=g((e,t)=>{i?.(e,t),t.isCanceled||p(y,e,t)}),C=ee({open:x,onOpenChange:S,disabled:b}),w=L.useMemo(()=>({...h,hidden:!x&&!C.mounted,index:d,disabled:b,open:x}),[C.mounted,b,d,x,h]),T=m(),[E,D]=L.useState(),O=E===null?void 0:E??T,j=L.useMemo(()=>({defaultTriggerId:T,open:x,state:w,setTriggerId:D,triggerId:O}),[T,x,w,D,O]),M=A(`div`,e,{state:w,ref:[t,u],props:l,stateAttributesMapping:K});return(0,B.jsx)(k.Provider,{value:C,children:(0,B.jsx)(U.Provider,{value:j,children:M})})}),J=L.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=W();return A(`h3`,e,{state:o,ref:t,props:a,stateAttributesMapping:K})}),Y={...K,...v},ne=L.forwardRef(function(e,n){let{disabled:r,className:i,id:a,render:o,nativeButton:s=!0,style:c,...u}=e,{panelId:d,open:f,handleTrigger:p,disabled:m}=w(),h=r||m,{getButtonProps:g,buttonRef:_}=S({disabled:h,native:s}),{defaultTriggerId:v,state:y,setTriggerId:b}=W(),x=l({id:a||void 0,render:o},v)||void 0,C=x===v?void 0:x??null;t(()=>(b(e=>C===void 0?e===null?void 0:e:C),()=>{b(e=>e===C?null:e)}),[C,b]);let T={"aria-controls":f?d:void 0,"aria-expanded":f,id:x,onClick:p};return A(`button`,e,{state:{...y,disabled:h},ref:[n,_],props:[T,u,g],stateAttributesMapping:Y})}),re=`--accordion-panel-height`,ie=`--accordion-panel-width`,ae=L.forwardRef(function(e,t){let{className:n,hiddenUntilFound:r,keepMounted:i,id:a,render:o,style:s,...c}=e,{hiddenUntilFound:l,keepMounted:u}=z(),{height:f,props:p,ref:m,shouldPreventOpenAnimation:h,shouldRender:g,transitionStatus:_,width:v}=d({externalRef:t,hiddenUntilFound:r??l,id:a,keepMounted:i??u}),{state:b,triggerId:x}=W(),S={...b,transitionStatus:_},C=y(s,S),w=A(`div`,{...e,style:void 0},{state:S,ref:m,props:[p,{"aria-labelledby":x,role:`region`,style:{[re]:f===void 0?`auto`:`${f}px`,[ie]:v===void 0?`auto`:`${v}px`}},c,C?{style:C}:void 0,h?{style:{animationName:`none`}}:void 0],stateAttributesMapping:K});return g?w:null});function X({variant:e=`surfaces`,className:t,...n}){return(0,B.jsx)(H,{className:O(`ui-accordion`,t),"data-variant":e,...n})}function Z({className:e,...t}){return(0,B.jsx)(q,{className:O(`ui-accordion__item`,e),...t})}function Q({leading:e,trailing:t,className:n,children:i,...a}){return(0,B.jsx)(J,{className:`ui-accordion__header`,children:(0,B.jsxs)(ne,{className:O(`ui-accordion__trigger`,r,n),...a,children:[e,(0,B.jsx)(`span`,{className:`ui-accordion__label`,children:i}),t,(0,B.jsx)(`span`,{className:`ui-accordion__chevron`,children:(0,B.jsx)(b,{icon:s})})]})})}function $({className:e,children:t,...n}){return(0,B.jsx)(ae,{className:O(`ui-accordion__panel`,e),...n,children:(0,B.jsx)(`div`,{className:`ui-accordion__content`,children:t})})}var oe={title:{ja:`アコーディオン`,zh:`手风琴`,en:`Accordion`},group:`layout`,order:6},se=C({ja:{surfaces:`面で区切る`,surfacesNote:`開いても角の形は変わりません。開くのは一度に一つだけです。`,lines:`線で区切る`,linesNote:`カードの中に置き、いくつでも同時に開けます。`,q1:`招待したメンバーは何ができますか`,a1:`共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。`,q2:`支払い方法を変更できますか`,a2:`いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。`,q3:`退会するとデータはどうなりますか`,a3:`退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。`,reissue:`請求書の再発行`,soon:`準備中です。`,workspace:`ワークスペースの設定`,twelve:`12名`,members:`メンバー`,membersText:`管理者2名、編集者6名、閲覧者4名が参加しています。`,payment:`お支払い`,paymentText:`次回の請求は1月1日です。領収書は請求の翌日に届きます。`,check:`要確認`,security:`セキュリティ`,securityText:`二段階認証を設定していないメンバーが3名います。`},zh:{surfaces:`表面`,surfacesNote:`展开时圆角保持不变，一次只展开一项。`,lines:`分隔线`,linesNote:`放在卡片里，可以同时展开多项。`,q1:`受邀成员可以做什么`,a1:`可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。`,q2:`可以更改付款方式吗`,a2:`随时可以更改，新的付款方式从下次账单开始生效。`,q3:`注销后数据会怎样`,a3:`注销后 30 天内可以恢复，之后会删除所有数据。`,reissue:`重新开具账单`,soon:`即将提供。`,workspace:`工作区设置`,twelve:`12 人`,members:`成员`,membersText:`共有 2 名管理员、6 名编辑者、4 名查看者。`,payment:`付款`,paymentText:`下次账单日是 1 月 1 日，收据会在次日送达。`,check:`待确认`,security:`安全`,securityText:`有 3 名成员还没有设置两步验证。`},en:{surfaces:`On surfaces`,surfacesNote:`The corners hold as an item opens, and only one is open at a time.`,lines:`With lines`,linesNote:`For the inside of a card, with as many open as you like.`,q1:`What can invited members do`,a1:`They can read shared documents and comment on them. To let them edit, change their role in the list of members.`,q2:`Can I change how I pay`,a2:`At any time. The new method applies from the next bill.`,q3:`What happens to my data if I leave`,a3:`You can restore it for 30 days. After that, everything is deleted.`,reissue:`Reissuing an invoice`,soon:`Coming soon.`,workspace:`Workspace settings`,twelve:`12 people`,members:`Members`,membersText:`Two admins, six editors and four viewers.`,payment:`Payment`,paymentText:`The next bill is on 1 January. The receipt arrives a day later.`,check:`To check`,security:`Security`,securityText:`Three members have not set up two-step sign-in.`}});function ce(){let t=x(se),n=[[t.q1,t.a1],[t.q2,t.a2],[t.q3,t.a3]];return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(D,{title:t.surfaces,note:t.surfacesNote,code:{ja:`import {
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
</Accordion>`},children:(0,B.jsxs)(X,{defaultValue:[n[0][0]],style:{width:`min(100%, 560px)`},children:[n.map(([e,t])=>(0,B.jsxs)(Z,{value:e,children:[(0,B.jsx)(Q,{children:e}),(0,B.jsx)($,{children:t})]},e)),(0,B.jsxs)(Z,{value:`closed`,disabled:!0,children:[(0,B.jsx)(Q,{children:t.reissue}),(0,B.jsx)($,{children:t.soon})]})]})}),(0,B.jsx)(D,{title:t.lines,props:[`variant`,`multiple`],note:t.linesNote,code:{ja:`import { CreditCard, Shield, Users } from "lucide-react";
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
</div>`},children:(0,B.jsx)(`div`,{className:`pv-desk`,children:(0,B.jsxs)(p,{style:{width:`min(100%, 560px)`},children:[(0,B.jsx)(e,{children:(0,B.jsx)(_,{children:t.workspace})}),(0,B.jsxs)(X,{variant:`lines`,multiple:!0,children:[(0,B.jsxs)(Z,{value:`members`,children:[(0,B.jsx)(Q,{leading:(0,B.jsx)(b,{icon:te}),trailing:(0,B.jsx)(h,{children:t.twelve}),children:t.members}),(0,B.jsx)($,{children:t.membersText})]}),(0,B.jsxs)(Z,{value:`payment`,children:[(0,B.jsx)(Q,{leading:(0,B.jsx)(b,{icon:P}),children:t.payment}),(0,B.jsx)($,{children:t.paymentText})]}),(0,B.jsxs)(Z,{value:`security`,children:[(0,B.jsx)(Q,{leading:(0,B.jsx)(b,{icon:I}),trailing:(0,B.jsx)(h,{tone:`warning`,children:t.check}),children:t.security}),(0,B.jsx)($,{children:t.securityText})]})]})]})})})]})}export{ce as default,oe as meta};