import{$a as e,$s as t,Bc as n,Fa as r,Hc as i,Ms as a,Pc as o,Ta as s,Uc as c,Vs as l,Xr as u,_r as d,ai as f,br as p,cc as m,cr as h,dc as g,ec as _,ei as v,gr as y,gs as b,hr as x,js as S,mc as C,oc as w,pc as T,ri as E,sc as D,sr as O,tc as k,ti as A,vo as j,vr as M,wa as N,yr as ee}from"./index-6cQKwXtY.js";import{t as te}from"./users-DJC349Mt.js";var P={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};P.node;var ne=n(P),F={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};F.node;var re=n(F),I=c(i(),1),L=I.createContext(void 0);function R(){let e=I.useContext(L);if(e===void 0)throw Error(t(10));return e}var z=D(),ie={value:()=>null},ae=I.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,hiddenUntilFound:a,keepMounted:o,loopFocus:c,onValueChange:l,multiple:u=!1,orientation:d=`vertical`,value:f,defaultValue:p,style:m,...h}=e,_=p??C,v=I.useRef([]),[y,b]=s({controlled:f,default:_,name:`Accordion`,state:`value`}),x=k((e,t,n)=>{let r;r=u?t?[...y,e]:y.filter(t=>t!==e):y[0]===e?[]:[e],l?.(r,n),n.isCanceled||b(r)}),S=I.useMemo(()=>({value:y,disabled:i,orientation:d}),[y,i,d]),w=I.useMemo(()=>({disabled:i,handleValueChange:x,hiddenUntilFound:a??!1,keepMounted:o??!1,state:S,value:y}),[i,x,a,o,S,y]),T=g(`div`,e,{state:S,ref:t,props:h,stateAttributesMapping:ie});return(0,z.jsx)(L.Provider,{value:w,children:(0,z.jsx)(N,{elementsRef:v,children:T})})}),B=I.createContext(void 0);function V(){let e=I.useContext(B);if(e===void 0)throw Error(t(9));return e}var H=`data-index`,U={...y,index:e=>({[H]:String(e)}),...l,value:()=>null},W=I.forwardRef(function(e,t){let{className:n,disabled:i=!1,onOpenChange:a,render:o,value:s,style:c,...l}=e,{ref:u,index:d}=r(),{disabled:f,handleValueChange:m,state:h,value:_}=R(),v=j(),y=s??v,b=i||f,x=_.includes(y),S=k((e,t)=>{a?.(e,t),t.isCanceled||m(y,e,t)}),C=p({open:x,onOpenChange:S,disabled:b}),w=I.useMemo(()=>({...h,hidden:!x&&!C.mounted,index:d,disabled:b,open:x}),[C.mounted,b,d,x,h]),T=j(),[E,D]=I.useState(),O=E===null?void 0:E??T,A=I.useMemo(()=>({defaultTriggerId:T,open:x,state:w,setTriggerId:D,triggerId:O}),[T,x,w,D,O]),N=g(`div`,e,{state:w,ref:[t,u],props:l,stateAttributesMapping:U});return(0,z.jsx)(M.Provider,{value:C,children:(0,z.jsx)(B.Provider,{value:A,children:N})})}),G=I.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=V();return g(`h3`,e,{state:o,ref:t,props:a,stateAttributesMapping:U})}),K={...U,...d},q=I.forwardRef(function(t,n){let{disabled:r,className:i,id:o,render:s,nativeButton:c=!0,style:l,...u}=t,{panelId:d,open:f,handleTrigger:p,disabled:m}=ee(),h=r||m,{getButtonProps:v,buttonRef:y}=a({disabled:h,native:c}),{defaultTriggerId:b,state:x,setTriggerId:S}=V(),C=e({id:o||void 0,render:s},b)||void 0,w=C===b?void 0:C??null;_(()=>(S(e=>w===void 0?e===null?void 0:e:w),()=>{S(e=>e===w?null:e)}),[w,S]);let T={"aria-controls":f?d:void 0,"aria-expanded":f,id:C,onClick:p};return g(`button`,t,{state:{...x,disabled:h},ref:[n,y],props:[T,u,v],stateAttributesMapping:K})}),oe=`--accordion-panel-height`,se=`--accordion-panel-width`,ce=I.forwardRef(function(e,t){let{className:n,hiddenUntilFound:r,keepMounted:i,id:a,render:o,style:s,...c}=e,{hiddenUntilFound:l,keepMounted:u}=R(),{height:d,props:f,ref:p,shouldPreventOpenAnimation:m,shouldRender:h,transitionStatus:_,width:v}=x({externalRef:t,hiddenUntilFound:r??l,id:a,keepMounted:i??u}),{state:y,triggerId:b}=V(),S={...y,transitionStatus:_},C=T(s,S),w=g(`div`,{...e,style:void 0},{state:S,ref:p,props:[f,{"aria-labelledby":b,role:`region`,style:{[oe]:d===void 0?`auto`:`${d}px`,[se]:v===void 0?`auto`:`${v}px`}},c,C?{style:C}:void 0,m?{style:{animationName:`none`}}:void 0],stateAttributesMapping:U});return h?w:null});function J({variant:e=`surfaces`,className:t,...n}){return(0,z.jsx)(ae,{className:m(`ui-accordion`,t),"data-variant":e,...n})}function Y({className:e,...t}){return(0,z.jsx)(W,{className:m(`ui-accordion__item`,e),...t})}function X({leading:e,trailing:t,className:n,children:r,...i}){return(0,z.jsx)(G,{className:`ui-accordion__header`,children:(0,z.jsxs)(q,{className:m(`ui-accordion__trigger`,S,n),...i,children:[e,(0,z.jsx)(`span`,{className:`ui-accordion__label`,children:r}),t,(0,z.jsx)(`span`,{className:`ui-accordion__chevron`,children:(0,z.jsx)(b,{icon:o})})]})})}function Z({className:e,children:t,...n}){return(0,z.jsx)(ce,{className:m(`ui-accordion__panel`,e),...n,children:(0,z.jsx)(`div`,{className:`ui-accordion__content`,children:t})})}var le={title:{ja:`アコーディオン`,zh:`手风琴`,en:`Accordion`},group:`layout`,order:6},Q=E({ja:{surfaces:`基本`,disabled:`無効`,scene:`設定の一覧`,surfacesNote:`開くのは一度に一つで、開いても角の形は変わりません。`,linesNote:`カードの中に置く形です。multiple を付けると、いくつでも同時に開けます。`,lines:`線で区切る`,q1:`招待したメンバーは何ができますか`,a1:`共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。`,q2:`支払い方法を変更できますか`,a2:`いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。`,q3:`退会するとデータはどうなりますか`,a3:`退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。`,reissue:`請求書の再発行`,soon:`準備中です。`,workspace:`ワークスペースの設定`,twelve:`12名`,members:`メンバー`,membersText:`管理者2名、編集者6名、閲覧者4名が参加しています。`,payment:`お支払い`,paymentText:`次回の請求は1月1日です。領収書は請求の翌日に届きます。`,check:`要確認`,security:`セキュリティ`,securityText:`二段階認証を設定していないメンバーが3名います。`},zh:{surfaces:`基本用法`,disabled:`禁用`,scene:`设置列表`,surfacesNote:`一次只展开一项，展开时圆角保持不变。`,linesNote:`用于卡片内部。加上 multiple 就能同时展开多项。`,lines:`分隔线`,q1:`受邀成员可以做什么`,a1:`可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。`,q2:`可以更改付款方式吗`,a2:`随时可以更改，新的付款方式从下次账单开始生效。`,q3:`注销后数据会怎样`,a3:`注销后 30 天内可以恢复，之后会删除所有数据。`,reissue:`重新开具账单`,soon:`即将提供。`,workspace:`工作区设置`,twelve:`12 人`,members:`成员`,membersText:`共有 2 名管理员、6 名编辑者、4 名查看者。`,payment:`付款`,paymentText:`下次账单日是 1 月 1 日，收据会在次日送达。`,check:`待确认`,security:`安全`,securityText:`有 3 名成员还没有设置两步验证。`},en:{surfaces:`Basic`,disabled:`Disabled`,scene:`A list of settings`,surfacesNote:`Only one is open at a time, and the corners hold as it opens.`,linesNote:`For the inside of a card. With multiple, any number can be open.`,lines:`With lines`,q1:`What can invited members do`,a1:`They can read shared documents and comment on them. To let them edit, change their role in the list of members.`,q2:`Can I change how I pay`,a2:`At any time. The new method applies from the next bill.`,q3:`What happens to my data if I leave`,a3:`You can restore it for 30 days. After that, everything is deleted.`,reissue:`Reissuing an invoice`,soon:`Coming soon.`,workspace:`Workspace settings`,twelve:`12 people`,members:`Members`,membersText:`Two admins, six editors and four viewers.`,payment:`Payment`,paymentText:`The next bill is on 1 January. The receipt arrives a day later.`,check:`To check`,security:`Security`,securityText:`Three members have not set up two-step sign-in.`}});function $(){let e=f(Q);return(0,z.jsxs)(J,{defaultValue:[`invite`],style:{width:560},children:[(0,z.jsxs)(Y,{value:`invite`,children:[(0,z.jsx)(X,{children:e.q1}),(0,z.jsx)(Z,{children:e.a1})]}),(0,z.jsxs)(Y,{value:`payment`,children:[(0,z.jsx)(X,{children:e.q2}),(0,z.jsx)(Z,{children:e.a2})]}),(0,z.jsxs)(Y,{value:`leave`,children:[(0,z.jsx)(X,{children:e.q3}),(0,z.jsx)(Z,{children:e.a3})]})]})}function ue(){let e=f(Q);return(0,z.jsx)(u,{style:{width:560},children:(0,z.jsxs)(J,{variant:`lines`,multiple:!0,children:[(0,z.jsxs)(Y,{value:`invite`,children:[(0,z.jsx)(X,{children:e.q1}),(0,z.jsx)(Z,{children:e.a1})]}),(0,z.jsxs)(Y,{value:`payment`,children:[(0,z.jsx)(X,{children:e.q2}),(0,z.jsx)(Z,{children:e.a2})]}),(0,z.jsxs)(Y,{value:`leave`,children:[(0,z.jsx)(X,{children:e.q3}),(0,z.jsx)(Z,{children:e.a3})]})]})})}function de(){let e=f(Q);return(0,z.jsx)(J,{style:{width:560},children:(0,z.jsxs)(Y,{value:`invoice`,disabled:!0,children:[(0,z.jsx)(X,{children:e.reissue}),(0,z.jsx)(Z,{children:e.soon})]})})}function fe(){let e=f(Q);return(0,z.jsxs)(u,{style:{width:560},children:[(0,z.jsx)(v,{children:(0,z.jsx)(A,{children:e.workspace})}),(0,z.jsxs)(J,{variant:`lines`,multiple:!0,children:[(0,z.jsxs)(Y,{value:`members`,children:[(0,z.jsx)(X,{leading:(0,z.jsx)(b,{icon:te}),trailing:(0,z.jsx)(w,{children:e.twelve}),children:e.members}),(0,z.jsx)(Z,{children:e.membersText})]}),(0,z.jsxs)(Y,{value:`payment`,children:[(0,z.jsx)(X,{leading:(0,z.jsx)(b,{icon:ne}),children:e.payment}),(0,z.jsx)(Z,{children:e.paymentText})]}),(0,z.jsxs)(Y,{value:`security`,children:[(0,z.jsx)(X,{leading:(0,z.jsx)(b,{icon:re}),trailing:(0,z.jsx)(w,{tone:`warning`,children:e.check}),children:e.security}),(0,z.jsx)(Z,{children:e.securityText})]})]})]})}function pe(){let e=f(Q);return(0,z.jsxs)(h,{children:[(0,z.jsx)(O,{id:`basic`,code:{ja:`import {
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
}`},needs:[],title:e.surfaces,note:e.surfacesNote,of:$}),(0,z.jsx)(O,{id:`lines`,code:{ja:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Card } from "./ui/card";

export function Lines() {
  return (
    <Card style={{ width: 560 }}>
      <Accordion variant="lines" multiple>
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
      <Accordion variant="lines" multiple>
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
      <Accordion variant="lines" multiple>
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
}`},needs:[`card`],title:e.lines,note:e.linesNote,ground:`desk`,of:ue}),(0,z.jsx)(O,{id:`disabled`,code:{ja:`import {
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
}`},needs:[],title:e.disabled,of:de}),(0,z.jsx)(O,{id:`settings`,code:{ja:`import { CreditCard, Shield, Users } from "lucide-react";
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
      <Accordion variant="lines" multiple>
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={Users} />}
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
}`,zh:`import { CreditCard, Shield, Users } from "lucide-react";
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
      <Accordion variant="lines" multiple>
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={Users} />}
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
}`,en:`import { CreditCard, Shield, Users } from "lucide-react";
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
      <Accordion variant="lines" multiple>
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={Users} />}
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
}`},needs:[`badge`,`card`],title:e.scene,ground:`desk`,of:fe})]})}export{pe as default,le as meta};