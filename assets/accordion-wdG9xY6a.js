import{Bs as e,Eo as t,Ma as n,Na as r,Qc as i,Sc as a,Ua as o,Ys as s,an as c,cc as l,ci as u,el as d,en as f,fi as p,g as m,gc as h,h as g,hc as _,in as v,lc as y,mc as b,nn as x,qc as S,ri as C,rn as w,sc as T,si as E,so as D,tl as O,tn as k,ui as A,ws as j,xc as M,yc as N,zs as ee}from"./index-Cvn0cXzT.js";import{t as P}from"./users-round-C1z9u4xR.js";var F={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};F.node;var I=i(F),L={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};L.node;var te=i(L),R=O(d(),1),z=R.createContext(void 0);function B(){let e=R.useContext(z);if(e===void 0)throw Error(T(10));return e}var V=_(),H={value:()=>null},U=R.forwardRef(function(e,t){let{render:i,className:o,disabled:s=!1,hiddenUntilFound:c,keepMounted:l,loopFocus:u,onValueChange:d,multiple:f=!1,orientation:p=`vertical`,value:m,defaultValue:h,style:g,..._}=e,v=h??a,b=R.useRef([]),[x,S]=r({controlled:m,default:v,name:`Accordion`,state:`value`}),C=y((e,t,n)=>{let r;r=f?t?[...x,e]:x.filter(t=>t!==e):x[0]===e?[]:[e],d?.(r,n),n.isCanceled||S(r)}),w=R.useMemo(()=>({value:x,disabled:s,orientation:p}),[x,s,p]),T=R.useMemo(()=>({disabled:s,handleValueChange:C,hiddenUntilFound:c??!1,keepMounted:l??!1,state:w,value:x}),[s,C,c,l,w,x]),E=N(`div`,e,{state:w,ref:t,props:_,stateAttributesMapping:H});return(0,V.jsx)(z.Provider,{value:T,children:(0,V.jsx)(n,{elementsRef:b,children:E})})}),W=R.createContext(void 0);function G(){let e=R.useContext(W);if(e===void 0)throw Error(T(9));return e}var K=`data-index`,q={...k,index:e=>({[K]:String(e)}),...s,value:()=>null},J=R.forwardRef(function(e,n){let{className:r,disabled:i=!1,onOpenChange:a,render:s,value:l,style:u,...d}=e,{ref:f,index:p}=o(),{disabled:m,handleValueChange:h,state:g,value:_}=B(),v=t(),b=l??v,x=i||m,S=_.includes(b),C=y((e,t)=>{a?.(e,t),t.isCanceled||h(b,e,t)}),T=c({open:S,onOpenChange:C,disabled:x}),E=R.useMemo(()=>({...g,hidden:!S&&!T.mounted,index:p,disabled:x,open:S}),[T.mounted,x,p,S,g]),D=t(),[O,k]=R.useState(),A=O===null?void 0:O??D,j=R.useMemo(()=>({defaultTriggerId:D,open:S,state:E,setTriggerId:k,triggerId:A}),[D,S,E,k,A]),M=N(`div`,e,{state:E,ref:[n,f],props:d,stateAttributesMapping:q});return(0,V.jsx)(w.Provider,{value:T,children:(0,V.jsx)(W.Provider,{value:j,children:M})})}),ne=R.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=G();return N(`h3`,e,{state:o,ref:t,props:a,stateAttributesMapping:q})}),re={...q,...x},ie=R.forwardRef(function(t,n){let{disabled:r,className:i,id:a,render:o,nativeButton:s=!0,style:c,...u}=t,{panelId:d,open:f,handleTrigger:p,disabled:m}=v(),h=r||m,{getButtonProps:g,buttonRef:_}=e({disabled:h,native:s}),{defaultTriggerId:y,state:b,setTriggerId:x}=G(),S=D({id:a||void 0,render:o},y)||void 0,C=S===y?void 0:S??null;l(()=>(x(e=>C===void 0?e===null?void 0:e:C),()=>{x(e=>e===C?null:e)}),[C,x]);let w={"aria-controls":f?d:void 0,"aria-expanded":f,id:S,onClick:p};return N(`button`,t,{state:{...b,disabled:h},ref:[n,_],props:[w,u,g],stateAttributesMapping:re})}),ae=`--accordion-panel-height`,oe=`--accordion-panel-width`,se=R.forwardRef(function(e,t){let{className:n,hiddenUntilFound:r,keepMounted:i,id:a,render:o,style:s,...c}=e,{hiddenUntilFound:l,keepMounted:u}=B(),{height:d,props:p,ref:m,shouldPreventOpenAnimation:h,shouldRender:g,transitionStatus:_,width:v}=f({externalRef:t,hiddenUntilFound:r??l,id:a,keepMounted:i??u}),{state:y,triggerId:b}=G(),x={...y,transitionStatus:_},S=M(s,x),C=N(`div`,{...e,style:void 0},{state:x,ref:m,props:[p,{"aria-labelledby":b,role:`region`,style:{[ae]:d===void 0?`auto`:`${d}px`,[oe]:v===void 0?`auto`:`${v}px`}},c,S?{style:S}:void 0,h?{style:{animationName:`none`}}:void 0],stateAttributesMapping:q});return g?C:null});function Y({variant:e=`surfaces`,multiple:t=!0,className:n,...r}){return(0,V.jsx)(U,{className:h(`ui-accordion`,n),"data-variant":e,multiple:t,...r})}function X({className:e,...t}){return(0,V.jsx)(J,{className:h(`ui-accordion__item`,e),...t})}function Z({leading:e,trailing:t,className:n,children:r,...i}){return(0,V.jsx)(ne,{className:`ui-accordion__header`,children:(0,V.jsxs)(ie,{className:h(`ui-accordion__trigger`,ee,n),...i,children:[e,(0,V.jsx)(`span`,{className:`ui-accordion__label`,children:r}),t,(0,V.jsx)(`span`,{className:`ui-accordion__chevron`,children:(0,V.jsx)(j,{icon:S})})]})})}function Q({className:e,children:t,...n}){return(0,V.jsx)(se,{className:h(`ui-accordion__panel`,e),...n,children:(0,V.jsx)(`div`,{className:`ui-accordion__content`,children:t})})}var ce={title:{ja:`アコーディオン`,zh:`手风琴`,en:`Accordion`},group:`layout`,order:6},$=A({ja:{surfaces:`基本`,disabled:`無効`,scene:`設定の一覧`,surfacesNote:`開くのは一度に一つで、開いても角の形は変わりません。`,linesNote:`カードの中に置く形です。multiple={false} にすると、開くのは一つだけになります。`,lines:`線で区切る`,q1:`招待したメンバーは何ができますか`,a1:`共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。`,q2:`支払い方法を変更できますか`,a2:`いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。`,q3:`退会するとデータはどうなりますか`,a3:`退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。`,reissue:`請求書の再発行`,soon:`準備中です。`,workspace:`ワークスペースの設定`,twelve:`12名`,members:`メンバー`,membersText:`管理者2名、編集者6名、閲覧者4名が参加しています。`,payment:`お支払い`,paymentText:`次回の請求は1月1日です。領収書は請求の翌日に届きます。`,check:`要確認`,security:`セキュリティ`,securityText:`二段階認証を設定していないメンバーが3名います。`},zh:{surfaces:`基本用法`,disabled:`禁用`,scene:`设置列表`,surfacesNote:`一次只展开一项，展开时圆角保持不变。`,linesNote:`用于卡片内部。设为 multiple={false} 时只展开一项。`,lines:`分隔线`,q1:`受邀成员可以做什么`,a1:`可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。`,q2:`可以更改付款方式吗`,a2:`随时可以更改，新的付款方式从下次账单开始生效。`,q3:`注销后数据会怎样`,a3:`注销后 30 天内可以恢复，之后会删除所有数据。`,reissue:`重新开具账单`,soon:`即将提供。`,workspace:`工作区设置`,twelve:`12 人`,members:`成员`,membersText:`共有 2 名管理员、6 名编辑者、4 名查看者。`,payment:`付款`,paymentText:`下次账单日是 1 月 1 日，收据会在次日送达。`,check:`待确认`,security:`安全`,securityText:`有 3 名成员还没有设置两步验证。`},en:{surfaces:`Basic`,disabled:`Disabled`,scene:`A list of settings`,surfacesNote:`Only one is open at a time, and the corners hold as it opens.`,linesNote:`For the inside of a card. With multiple={false}, only one stays open.`,lines:`With lines`,q1:`What can invited members do`,a1:`They can read shared documents and comment on them. To let them edit, change their role in the list of members.`,q2:`Can I change how I pay`,a2:`At any time. The new method applies from the next bill.`,q3:`What happens to my data if I leave`,a3:`You can restore it for 30 days. After that, everything is deleted.`,reissue:`Reissuing an invoice`,soon:`Coming soon.`,workspace:`Workspace settings`,twelve:`12 people`,members:`Members`,membersText:`Two admins, six editors and four viewers.`,payment:`Payment`,paymentText:`The next bill is on 1 January. The receipt arrives a day later.`,check:`To check`,security:`Security`,securityText:`Three members have not set up two-step sign-in.`}});function le(){let e=p($);return(0,V.jsxs)(Y,{defaultValue:[`invite`],style:{width:560},children:[(0,V.jsxs)(X,{value:`invite`,children:[(0,V.jsx)(Z,{children:e.q1}),(0,V.jsx)(Q,{children:e.a1})]}),(0,V.jsxs)(X,{value:`payment`,children:[(0,V.jsx)(Z,{children:e.q2}),(0,V.jsx)(Q,{children:e.a2})]}),(0,V.jsxs)(X,{value:`leave`,children:[(0,V.jsx)(Z,{children:e.q3}),(0,V.jsx)(Q,{children:e.a3})]})]})}function ue(){let e=p($);return(0,V.jsx)(C,{style:{width:560},children:(0,V.jsxs)(Y,{variant:`lines`,children:[(0,V.jsxs)(X,{value:`invite`,children:[(0,V.jsx)(Z,{children:e.q1}),(0,V.jsx)(Q,{children:e.a1})]}),(0,V.jsxs)(X,{value:`payment`,children:[(0,V.jsx)(Z,{children:e.q2}),(0,V.jsx)(Q,{children:e.a2})]}),(0,V.jsxs)(X,{value:`leave`,children:[(0,V.jsx)(Z,{children:e.q3}),(0,V.jsx)(Q,{children:e.a3})]})]})})}function de(){let e=p($);return(0,V.jsx)(Y,{style:{width:560},children:(0,V.jsxs)(X,{value:`invoice`,disabled:!0,children:[(0,V.jsx)(Z,{children:e.reissue}),(0,V.jsx)(Q,{children:e.soon})]})})}function fe(){let e=p($);return(0,V.jsxs)(C,{style:{width:560},children:[(0,V.jsx)(E,{children:(0,V.jsx)(u,{children:e.workspace})}),(0,V.jsxs)(Y,{variant:`lines`,children:[(0,V.jsxs)(X,{value:`members`,children:[(0,V.jsx)(Z,{leading:(0,V.jsx)(j,{icon:P}),trailing:(0,V.jsx)(b,{children:e.twelve}),children:e.members}),(0,V.jsx)(Q,{children:e.membersText})]}),(0,V.jsxs)(X,{value:`payment`,children:[(0,V.jsx)(Z,{leading:(0,V.jsx)(j,{icon:I}),children:e.payment}),(0,V.jsx)(Q,{children:e.paymentText})]}),(0,V.jsxs)(X,{value:`security`,children:[(0,V.jsx)(Z,{leading:(0,V.jsx)(j,{icon:te}),trailing:(0,V.jsx)(b,{tone:`warning`,children:e.check}),children:e.security}),(0,V.jsx)(Q,{children:e.securityText})]})]})]})}function pe(){let e=p($);return(0,V.jsxs)(m,{children:[(0,V.jsx)(g,{id:`basic`,code:{ja:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Basic() {
  return (
    <Accordion defaultValue={["invite"]} style={{ width: 560 }}>
      <AccordionItem value="invite">
        <AccordionTrigger>招待したメンバーは何ができますか</AccordionTrigger>
        <AccordionPanel>
          共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger>支払い方法を変更できますか</AccordionTrigger>
        <AccordionPanel>
          いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="leave">
        <AccordionTrigger>退会するとデータはどうなりますか</AccordionTrigger>
        <AccordionPanel>
          退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,zh:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Basic() {
  return (
    <Accordion defaultValue={["invite"]} style={{ width: 560 }}>
      <AccordionItem value="invite">
        <AccordionTrigger>受邀成员可以做什么</AccordionTrigger>
        <AccordionPanel>
          可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger>可以更改付款方式吗</AccordionTrigger>
        <AccordionPanel>
          随时可以更改，新的付款方式从下次账单开始生效。
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="leave">
        <AccordionTrigger>注销后数据会怎样</AccordionTrigger>
        <AccordionPanel>
          注销后 30 天内可以恢复，之后会删除所有数据。
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,en:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Basic() {
  return (
    <Accordion defaultValue={["invite"]} style={{ width: 560 }}>
      <AccordionItem value="invite">
        <AccordionTrigger>What can invited members do</AccordionTrigger>
        <AccordionPanel>
          They can read shared documents and comment on them. To let them edit,
          change their role in the list of members.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger>Can I change how I pay</AccordionTrigger>
        <AccordionPanel>
          At any time. The new method applies from the next bill.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="leave">
        <AccordionTrigger>What happens to my data if I leave</AccordionTrigger>
        <AccordionPanel>
          You can restore it for 30 days. After that, everything is deleted.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`},needs:{parts:[],packages:[]},title:e.surfaces,note:e.surfacesNote,of:le}),(0,V.jsx)(g,{id:`lines`,code:{ja:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Card } from "./ui/card";

export function Lines() {
  return (
    <Card style={{ width: 560 }}>
      <Accordion variant="lines">
        <AccordionItem value="invite">
          <AccordionTrigger>招待したメンバーは何ができますか</AccordionTrigger>
          <AccordionPanel>
            共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger>支払い方法を変更できますか</AccordionTrigger>
          <AccordionPanel>
            いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="leave">
          <AccordionTrigger>退会するとデータはどうなりますか</AccordionTrigger>
          <AccordionPanel>
            退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`,zh:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Card } from "./ui/card";

export function Lines() {
  return (
    <Card style={{ width: 560 }}>
      <Accordion variant="lines">
        <AccordionItem value="invite">
          <AccordionTrigger>受邀成员可以做什么</AccordionTrigger>
          <AccordionPanel>
            可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger>可以更改付款方式吗</AccordionTrigger>
          <AccordionPanel>
            随时可以更改，新的付款方式从下次账单开始生效。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="leave">
          <AccordionTrigger>注销后数据会怎样</AccordionTrigger>
          <AccordionPanel>
            注销后 30 天内可以恢复，之后会删除所有数据。
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`,en:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Card } from "./ui/card";

export function Lines() {
  return (
    <Card style={{ width: 560 }}>
      <Accordion variant="lines">
        <AccordionItem value="invite">
          <AccordionTrigger>What can invited members do</AccordionTrigger>
          <AccordionPanel>
            They can read shared documents and comment on them. To let them
            edit, change their role in the list of members.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger>Can I change how I pay</AccordionTrigger>
          <AccordionPanel>
            At any time. The new method applies from the next bill.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="leave">
          <AccordionTrigger>
            What happens to my data if I leave
          </AccordionTrigger>
          <AccordionPanel>
            You can restore it for 30 days. After that, everything is deleted.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`},needs:{parts:[`card`],packages:[]},title:e.lines,note:e.linesNote,ground:`desk`,of:ue}),(0,V.jsx)(g,{id:`disabled`,code:{ja:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Disabled() {
  return (
    <Accordion style={{ width: 560 }}>
      <AccordionItem value="invoice" disabled>
        <AccordionTrigger>請求書の再発行</AccordionTrigger>
        <AccordionPanel>準備中です。</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,zh:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Disabled() {
  return (
    <Accordion style={{ width: 560 }}>
      <AccordionItem value="invoice" disabled>
        <AccordionTrigger>重新开具账单</AccordionTrigger>
        <AccordionPanel>即将提供。</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,en:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Disabled() {
  return (
    <Accordion style={{ width: 560 }}>
      <AccordionItem value="invoice" disabled>
        <AccordionTrigger>Reissuing an invoice</AccordionTrigger>
        <AccordionPanel>Coming soon.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:de}),(0,V.jsx)(g,{id:`settings`,code:{ja:`import { CreditCard, Shield, UsersRound } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <CardHeader>
        <CardTitle>ワークスペースの設定</CardTitle>
      </CardHeader>
      <Accordion variant="lines">
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={UsersRound} />}
            trailing={<Badge>12名</Badge>}
          >
            メンバー
          </AccordionTrigger>
          <AccordionPanel>
            管理者2名、編集者6名、閲覧者4名が参加しています。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger leading={<Icon icon={CreditCard} />}>
            お支払い
          </AccordionTrigger>
          <AccordionPanel>
            次回の請求は1月1日です。領収書は請求の翌日に届きます。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionTrigger
            leading={<Icon icon={Shield} />}
            trailing={<Badge tone="warning">要確認</Badge>}
          >
            セキュリティ
          </AccordionTrigger>
          <AccordionPanel>
            二段階認証を設定していないメンバーが3名います。
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`,zh:`import { CreditCard, Shield, UsersRound } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <CardHeader>
        <CardTitle>工作区设置</CardTitle>
      </CardHeader>
      <Accordion variant="lines">
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={UsersRound} />}
            trailing={<Badge>12 人</Badge>}
          >
            成员
          </AccordionTrigger>
          <AccordionPanel>
            共有 2 名管理员、6 名编辑者、4 名查看者。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger leading={<Icon icon={CreditCard} />}>
            付款
          </AccordionTrigger>
          <AccordionPanel>
            下次账单日是 1 月 1 日，收据会在次日送达。
          </AccordionPanel>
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
  );
}`,en:`import { CreditCard, Shield, UsersRound } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <CardHeader>
        <CardTitle>Workspace settings</CardTitle>
      </CardHeader>
      <Accordion variant="lines">
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={UsersRound} />}
            trailing={<Badge>12 people</Badge>}
          >
            Members
          </AccordionTrigger>
          <AccordionPanel>
            Two admins, six editors and four viewers.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger leading={<Icon icon={CreditCard} />}>
            Payment
          </AccordionTrigger>
          <AccordionPanel>
            The next bill is on 1 January. The receipt arrives a day later.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionTrigger
            leading={<Icon icon={Shield} />}
            trailing={<Badge tone="warning">To check</Badge>}
          >
            Security
          </AccordionTrigger>
          <AccordionPanel>
            Three members have not set up two-step sign-in.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`},needs:{parts:[`badge`,`card`],packages:[]},title:e.scene,ground:`desk`,of:fe})]})}export{pe as default,ce as meta};