import{$t as e,Ac as t,Ds as n,Fc as r,Lc as i,Ls as a,Ma as o,Os as s,Qr as c,Qt as l,Rc as u,Sa as d,Xa as f,Xs as p,Ys as m,Zr as h,Zs as g,ei as _,en as v,ho as y,ic as b,lc as x,nc as S,ni as C,nn as w,ps as T,qr as E,rc as D,rn as O,s as k,sc as A,tn as ee,uc as j,xa as M}from"./index-B-A9dfol.js";import{t as N}from"./users-DTGxfBOH.js";/* empty css             */var P={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};P.node;var F=r(P),I={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};I.node;var te=r(I),L=u(i(),1),R=L.createContext(void 0);function z(){let e=L.useContext(R);if(e===void 0)throw Error(m(10));return e}var B=D(),ne={value:()=>null},re=L.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,hiddenUntilFound:a,keepMounted:o,loopFocus:s,onValueChange:c,multiple:l=!1,orientation:u=`vertical`,value:f,defaultValue:p,style:m,...h}=e,_=p??j,v=L.useRef([]),[y,b]=d({controlled:f,default:_,name:`Accordion`,state:`value`}),x=g((e,t,n)=>{let r;r=l?t?[...y,e]:y.filter(t=>t!==e):y[0]===e?[]:[e],c?.(r,n),n.isCanceled||b(r)}),S=L.useMemo(()=>({value:y,disabled:i,orientation:u}),[y,i,u]),C=L.useMemo(()=>({disabled:i,handleValueChange:x,hiddenUntilFound:a??!1,keepMounted:o??!1,state:S,value:y}),[i,x,a,o,S,y]),w=A(`div`,e,{state:S,ref:t,props:h,stateAttributesMapping:ne});return(0,B.jsx)(R.Provider,{value:C,children:(0,B.jsx)(M,{elementsRef:v,children:w})})}),V=L.createContext(void 0);function H(){let e=L.useContext(V);if(e===void 0)throw Error(m(9));return e}var U=`data-index`,W={...e,index:e=>({[U]:String(e)}),...a,value:()=>null},G=L.forwardRef(function(e,t){let{className:n,disabled:r=!1,onOpenChange:i,render:a,value:s,style:c,...l}=e,{ref:u,index:d}=o(),{disabled:f,handleValueChange:p,state:m,value:h}=z(),_=y(),v=s??_,b=r||f,x=h.includes(v),S=g((e,t)=>{i?.(e,t),t.isCanceled||p(v,e,t)}),C=O({open:x,onOpenChange:S,disabled:b}),w=L.useMemo(()=>({...m,hidden:!x&&!C.mounted,index:d,disabled:b,open:x}),[C.mounted,b,d,x,m]),T=y(),[E,D]=L.useState(),k=E===null?void 0:E??T,j=L.useMemo(()=>({defaultTriggerId:T,open:x,state:w,setTriggerId:D,triggerId:k}),[T,x,w,D,k]),M=A(`div`,e,{state:w,ref:[t,u],props:l,stateAttributesMapping:W});return(0,B.jsx)(ee.Provider,{value:C,children:(0,B.jsx)(V.Provider,{value:j,children:M})})}),K=L.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=H();return A(`h3`,e,{state:o,ref:t,props:a,stateAttributesMapping:W})}),q={...W,...v},J=L.forwardRef(function(e,t){let{disabled:n,className:r,id:i,render:a,nativeButton:o=!0,style:c,...l}=e,{panelId:u,open:d,handleTrigger:m,disabled:h}=w(),g=n||h,{getButtonProps:_,buttonRef:v}=s({disabled:g,native:o}),{defaultTriggerId:y,state:b,setTriggerId:x}=H(),S=f({id:i||void 0,render:a},y)||void 0,C=S===y?void 0:S??null;p(()=>(x(e=>C===void 0?e===null?void 0:e:C),()=>{x(e=>e===C?null:e)}),[C,x]);let T={"aria-controls":d?u:void 0,"aria-expanded":d,id:S,onClick:m};return A(`button`,e,{state:{...b,disabled:g},ref:[t,v],props:[T,l,_],stateAttributesMapping:q})}),Y=`--accordion-panel-height`,ie=`--accordion-panel-width`,ae=L.forwardRef(function(e,t){let{className:n,hiddenUntilFound:r,keepMounted:i,id:a,render:o,style:s,...c}=e,{hiddenUntilFound:u,keepMounted:d}=z(),{height:f,props:p,ref:m,shouldPreventOpenAnimation:h,shouldRender:g,transitionStatus:_,width:v}=l({externalRef:t,hiddenUntilFound:r??u,id:a,keepMounted:i??d}),{state:y,triggerId:b}=H(),S={...y,transitionStatus:_},C=x(s,S),w=A(`div`,{...e,style:void 0},{state:S,ref:m,props:[p,{"aria-labelledby":b,role:`region`,style:{[Y]:f===void 0?`auto`:`${f}px`,[ie]:v===void 0?`auto`:`${v}px`}},c,C?{style:C}:void 0,h?{style:{animationName:`none`}}:void 0],stateAttributesMapping:W});return g?w:null});function X({variant:e=`surfaces`,className:t,...n}){return(0,B.jsx)(re,{className:b(`ui-accordion`,t),"data-variant":e,...n})}function Z({className:e,...t}){return(0,B.jsx)(G,{className:b(`ui-accordion__item`,e),...t})}function Q({leading:e,trailing:r,className:i,children:a,...o}){return(0,B.jsx)(K,{className:`ui-accordion__header`,children:(0,B.jsxs)(J,{className:b(`ui-accordion__trigger`,n,i),...o,children:[e,(0,B.jsx)(`span`,{className:`ui-accordion__label`,children:a}),r,(0,B.jsx)(`span`,{className:`ui-accordion__chevron`,children:(0,B.jsx)(T,{icon:t})})]})})}function $({className:e,children:t,...n}){return(0,B.jsx)(ae,{className:b(`ui-accordion__panel`,e),...n,children:(0,B.jsx)(`div`,{className:`ui-accordion__content`,children:t})})}var oe={title:{ja:`アコーディオン`,zh:`手风琴`,en:`Accordion`},group:`layout`,order:6},se=_({ja:{surfaces:`面で区切る`,surfacesNote:`開いても角の形は変わりません。開くのは一度に一つだけです。`,lines:`線で区切る`,linesNote:`カードの中に置き、いくつでも同時に開けます。`,q1:`招待したメンバーは何ができますか`,a1:`共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。`,q2:`支払い方法を変更できますか`,a2:`いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。`,q3:`退会するとデータはどうなりますか`,a3:`退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。`,reissue:`請求書の再発行`,soon:`準備中です。`,workspace:`ワークスペースの設定`,twelve:`12名`,members:`メンバー`,membersText:`管理者2名、編集者6名、閲覧者4名が参加しています。`,payment:`お支払い`,paymentText:`次回の請求は1月1日です。領収書は請求の翌日に届きます。`,check:`要確認`,security:`セキュリティ`,securityText:`二段階認証を設定していないメンバーが3名います。`},zh:{surfaces:`表面`,surfacesNote:`展开时圆角保持不变，一次只展开一项。`,lines:`分隔线`,linesNote:`放在卡片里，可以同时展开多项。`,q1:`受邀成员可以做什么`,a1:`可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。`,q2:`可以更改付款方式吗`,a2:`随时可以更改，新的付款方式从下次账单开始生效。`,q3:`注销后数据会怎样`,a3:`注销后 30 天内可以恢复，之后会删除所有数据。`,reissue:`重新开具账单`,soon:`即将提供。`,workspace:`工作区设置`,twelve:`12 人`,members:`成员`,membersText:`共有 2 名管理员、6 名编辑者、4 名查看者。`,payment:`付款`,paymentText:`下次账单日是 1 月 1 日，收据会在次日送达。`,check:`待确认`,security:`安全`,securityText:`有 3 名成员还没有设置两步验证。`},en:{surfaces:`On surfaces`,surfacesNote:`The corners hold as an item opens, and only one is open at a time.`,lines:`With lines`,linesNote:`For the inside of a card, with as many open as you like.`,q1:`What can invited members do`,a1:`They can read shared documents and comment on them. To let them edit, change their role in the list of members.`,q2:`Can I change how I pay`,a2:`At any time. The new method applies from the next bill.`,q3:`What happens to my data if I leave`,a3:`You can restore it for 30 days. After that, everything is deleted.`,reissue:`Reissuing an invoice`,soon:`Coming soon.`,workspace:`Workspace settings`,twelve:`12 people`,members:`Members`,membersText:`Two admins, six editors and four viewers.`,payment:`Payment`,paymentText:`The next bill is on 1 January. The receipt arrives a day later.`,check:`To check`,security:`Security`,securityText:`Three members have not set up two-step sign-in.`}});function ce(){let e=C(se),t=[[e.q1,e.a1],[e.q2,e.a2],[e.q3,e.a3]];return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(k,{title:e.surfaces,note:e.surfacesNote,code:{ja:`import {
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
</Accordion>`},children:(0,B.jsxs)(X,{defaultValue:[t[0][0]],style:{width:`min(100%, 560px)`},children:[t.map(([e,t])=>(0,B.jsxs)(Z,{value:e,children:[(0,B.jsx)(Q,{children:e}),(0,B.jsx)($,{children:t})]},e)),(0,B.jsxs)(Z,{value:`closed`,disabled:!0,children:[(0,B.jsx)(Q,{children:e.reissue}),(0,B.jsx)($,{children:e.soon})]})]})}),(0,B.jsx)(k,{title:e.lines,props:[`variant`,`multiple`],note:e.linesNote,code:{ja:`import { CreditCard, Shield, Users } from "lucide-react";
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
</div>`},children:(0,B.jsx)(`div`,{className:`pv-desk`,children:(0,B.jsxs)(E,{style:{width:`min(100%, 560px)`},children:[(0,B.jsx)(h,{children:(0,B.jsx)(c,{children:e.workspace})}),(0,B.jsxs)(X,{variant:`lines`,multiple:!0,children:[(0,B.jsxs)(Z,{value:`members`,children:[(0,B.jsx)(Q,{leading:(0,B.jsx)(T,{icon:N}),trailing:(0,B.jsx)(S,{children:e.twelve}),children:e.members}),(0,B.jsx)($,{children:e.membersText})]}),(0,B.jsxs)(Z,{value:`payment`,children:[(0,B.jsx)(Q,{leading:(0,B.jsx)(T,{icon:F}),children:e.payment}),(0,B.jsx)($,{children:e.paymentText})]}),(0,B.jsxs)(Z,{value:`security`,children:[(0,B.jsx)(Q,{leading:(0,B.jsx)(T,{icon:te}),trailing:(0,B.jsx)(S,{tone:`warning`,children:e.check}),children:e.security}),(0,B.jsx)($,{children:e.securityText})]})]})]})})})]})}export{ce as default,oe as meta};