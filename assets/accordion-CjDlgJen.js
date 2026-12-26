import{Aa as e,Ba as t,Co as n,Cr as r,Is as i,Ks as a,Ls as o,Qc as s,Sr as c,Wc as l,Yc as u,Zc as d,ac as f,ai as p,br as m,ci as h,dc as g,dr as _,fc as v,fr as y,gc as b,ic as x,io as S,ka as C,oc as w,oi as T,pc as E,ti as D,ui as O,vc as k,wr as ee,xr as A,xs as j,yc as M,yr as N}from"./index-Bz7w2ZOD.js";import{t as P}from"./users-round-M78o2_K4.js";var F={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};F.node;var te=u(F),I={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};I.node;var ne=u(I),L=s(d(),1),R=L.createContext(void 0);function z(){let e=L.useContext(R);if(e===void 0)throw Error(x(10));return e}var B=v(),V={value:()=>null},H=L.forwardRef(function(t,n){let{render:r,className:i,disabled:a=!1,hiddenUntilFound:o,keepMounted:s,loopFocus:c,onValueChange:l,multiple:u=!1,orientation:d=`vertical`,value:f,defaultValue:p,style:m,...h}=t,g=p??M,_=L.useRef([]),[v,y]=e({controlled:f,default:g,name:`Accordion`,state:`value`}),x=w((e,t,n)=>{let r;r=u?t?[...v,e]:v.filter(t=>t!==e):v[0]===e?[]:[e],l?.(r,n),n.isCanceled||y(r)}),S=L.useMemo(()=>({value:v,disabled:a,orientation:d}),[v,a,d]),T=L.useMemo(()=>({disabled:a,handleValueChange:x,hiddenUntilFound:o??!1,keepMounted:s??!1,state:S,value:v}),[a,x,o,s,S,v]),E=b(`div`,t,{state:S,ref:n,props:h,stateAttributesMapping:V});return(0,B.jsx)(R.Provider,{value:T,children:(0,B.jsx)(C,{elementsRef:_,children:E})})}),U=L.createContext(void 0);function W(){let e=L.useContext(U);if(e===void 0)throw Error(x(9));return e}var G=`data-index`,K={...m,index:e=>({[G]:String(e)}),...a,value:()=>null},q=L.forwardRef(function(e,r){let{className:i,disabled:a=!1,onOpenChange:o,render:s,value:l,style:u,...d}=e,{ref:f,index:p}=t(),{disabled:m,handleValueChange:h,state:g,value:_}=z(),v=n(),y=l??v,x=a||m,S=_.includes(y),C=w((e,t)=>{o?.(e,t),t.isCanceled||h(y,e,t)}),T=ee({open:S,onOpenChange:C,disabled:x}),E=L.useMemo(()=>({...g,hidden:!S&&!T.mounted,index:p,disabled:x,open:S}),[T.mounted,x,p,S,g]),D=n(),[O,k]=L.useState(),A=O===null?void 0:O??D,j=L.useMemo(()=>({defaultTriggerId:D,open:S,state:E,setTriggerId:k,triggerId:A}),[D,S,E,k,A]),M=b(`div`,e,{state:E,ref:[r,f],props:d,stateAttributesMapping:K});return(0,B.jsx)(c.Provider,{value:T,children:(0,B.jsx)(U.Provider,{value:j,children:M})})}),J=L.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=W();return b(`h3`,e,{state:o,ref:t,props:a,stateAttributesMapping:K})}),re={...K,...A},ie=L.forwardRef(function(e,t){let{disabled:n,className:i,id:a,render:s,nativeButton:c=!0,style:l,...u}=e,{panelId:d,open:p,handleTrigger:m,disabled:h}=r(),g=n||h,{getButtonProps:_,buttonRef:v}=o({disabled:g,native:c}),{defaultTriggerId:y,state:x,setTriggerId:C}=W(),w=S({id:a||void 0,render:s},y)||void 0,T=w===y?void 0:w??null;f(()=>(C(e=>T===void 0?e===null?void 0:e:T),()=>{C(e=>e===T?null:e)}),[T,C]);let E={"aria-controls":p?d:void 0,"aria-expanded":p,id:w,onClick:m};return b(`button`,e,{state:{...x,disabled:g},ref:[t,v],props:[E,u,_],stateAttributesMapping:re})}),ae=`--accordion-panel-height`,oe=`--accordion-panel-width`,se=L.forwardRef(function(e,t){let{className:n,hiddenUntilFound:r,keepMounted:i,id:a,render:o,style:s,...c}=e,{hiddenUntilFound:l,keepMounted:u}=z(),{height:d,props:f,ref:p,shouldPreventOpenAnimation:m,shouldRender:h,transitionStatus:g,width:_}=N({externalRef:t,hiddenUntilFound:r??l,id:a,keepMounted:i??u}),{state:v,triggerId:y}=W(),x={...v,transitionStatus:g},S=k(s,x),C=b(`div`,{...e,style:void 0},{state:x,ref:p,props:[f,{"aria-labelledby":y,role:`region`,style:{[ae]:d===void 0?`auto`:`${d}px`,[oe]:_===void 0?`auto`:`${_}px`}},c,S?{style:S}:void 0,m?{style:{animationName:`none`}}:void 0],stateAttributesMapping:K});return h?C:null});function Y({variant:e=`surfaces`,multiple:t=!0,className:n,...r}){return(0,B.jsx)(H,{className:E(`ui-accordion`,n),"data-variant":e,multiple:t,...r})}function X({className:e,...t}){return(0,B.jsx)(q,{className:E(`ui-accordion__item`,e),...t})}function Z({leading:e,trailing:t,className:n,children:r,...a}){return(0,B.jsx)(J,{className:`ui-accordion__header`,children:(0,B.jsxs)(ie,{className:E(`ui-accordion__trigger`,i,n),...a,children:[e,(0,B.jsx)(`span`,{className:`ui-accordion__label`,children:r}),t,(0,B.jsx)(`span`,{className:`ui-accordion__chevron`,children:(0,B.jsx)(j,{icon:l})})]})})}function Q({className:e,children:t,...n}){return(0,B.jsx)(se,{className:E(`ui-accordion__panel`,e),...n,children:(0,B.jsx)(`div`,{className:`ui-accordion__content`,children:t})})}var ce={title:{ja:`アコーディオン`,zh:`手风琴`,en:`Accordion`},group:`layout`,order:6},$=h({ja:{surfaces:`基本`,disabled:`無効`,scene:`設定の一覧`,surfacesNote:`開くのは一度に一つで、開いても角の形は変わりません。`,linesNote:`カードの中に置く形です。multiple={false} にすると、開くのは一つだけになります。`,lines:`線で区切る`,q1:`招待したメンバーは何ができますか`,a1:`共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。`,q2:`支払い方法を変更できますか`,a2:`いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。`,q3:`退会するとデータはどうなりますか`,a3:`退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。`,reissue:`請求書の再発行`,soon:`準備中です。`,workspace:`ワークスペースの設定`,twelve:`12名`,members:`メンバー`,membersText:`管理者2名、編集者6名、閲覧者4名が参加しています。`,payment:`お支払い`,paymentText:`次回の請求は1月1日です。領収書は請求の翌日に届きます。`,check:`要確認`,security:`セキュリティ`,securityText:`二段階認証を設定していないメンバーが3名います。`},zh:{surfaces:`基本用法`,disabled:`禁用`,scene:`设置列表`,surfacesNote:`一次只展开一项，展开时圆角保持不变。`,linesNote:`用于卡片内部。设为 multiple={false} 时只展开一项。`,lines:`分隔线`,q1:`受邀成员可以做什么`,a1:`可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。`,q2:`可以更改付款方式吗`,a2:`随时可以更改，新的付款方式从下次账单开始生效。`,q3:`注销后数据会怎样`,a3:`注销后 30 天内可以恢复，之后会删除所有数据。`,reissue:`重新开具账单`,soon:`即将提供。`,workspace:`工作区设置`,twelve:`12 人`,members:`成员`,membersText:`共有 2 名管理员、6 名编辑者、4 名查看者。`,payment:`付款`,paymentText:`下次账单日是 1 月 1 日，收据会在次日送达。`,check:`待确认`,security:`安全`,securityText:`有 3 名成员还没有设置两步验证。`},en:{surfaces:`Basic`,disabled:`Disabled`,scene:`A list of settings`,surfacesNote:`Only one is open at a time, and the corners hold as it opens.`,linesNote:`For the inside of a card. With multiple={false}, only one stays open.`,lines:`With lines`,q1:`What can invited members do`,a1:`They can read shared documents and comment on them. To let them edit, change their role in the list of members.`,q2:`Can I change how I pay`,a2:`At any time. The new method applies from the next bill.`,q3:`What happens to my data if I leave`,a3:`You can restore it for 30 days. After that, everything is deleted.`,reissue:`Reissuing an invoice`,soon:`Coming soon.`,workspace:`Workspace settings`,twelve:`12 people`,members:`Members`,membersText:`Two admins, six editors and four viewers.`,payment:`Payment`,paymentText:`The next bill is on 1 January. The receipt arrives a day later.`,check:`To check`,security:`Security`,securityText:`Three members have not set up two-step sign-in.`}});function le(){let e=O($);return(0,B.jsxs)(Y,{defaultValue:[`invite`],style:{width:560},children:[(0,B.jsxs)(X,{value:`invite`,children:[(0,B.jsx)(Z,{children:e.q1}),(0,B.jsx)(Q,{children:e.a1})]}),(0,B.jsxs)(X,{value:`payment`,children:[(0,B.jsx)(Z,{children:e.q2}),(0,B.jsx)(Q,{children:e.a2})]}),(0,B.jsxs)(X,{value:`leave`,children:[(0,B.jsx)(Z,{children:e.q3}),(0,B.jsx)(Q,{children:e.a3})]})]})}function ue(){let e=O($);return(0,B.jsx)(D,{style:{width:560},children:(0,B.jsxs)(Y,{variant:`lines`,children:[(0,B.jsxs)(X,{value:`invite`,children:[(0,B.jsx)(Z,{children:e.q1}),(0,B.jsx)(Q,{children:e.a1})]}),(0,B.jsxs)(X,{value:`payment`,children:[(0,B.jsx)(Z,{children:e.q2}),(0,B.jsx)(Q,{children:e.a2})]}),(0,B.jsxs)(X,{value:`leave`,children:[(0,B.jsx)(Z,{children:e.q3}),(0,B.jsx)(Q,{children:e.a3})]})]})})}function de(){let e=O($);return(0,B.jsx)(Y,{style:{width:560},children:(0,B.jsxs)(X,{value:`invoice`,disabled:!0,children:[(0,B.jsx)(Z,{children:e.reissue}),(0,B.jsx)(Q,{children:e.soon})]})})}function fe(){let e=O($);return(0,B.jsxs)(D,{style:{width:560},children:[(0,B.jsx)(p,{children:(0,B.jsx)(T,{children:e.workspace})}),(0,B.jsxs)(Y,{variant:`lines`,children:[(0,B.jsxs)(X,{value:`members`,children:[(0,B.jsx)(Z,{leading:(0,B.jsx)(j,{icon:P}),trailing:(0,B.jsx)(g,{children:e.twelve}),children:e.members}),(0,B.jsx)(Q,{children:e.membersText})]}),(0,B.jsxs)(X,{value:`payment`,children:[(0,B.jsx)(Z,{leading:(0,B.jsx)(j,{icon:te}),children:e.payment}),(0,B.jsx)(Q,{children:e.paymentText})]}),(0,B.jsxs)(X,{value:`security`,children:[(0,B.jsx)(Z,{leading:(0,B.jsx)(j,{icon:ne}),trailing:(0,B.jsx)(g,{tone:`warning`,children:e.check}),children:e.security}),(0,B.jsx)(Q,{children:e.securityText})]})]})]})}function pe(){let e=O($);return(0,B.jsxs)(y,{children:[(0,B.jsx)(_,{id:`basic`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.surfaces,note:e.surfacesNote,of:le}),(0,B.jsx)(_,{id:`lines`,code:{ja:`import {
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
}`},needs:{parts:[`card`],packages:[]},title:e.lines,note:e.linesNote,ground:`desk`,of:ue}),(0,B.jsx)(_,{id:`disabled`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:de}),(0,B.jsx)(_,{id:`settings`,code:{ja:`import { CreditCard, Shield, UsersRound } from "lucide-react";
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