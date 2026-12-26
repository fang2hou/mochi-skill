import{$s as e,$t as t,Ac as n,Cs as r,Da as i,Ec as a,Ga as o,Gs as s,Hr as c,Kr as l,Ks as u,Mc as d,Nc as f,Ns as p,Qs as m,Qt as h,Xt as g,Yr as _,Yt as v,Zr as y,Zt as b,_a as x,ac as S,cs as C,ec as w,en as T,ga as E,oc as D,qr as O,qs as k,rc as A,s as j,uo as M,ws as N}from"./index-BK9kha4O.js";import{t as P}from"./users-CJE5PA_N.js";/* empty css             */var F={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};F.node;var I=n(F),L={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};L.node;var R=n(L),z=f(d(),1),B=z.createContext(void 0);function V(){let e=z.useContext(B);if(e===void 0)throw Error(s(10));return e}var H=e(),U={value:()=>null},W=z.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,hiddenUntilFound:a,keepMounted:o,loopFocus:s,onValueChange:c,multiple:l=!1,orientation:u=`vertical`,value:d,defaultValue:f,style:p,...m}=e,h=f??D,g=z.useRef([]),[_,v]=x({controlled:d,default:h,name:`Accordion`,state:`value`}),y=k((e,t,n)=>{let r;r=l?t?[..._,e]:_.filter(t=>t!==e):_[0]===e?[]:[e],c?.(r,n),n.isCanceled||v(r)}),b=z.useMemo(()=>({value:_,disabled:i,orientation:u}),[_,i,u]),S=z.useMemo(()=>({disabled:i,handleValueChange:y,hiddenUntilFound:a??!1,keepMounted:o??!1,state:b,value:_}),[i,y,a,o,b,_]),C=A(`div`,e,{state:b,ref:t,props:m,stateAttributesMapping:U});return(0,H.jsx)(B.Provider,{value:S,children:(0,H.jsx)(E,{elementsRef:g,children:C})})}),G=z.createContext(void 0);function K(){let e=z.useContext(G);if(e===void 0)throw Error(s(9));return e}var q=`data-index`,J={...g,index:e=>({[q]:String(e)}),...p,value:()=>null},Y=z.forwardRef(function(e,t){let{className:n,disabled:r=!1,onOpenChange:a,render:o,value:s,style:c,...l}=e,{ref:u,index:d}=i(),{disabled:f,handleValueChange:p,state:m,value:g}=V(),_=M(),v=s??_,y=r||f,b=g.includes(v),x=k((e,t)=>{a?.(e,t),t.isCanceled||p(v,e,t)}),S=T({open:b,onOpenChange:x,disabled:y}),C=z.useMemo(()=>({...m,hidden:!b&&!S.mounted,index:d,disabled:y,open:b}),[S.mounted,y,d,b,m]),w=M(),[E,D]=z.useState(),O=E===null?void 0:E??w,j=z.useMemo(()=>({defaultTriggerId:w,open:b,state:C,setTriggerId:D,triggerId:O}),[w,b,C,D,O]),N=A(`div`,e,{state:C,ref:[t,u],props:l,stateAttributesMapping:J});return(0,H.jsx)(h.Provider,{value:S,children:(0,H.jsx)(G.Provider,{value:j,children:N})})}),ee=z.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=K();return A(`h3`,e,{state:o,ref:t,props:a,stateAttributesMapping:J})}),te={...J,...b},ne=z.forwardRef(function(e,n){let{disabled:r,className:i,id:a,render:s,nativeButton:c=!0,style:l,...d}=e,{panelId:f,open:p,handleTrigger:m,disabled:h}=t(),g=r||h,{getButtonProps:_,buttonRef:v}=N({disabled:g,native:c}),{defaultTriggerId:y,state:b,setTriggerId:x}=K(),S=o({id:a||void 0,render:s},y)||void 0,C=S===y?void 0:S??null;u(()=>(x(e=>C===void 0?e===null?void 0:e:C),()=>{x(e=>e===C?null:e)}),[C,x]);let w={"aria-controls":p?f:void 0,"aria-expanded":p,id:S,onClick:m};return A(`button`,e,{state:{...b,disabled:g},ref:[n,v],props:[w,d,_],stateAttributesMapping:te})}),re=`--accordion-panel-height`,ie=`--accordion-panel-width`,ae=z.forwardRef(function(e,t){let{className:n,hiddenUntilFound:r,keepMounted:i,id:a,render:o,style:s,...c}=e,{hiddenUntilFound:l,keepMounted:u}=V(),{height:d,props:f,ref:p,shouldPreventOpenAnimation:m,shouldRender:h,transitionStatus:g,width:_}=v({externalRef:t,hiddenUntilFound:r??l,id:a,keepMounted:i??u}),{state:y,triggerId:b}=K(),x={...y,transitionStatus:g},C=S(s,x),w=A(`div`,{...e,style:void 0},{state:x,ref:p,props:[f,{"aria-labelledby":b,role:`region`,style:{[re]:d===void 0?`auto`:`${d}px`,[ie]:_===void 0?`auto`:`${_}px`}},c,C?{style:C}:void 0,m?{style:{animationName:`none`}}:void 0],stateAttributesMapping:J});return h?w:null});function X({variant:e=`surfaces`,className:t,...n}){return(0,H.jsx)(W,{className:w(`ui-accordion`,t),"data-variant":e,...n})}function Z({className:e,...t}){return(0,H.jsx)(Y,{className:w(`ui-accordion__item`,e),...t})}function Q({leading:e,trailing:t,className:n,children:i,...o}){return(0,H.jsx)(ee,{className:`ui-accordion__header`,children:(0,H.jsxs)(ne,{className:w(`ui-accordion__trigger`,r,n),...o,children:[e,(0,H.jsx)(`span`,{className:`ui-accordion__label`,children:i}),t,(0,H.jsx)(`span`,{className:`ui-accordion__chevron`,children:(0,H.jsx)(C,{icon:a})})]})})}function $({className:e,children:t,...n}){return(0,H.jsx)(ae,{className:w(`ui-accordion__panel`,e),...n,children:(0,H.jsx)(`div`,{className:`ui-accordion__content`,children:t})})}var oe={title:{ja:`アコーディオン`,zh:`手风琴`,en:`Accordion`},group:`layout`,order:6},se=_({ja:{surfaces:`面で区切る`,surfacesNote:`開いても角の形は変わりません。開くのは一度に一つだけです。`,lines:`線で区切る`,linesNote:`カードの中に置き、いくつでも同時に開けます。`,q1:`招待したメンバーは何ができますか`,a1:`共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。`,q2:`支払い方法を変更できますか`,a2:`いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。`,q3:`退会するとデータはどうなりますか`,a3:`退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。`,reissue:`請求書の再発行`,soon:`準備中です。`,workspace:`ワークスペースの設定`,twelve:`12名`,members:`メンバー`,membersText:`管理者2名、編集者6名、閲覧者4名が参加しています。`,payment:`お支払い`,paymentText:`次回の請求は1月1日です。領収書は請求の翌日に届きます。`,check:`要確認`,security:`セキュリティ`,securityText:`二段階認証を設定していないメンバーが3名います。`},zh:{surfaces:`表面`,surfacesNote:`展开时圆角保持不变，一次只展开一项。`,lines:`分隔线`,linesNote:`放在卡片里，可以同时展开多项。`,q1:`受邀成员可以做什么`,a1:`可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。`,q2:`可以更改付款方式吗`,a2:`随时可以更改，新的付款方式从下次账单开始生效。`,q3:`注销后数据会怎样`,a3:`注销后 30 天内可以恢复，之后会删除所有数据。`,reissue:`重新开具账单`,soon:`即将提供。`,workspace:`工作区设置`,twelve:`12 人`,members:`成员`,membersText:`共有 2 名管理员、6 名编辑者、4 名查看者。`,payment:`付款`,paymentText:`下次账单日是 1 月 1 日，收据会在次日送达。`,check:`待确认`,security:`安全`,securityText:`有 3 名成员还没有设置两步验证。`},en:{surfaces:`On surfaces`,surfacesNote:`The corners hold as an item opens, and only one is open at a time.`,lines:`With lines`,linesNote:`For the inside of a card, with as many open as you like.`,q1:`What can invited members do`,a1:`They can read shared documents and comment on them. To let them edit, change their role in the list of members.`,q2:`Can I change how I pay`,a2:`At any time. The new method applies from the next bill.`,q3:`What happens to my data if I leave`,a3:`You can restore it for 30 days. After that, everything is deleted.`,reissue:`Reissuing an invoice`,soon:`Coming soon.`,workspace:`Workspace settings`,twelve:`12 people`,members:`Members`,membersText:`Two admins, six editors and four viewers.`,payment:`Payment`,paymentText:`The next bill is on 1 January. The receipt arrives a day later.`,check:`To check`,security:`Security`,securityText:`Three members have not set up two-step sign-in.`}});function ce(){let e=y(se),t=[[e.q1,e.a1],[e.q2,e.a2],[e.q3,e.a3]];return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(j,{title:e.surfaces,note:e.surfacesNote,code:{ja:`import {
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
</Accordion>`},children:(0,H.jsxs)(X,{defaultValue:[t[0][0]],style:{width:`min(100%, 560px)`},children:[t.map(([e,t])=>(0,H.jsxs)(Z,{value:e,children:[(0,H.jsx)(Q,{children:e}),(0,H.jsx)($,{children:t})]},e)),(0,H.jsxs)(Z,{value:`closed`,disabled:!0,children:[(0,H.jsx)(Q,{children:e.reissue}),(0,H.jsx)($,{children:e.soon})]})]})}),(0,H.jsx)(j,{title:e.lines,props:[`variant`,`multiple`],note:e.linesNote,code:{ja:`import { CreditCard, Shield, Users } from "lucide-react";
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
</div>`},children:(0,H.jsx)(`div`,{className:`pv-desk`,children:(0,H.jsxs)(c,{style:{width:`min(100%, 560px)`},children:[(0,H.jsx)(l,{children:(0,H.jsx)(O,{children:e.workspace})}),(0,H.jsxs)(X,{variant:`lines`,multiple:!0,children:[(0,H.jsxs)(Z,{value:`members`,children:[(0,H.jsx)(Q,{leading:(0,H.jsx)(C,{icon:P}),trailing:(0,H.jsx)(m,{children:e.twelve}),children:e.members}),(0,H.jsx)($,{children:e.membersText})]}),(0,H.jsxs)(Z,{value:`payment`,children:[(0,H.jsx)(Q,{leading:(0,H.jsx)(C,{icon:I}),children:e.payment}),(0,H.jsx)($,{children:e.paymentText})]}),(0,H.jsxs)(Z,{value:`security`,children:[(0,H.jsx)(Q,{leading:(0,H.jsx)(C,{icon:R}),trailing:(0,H.jsx)(m,{tone:`warning`,children:e.check}),children:e.security}),(0,H.jsx)($,{children:e.securityText})]})]})]})})})]})}export{ce as default,oe as meta};