import{$r as e,Cr as t,Da as n,Fs as r,Gc as i,Kc as a,Lc as o,Oa as s,Ps as c,Ra as l,Sr as u,Tr as d,Uc as f,Ws as p,_c as m,br as h,ci as g,dc as _,gc as v,ic as y,ii as b,lc as x,mc as S,mr as C,nc as w,no as T,oi as E,rc as D,ri as O,uc as k,wr as A,xo as j,xr as M,ys as N}from"./index-D9v0Er-k.js";import{t as ee}from"./users-xdr2poun.js";/* empty css             */var P={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};P.node;var F=f(P),I={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};I.node;var L=f(I),R=a(i(),1),z=R.createContext(void 0);function B(){let e=R.useContext(z);if(e===void 0)throw Error(w(10));return e}var V=k(),H={value:()=>null},U=R.forwardRef(function(e,t){let{render:r,className:i,disabled:a=!1,hiddenUntilFound:o,keepMounted:c,loopFocus:l,onValueChange:u,multiple:d=!1,orientation:f=`vertical`,value:p,defaultValue:h,style:g,..._}=e,v=h??m,b=R.useRef([]),[x,C]=s({controlled:p,default:v,name:`Accordion`,state:`value`}),w=y((e,t,n)=>{let r;r=d?t?[...x,e]:x.filter(t=>t!==e):x[0]===e?[]:[e],u?.(r,n),n.isCanceled||C(r)}),T=R.useMemo(()=>({value:x,disabled:a,orientation:f}),[x,a,f]),E=R.useMemo(()=>({disabled:a,handleValueChange:w,hiddenUntilFound:o??!1,keepMounted:c??!1,state:T,value:x}),[a,w,o,c,T,x]),D=S(`div`,e,{state:T,ref:t,props:_,stateAttributesMapping:H});return(0,V.jsx)(z.Provider,{value:E,children:(0,V.jsx)(n,{elementsRef:b,children:D})})}),W=R.createContext(void 0);function G(){let e=R.useContext(W);if(e===void 0)throw Error(w(9));return e}var K=`data-index`,q={...M,index:e=>({[K]:String(e)}),...p,value:()=>null},J=R.forwardRef(function(e,n){let{className:r,disabled:i=!1,onOpenChange:a,render:o,value:s,style:c,...u}=e,{ref:f,index:p}=l(),{disabled:m,handleValueChange:h,state:g,value:_}=B(),v=j(),b=s??v,x=i||m,C=_.includes(b),w=y((e,t)=>{a?.(e,t),t.isCanceled||h(b,e,t)}),T=d({open:C,onOpenChange:w,disabled:x}),E=R.useMemo(()=>({...g,hidden:!C&&!T.mounted,index:p,disabled:x,open:C}),[T.mounted,x,p,C,g]),D=j(),[O,k]=R.useState(),A=O===null?void 0:O??D,M=R.useMemo(()=>({defaultTriggerId:D,open:C,state:E,setTriggerId:k,triggerId:A}),[D,C,E,k,A]),N=S(`div`,e,{state:E,ref:[n,f],props:u,stateAttributesMapping:q});return(0,V.jsx)(t.Provider,{value:T,children:(0,V.jsx)(W.Provider,{value:M,children:N})})}),Y=R.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=G();return S(`h3`,e,{state:o,ref:t,props:a,stateAttributesMapping:q})}),te={...q,...u},ne=R.forwardRef(function(e,t){let{disabled:n,className:i,id:a,render:o,nativeButton:s=!0,style:c,...l}=e,{panelId:u,open:d,handleTrigger:f,disabled:p}=A(),m=n||p,{getButtonProps:h,buttonRef:g}=r({disabled:m,native:s}),{defaultTriggerId:_,state:v,setTriggerId:y}=G(),b=T({id:a||void 0,render:o},_)||void 0,x=b===_?void 0:b??null;D(()=>(y(e=>x===void 0?e===null?void 0:e:x),()=>{y(e=>e===x?null:e)}),[x,y]);let C={"aria-controls":d?u:void 0,"aria-expanded":d,id:b,onClick:f};return S(`button`,e,{state:{...v,disabled:m},ref:[t,g],props:[C,l,h],stateAttributesMapping:te})}),re=`--accordion-panel-height`,ie=`--accordion-panel-width`,ae=R.forwardRef(function(e,t){let{className:n,hiddenUntilFound:r,keepMounted:i,id:a,render:o,style:s,...c}=e,{hiddenUntilFound:l,keepMounted:u}=B(),{height:d,props:f,ref:p,shouldPreventOpenAnimation:m,shouldRender:g,transitionStatus:_,width:y}=h({externalRef:t,hiddenUntilFound:r??l,id:a,keepMounted:i??u}),{state:b,triggerId:x}=G(),C={...b,transitionStatus:_},w=v(s,C),T=S(`div`,{...e,style:void 0},{state:C,ref:p,props:[f,{"aria-labelledby":x,role:`region`,style:{[re]:d===void 0?`auto`:`${d}px`,[ie]:y===void 0?`auto`:`${y}px`}},c,w?{style:w}:void 0,m?{style:{animationName:`none`}}:void 0],stateAttributesMapping:q});return g?T:null});function X({variant:e=`surfaces`,className:t,...n}){return(0,V.jsx)(U,{className:_(`ui-accordion`,t),"data-variant":e,...n})}function Z({className:e,...t}){return(0,V.jsx)(J,{className:_(`ui-accordion__item`,e),...t})}function Q({leading:e,trailing:t,className:n,children:r,...i}){return(0,V.jsx)(Y,{className:`ui-accordion__header`,children:(0,V.jsxs)(ne,{className:_(`ui-accordion__trigger`,c,n),...i,children:[e,(0,V.jsx)(`span`,{className:`ui-accordion__label`,children:r}),t,(0,V.jsx)(`span`,{className:`ui-accordion__chevron`,children:(0,V.jsx)(N,{icon:o})})]})})}function $({className:e,children:t,...n}){return(0,V.jsx)(ae,{className:_(`ui-accordion__panel`,e),...n,children:(0,V.jsx)(`div`,{className:`ui-accordion__content`,children:t})})}var oe={title:{ja:`アコーディオン`,zh:`手风琴`,en:`Accordion`},group:`layout`,order:6},se=E({ja:{surfaces:`面で区切る`,surfacesNote:`開いても角の形は変わりません。開くのは一度に一つだけです。`,lines:`線で区切る`,linesNote:`カードの中に置き、いくつでも同時に開けます。`,q1:`招待したメンバーは何ができますか`,a1:`共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。`,q2:`支払い方法を変更できますか`,a2:`いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。`,q3:`退会するとデータはどうなりますか`,a3:`退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。`,reissue:`請求書の再発行`,soon:`準備中です。`,workspace:`ワークスペースの設定`,twelve:`12名`,members:`メンバー`,membersText:`管理者2名、編集者6名、閲覧者4名が参加しています。`,payment:`お支払い`,paymentText:`次回の請求は1月1日です。領収書は請求の翌日に届きます。`,check:`要確認`,security:`セキュリティ`,securityText:`二段階認証を設定していないメンバーが3名います。`},zh:{surfaces:`表面`,surfacesNote:`展开时圆角保持不变，一次只展开一项。`,lines:`分隔线`,linesNote:`放在卡片里，可以同时展开多项。`,q1:`受邀成员可以做什么`,a1:`可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。`,q2:`可以更改付款方式吗`,a2:`随时可以更改，新的付款方式从下次账单开始生效。`,q3:`注销后数据会怎样`,a3:`注销后 30 天内可以恢复，之后会删除所有数据。`,reissue:`重新开具账单`,soon:`即将提供。`,workspace:`工作区设置`,twelve:`12 人`,members:`成员`,membersText:`共有 2 名管理员、6 名编辑者、4 名查看者。`,payment:`付款`,paymentText:`下次账单日是 1 月 1 日，收据会在次日送达。`,check:`待确认`,security:`安全`,securityText:`有 3 名成员还没有设置两步验证。`},en:{surfaces:`On surfaces`,surfacesNote:`The corners hold as an item opens, and only one is open at a time.`,lines:`With lines`,linesNote:`For the inside of a card, with as many open as you like.`,q1:`What can invited members do`,a1:`They can read shared documents and comment on them. To let them edit, change their role in the list of members.`,q2:`Can I change how I pay`,a2:`At any time. The new method applies from the next bill.`,q3:`What happens to my data if I leave`,a3:`You can restore it for 30 days. After that, everything is deleted.`,reissue:`Reissuing an invoice`,soon:`Coming soon.`,workspace:`Workspace settings`,twelve:`12 people`,members:`Members`,membersText:`Two admins, six editors and four viewers.`,payment:`Payment`,paymentText:`The next bill is on 1 January. The receipt arrives a day later.`,check:`To check`,security:`Security`,securityText:`Three members have not set up two-step sign-in.`}});function ce(){let t=g(se),n=[[t.q1,t.a1],[t.q2,t.a2],[t.q3,t.a3]];return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(C,{title:t.surfaces,note:t.surfacesNote,code:{ja:`import {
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
</Accordion>`},children:(0,V.jsxs)(X,{defaultValue:[n[0][0]],style:{width:`min(100%, 560px)`},children:[n.map(([e,t])=>(0,V.jsxs)(Z,{value:e,children:[(0,V.jsx)(Q,{children:e}),(0,V.jsx)($,{children:t})]},e)),(0,V.jsxs)(Z,{value:`closed`,disabled:!0,children:[(0,V.jsx)(Q,{children:t.reissue}),(0,V.jsx)($,{children:t.soon})]})]})}),(0,V.jsx)(C,{title:t.lines,props:[`variant`,`multiple`],note:t.linesNote,code:{ja:`import { CreditCard, Shield, Users } from "lucide-react";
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
</div>`},children:(0,V.jsx)(`div`,{className:`pv-desk`,children:(0,V.jsxs)(e,{style:{width:`min(100%, 560px)`},children:[(0,V.jsx)(O,{children:(0,V.jsx)(b,{children:t.workspace})}),(0,V.jsxs)(X,{variant:`lines`,multiple:!0,children:[(0,V.jsxs)(Z,{value:`members`,children:[(0,V.jsx)(Q,{leading:(0,V.jsx)(N,{icon:ee}),trailing:(0,V.jsx)(x,{children:t.twelve}),children:t.members}),(0,V.jsx)($,{children:t.membersText})]}),(0,V.jsxs)(Z,{value:`payment`,children:[(0,V.jsx)(Q,{leading:(0,V.jsx)(N,{icon:F}),children:t.payment}),(0,V.jsx)($,{children:t.paymentText})]}),(0,V.jsxs)(Z,{value:`security`,children:[(0,V.jsx)(Q,{leading:(0,V.jsx)(N,{icon:L}),trailing:(0,V.jsx)(x,{tone:`warning`,children:t.check}),children:t.security}),(0,V.jsx)($,{children:t.securityText})]})]})]})})})]})}export{ce as default,oe as meta};