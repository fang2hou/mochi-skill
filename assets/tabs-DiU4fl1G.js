import{$i as e,$r as t,Aa as n,Bs as r,Hs as i,Ic as a,Js as o,Lc as s,Lo as c,Ls as l,Ma as u,Os as d,Vo as f,Ws as p,Xo as m,Xs as h,Ya as g,Ys as _,Zo as v,Zs as y,_s as b,ba as x,bo as S,ga as C,ha as w,ic as T,io as E,ja as ee,mo as D,ns as O,oc as k,rc as A,s as j,sc as M,ti as N,uc as P,vs as F,wi as I,xa as te,ya as L,yo as R}from"./index-Ceqs20oN.js";var z=s(a(),1),B=z.createContext(void 0);function V(){let e=z.useContext(B);if(e===void 0)throw Error(_(64));return e}var H=`data-activation-direction`,U={tabActivationDirection:e=>({[H]:e})},W=A(),G=z.forwardRef(function(e,t){let{className:n,defaultValue:r=0,onValueChange:i,orientation:a=`horizontal`,render:o,value:s,style:l,...u}=e,d=e.defaultValue!==void 0,p=z.useRef([]),[g,_]=z.useState(()=>new Map),[v,b]=te({controlled:s,default:r,name:`Tabs`,state:`value`}),S=s!==void 0,[C,w]=z.useState(()=>new Map),T=z.useRef(void 0),E=z.useCallback(e=>K(C,e)?.[0]??null,[C]),[ee,D]=z.useState(()=>({previousValue:v,tabActivationDirection:`none`})),{previousValue:k,tabActivationDirection:A}=ee,j=A,N=v;k!==v&&(j=q(k,v,a,C),k!=null&&v!=null&&K(C,v)==null&&(N=k));let P=k!==N||A!==j;h(()=>{P&&D({previousValue:N,tabActivationDirection:j})},[N,P,j]);let F=y((e,t)=>{t.activationDirection=q(v,e,a,C),i?.(e,t),t.isCanceled||b(()=>e)}),I=y((e,t)=>{i?.(e,O(t,void 0,void 0,{activationDirection:`none`}))}),L=y((e,t)=>(_(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{_(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),R=z.useCallback(e=>g.get(e),[g]),V=z.useCallback(e=>K(C,e)?.[1].id,[C]),H=z.useMemo(()=>({getTabElementBySelectedValue:E,getTabIdByPanelValue:V,getTabPanelIdByValue:R,onValueChange:F,orientation:a,registerMountedTabPanel:L,setTabMap:w,tabActivationDirection:j,value:v}),[E,V,R,F,a,L,w,j,v]),G=z.useRef(!d),J=z.useRef(r),Y=z.useRef(d);h(()=>{if(S)return;function e(e,t){b(()=>e),D({previousValue:e,tabActivationDirection:`none`}),I(e,t),G.current=!1}if(C.size===0){v!==null&&T.current?.isConnected===!1&&e(null,m);return}T.current=C.keys().next().value;let t=K(C,v)?.[1],n=t?.disabled,r=t==null&&v!==null;if(!n&&v===J.current&&(Y.current=!1),Y.current&&n&&v===J.current)return;let i=G.current;if(n||r){let t=null;for(let e of C.values())if(!e.disabled){t=e.value??null;break}if(v===t){G.current=!1;return}let r=m;i?r=f:n&&(r=c),e(t,r)}else i&&t!=null&&(I(v,f),G.current=!1)},[S,I,b,C,v]);let X=M(`div`,e,{state:{orientation:a,tabActivationDirection:j},ref:t,props:u,stateAttributesMapping:U});return(0,W.jsx)(B.Provider,{value:H,children:(0,W.jsx)(x,{elementsRef:p,children:X})})});function K(e,t){for(let n of e)if(t===n[1].value)return n}function q(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=K(r,e)?.[0],c=K(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var J=z.createContext(void 0);function Y(){let e=z.useContext(J);if(e===void 0)throw Error(_(65));return e}var X=z.forwardRef(function(e,t){let{className:a,disabled:s=!1,render:c,value:l,id:f,nativeButton:m=!0,style:_,...b}=e,{value:x,getTabPanelIdByValue:S,onValueChange:C,orientation:w,tabActivationDirection:T}=V(),{activateOnFocus:E,registerTabResizeObserverElement:ee,tabsListElement:k}=Y(),{highlightedIndex:A,onHighlightedIndexChange:j}=o(),N=D(f),P=g(e,N)||void 0,F=z.useMemo(()=>({disabled:s,id:P,value:l}),[s,P,l]),{compositeProps:I,compositeRef:te,index:L}=n({metadata:F}),R=l===x,B=z.useRef(!1),H=z.useRef(null),W=y(e=>{H.current?.(),H.current=e?ee(e):null});h(()=>{B.current?B.current=!1:R&&L>-1&&A!==L&&(k!=null&&i(k,r(p(k)))||s||j(L))},[R,L,A,j,s,k]);let{getButtonProps:G,buttonRef:K}=d({disabled:s,native:m,focusableWhenDisabled:!0}),q=S(l),J=z.useRef(!1);function X(e){C(l,O(v,e.nativeEvent,void 0,{activationDirection:`none`}))}function ne(e){R||s||X(e)}function re(e){R||s||E&&!J.current&&X(e)}function ie(e){if(R||s)return;J.current=e.button!==0;let t=p(e.currentTarget);function n(){J.current=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n)}t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n)}return M(`button`,e,{state:{disabled:s,active:R,orientation:w,tabActivationDirection:T},ref:[t,K,te,W],props:[I,{role:`tab`,"aria-controls":q,"aria-selected":R,id:P,onClick:ne,onFocus:re,onPointerDown:ie,[u]:R?``:void 0,onKeyDownCapture(){B.current=!0}},b,G],stateAttributesMapping:U})}),ne=`data-index`,re={...U,...l},ie=z.forwardRef(function(e,t){let{className:n,value:r,render:i,keepMounted:a=!1,style:o,...s}=e,{value:c,getTabIdByPanelValue:l,orientation:u,tabActivationDirection:d,registerMountedTabPanel:f}=V(),p=D(),{ref:m,index:g}=ee(),_=r===c,{mounted:v,transitionStatus:y,setMounted:b}=S(_),x=!v,C=l(r),w={hidden:x,orientation:u,tabActivationDirection:d,transitionStatus:y},T=z.useRef(null),O=M(`div`,e,{state:w,ref:[t,m,T],props:[{"aria-labelledby":C,hidden:x,id:p,role:`tabpanel`,tabIndex:_?0:-1,inert:E(!_),[ne]:g},s],stateAttributesMapping:re});return R({open:_,ref:T,onComplete(){_||b(!1)}}),h(()=>{if(!(p==null||x&&!a))return f(r,p)},[x,a,r,p,f]),!a&&!v?null:O}),ae=z.forwardRef(function(e,t){let{activateOnFocus:n=!1,className:r,loopFocus:i=!0,render:a,style:o,...s}=e,{orientation:c,setTabMap:l,tabActivationDirection:u}=V(),[d,f]=z.useState(0),[p,m]=z.useState(null),g=z.useRef(new Set),_=z.useRef(new Set),v=z.useRef(null);h(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{g.current.forEach(e=>{e()})});return v.current=e,p&&e.observe(p),_.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),v.current=null}},[p]);let b=y(e=>(g.current.add(e),()=>{g.current.delete(e)})),x=y(e=>(_.current.add(e),v.current?.observe(e),()=>{_.current.delete(e),v.current?.unobserve(e)})),S={orientation:c,tabActivationDirection:u},C={"aria-orientation":c===`vertical`?`vertical`:void 0,role:`tablist`},w=z.useMemo(()=>({activateOnFocus:n,registerIndicatorUpdateListener:b,registerTabResizeObserverElement:x,tabsListElement:p}),[n,b,x,p]);return(0,W.jsx)(J.Provider,{value:w,children:(0,W.jsx)(L,{render:a,className:r,style:o,state:S,refs:[t,m],props:[C,s],stateAttributesMapping:U,highlightedIndex:d,enableHomeAndEndKeys:!0,loopFocus:i,orientation:c,onHighlightedIndexChange:f,onMapChange:l,disabledIndices:P})})}),oe=(0,z.createContext)(void 0);function Z({className:e,onValueChange:t,...n}){let r=(0,z.useRef)(null);return(0,z.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,W.jsx)(oe,{value:r,children:(0,W.jsx)(G,{className:T(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function se({label:t,size:n,fill:r,thumbGroup:i,activateOnFocus:a=!0,className:o,children:s,...c}){return(0,W.jsxs)(ae,{className:C({size:n,fill:r,className:o}),"aria-label":t,activateOnFocus:a,...c,children:[(0,W.jsx)(e,{group:i}),s]})}function Q({className:e,children:t,...n}){let r=I(t);return(0,W.jsx)(X,{className:w(e),...n,children:r===void 0?t:(0,W.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":r,children:r})})}function ce({shown:e,render:t,ref:n,...r}){let i=(0,z.use)(oe),a=(0,z.useRef)(null);return(0,z.useLayoutEffect)(()=>{e&&a.current!==null&&i!==void 0&&(i.current??=F(),i.current.show(a.current))},[e,i]),k({defaultTagName:`div`,render:t,ref:n===void 0?a:[n,a],props:r})}function $({className:e,render:t,...n}){return(0,W.jsx)(ie,{className:T(`ui-tabs__panel`,b,e),render:(e,{hidden:n,transitionStatus:r})=>(0,W.jsx)(ce,{...e,render:t,shown:!n&&r!==`ending`}),...n})}var le={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},ue=t({ja:{basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function de(){let e=N(ue),t=[{id:`list`,name:e.list,text:e.listText},{id:`digest`,name:e.digest,text:e.digestText},{id:`talk`,name:e.talk,text:e.talkText},{id:`memo`,name:e.memo,text:e.memoText}],[n,r]=(0,z.useState)(`digest`);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(j,{title:e.basic,note:e.basicNote,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

const pages = [
  {
    id: "list",
    name: "確認リスト",
    text: "導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。",
  },
  {
    id: "digest",
    name: "要点",
    text: "来月の導入に向けて、見積もりを2案で提出することになりました。",
  },
  {
    id: "talk",
    name: "文字起こし",
    text: "「まずは現場の声を聞かせてください」という一言から始まりました。",
  },
  { id: "memo", name: "メモ", text: "次回は開発チームにも声をかける。" },
] as const;

<Tabs defaultValue="digest">
  <TabsList label="表示の切り替え">
    {pages.map(({ id, name }) => (
      <TabsTab key={id} value={id}>
        {name}
      </TabsTab>
    ))}
  </TabsList>
  {pages.map(({ id, text }) => (
    <TabsPanel key={id} value={id}>
      {text}
    </TabsPanel>
  ))}
</Tabs>`,zh:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

const pages = [
  {
    id: "list",
    name: "确认清单",
    text: "需要确认三点：上线时间、分工，以及与现有系统的衔接。",
  },
  {
    id: "digest",
    name: "要点",
    text: "为了下个月上线，决定提交两个报价方案。",
  },
  {
    id: "talk",
    name: "逐字记录",
    text: "会议从一句“先听听一线的声音”开始。",
  },
  { id: "memo", name: "备忘", text: "下次也叫上开发团队。" },
] as const;

<Tabs defaultValue="digest">
  <TabsList label="切换视图">
    {pages.map(({ id, name }) => (
      <TabsTab key={id} value={id}>
        {name}
      </TabsTab>
    ))}
  </TabsList>
  {pages.map(({ id, text }) => (
    <TabsPanel key={id} value={id}>
      {text}
    </TabsPanel>
  ))}
</Tabs>`,en:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

const pages = [
  {
    id: "list",
    name: "Checklist",
    text: "Three things to confirm: the launch date, who does what, and how it connects to what exists.",
  },
  {
    id: "digest",
    name: "Key points",
    text: "We agreed to send two quotes ahead of next month’s launch.",
  },
  {
    id: "talk",
    name: "Transcript",
    text: "It began with “Let us hear from the people who use it first.”",
  },
  { id: "memo", name: "Notes", text: "Bring in the developers next time." },
] as const;

<Tabs defaultValue="digest">
  <TabsList label="Switch the view">
    {pages.map(({ id, name }) => (
      <TabsTab key={id} value={id}>
        {name}
      </TabsTab>
    ))}
  </TabsList>
  {pages.map(({ id, text }) => (
    <TabsPanel key={id} value={id}>
      {text}
    </TabsPanel>
  ))}
</Tabs>`},children:(0,W.jsxs)(Z,{defaultValue:`digest`,children:[(0,W.jsx)(se,{label:e.switch,children:t.map(({id:e,name:t})=>(0,W.jsx)(Q,{value:e,children:t},e))}),t.map(({id:e,text:t})=>(0,W.jsx)($,{value:e,children:t},e))]})}),(0,W.jsx)(j,{title:e.withDisabled,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

<Tabs defaultValue="list">
  <TabsList label="表示の切り替え" size="compact">
    <TabsTab value="list">確認リスト</TabsTab>
    <TabsTab value="digest">要点</TabsTab>
    <TabsTab value="talk" disabled>
      文字起こし
    </TabsTab>
  </TabsList>
  <TabsPanel value="list">3件の確認事項があります。</TabsPanel>
  <TabsPanel value="digest">要点は会議のあとに届きます。</TabsPanel>
</Tabs>`,zh:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

<Tabs defaultValue="list">
  <TabsList label="切换视图" size="compact">
    <TabsTab value="list">确认清单</TabsTab>
    <TabsTab value="digest">要点</TabsTab>
    <TabsTab value="talk" disabled>
      逐字记录
    </TabsTab>
  </TabsList>
  <TabsPanel value="list">有 3 项需要确认。</TabsPanel>
  <TabsPanel value="digest">要点会在会后送达。</TabsPanel>
</Tabs>`,en:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

<Tabs defaultValue="list">
  <TabsList label="Switch the view" size="compact">
    <TabsTab value="list">Checklist</TabsTab>
    <TabsTab value="digest">Key points</TabsTab>
    <TabsTab value="talk" disabled>
      Transcript
    </TabsTab>
  </TabsList>
  <TabsPanel value="list">There are three things to confirm.</TabsPanel>
  <TabsPanel value="digest">The key points arrive after the meeting.</TabsPanel>
</Tabs>`},children:(0,W.jsxs)(Z,{defaultValue:`list`,children:[(0,W.jsxs)(se,{label:e.switch,size:`compact`,children:[(0,W.jsx)(Q,{value:`list`,children:e.list}),(0,W.jsx)(Q,{value:`digest`,children:e.digest}),(0,W.jsx)(Q,{value:`talk`,disabled:!0,children:e.talk})]}),(0,W.jsx)($,{value:`list`,children:e.three}),(0,W.jsx)($,{value:`digest`,children:e.later})]})}),(0,W.jsx)(j,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

type Page = "list" | "digest" | "talk" | "memo";

const pages = [
  {
    id: "list",
    name: "確認リスト",
    text: "導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。",
  },
  {
    id: "digest",
    name: "要点",
    text: "来月の導入に向けて、見積もりを2案で提出することになりました。",
  },
  {
    id: "talk",
    name: "文字起こし",
    text: "「まずは現場の声を聞かせてください」という一言から始まりました。",
  },
  { id: "memo", name: "メモ", text: "次回は開発チームにも声をかける。" },
] as const;
const [page, setPage] = useState<Page>("digest");

<div>
  <Tabs value={page} onValueChange={setPage}>
    <TabsList label="会議の情報" fill>
      {pages.map(({ id, name }) => (
        <TabsTab key={id} value={id}>
          {name}
        </TabsTab>
      ))}
    </TabsList>
    {pages.map(({ id, text }) => (
      <TabsPanel key={id} value={id}>
        {text}
      </TabsPanel>
    ))}
  </Tabs>
</div>`,zh:`import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

type Page = "list" | "digest" | "talk" | "memo";

const pages = [
  {
    id: "list",
    name: "确认清单",
    text: "需要确认三点：上线时间、分工，以及与现有系统的衔接。",
  },
  {
    id: "digest",
    name: "要点",
    text: "为了下个月上线，决定提交两个报价方案。",
  },
  {
    id: "talk",
    name: "逐字记录",
    text: "会议从一句“先听听一线的声音”开始。",
  },
  { id: "memo", name: "备忘", text: "下次也叫上开发团队。" },
] as const;
const [page, setPage] = useState<Page>("digest");

<div>
  <Tabs value={page} onValueChange={setPage}>
    <TabsList label="会议信息" fill>
      {pages.map(({ id, name }) => (
        <TabsTab key={id} value={id}>
          {name}
        </TabsTab>
      ))}
    </TabsList>
    {pages.map(({ id, text }) => (
      <TabsPanel key={id} value={id}>
        {text}
      </TabsPanel>
    ))}
  </Tabs>
</div>`,en:`import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

type Page = "list" | "digest" | "talk" | "memo";

const pages = [
  {
    id: "list",
    name: "Checklist",
    text: "Three things to confirm: the launch date, who does what, and how it connects to what exists.",
  },
  {
    id: "digest",
    name: "Key points",
    text: "We agreed to send two quotes ahead of next month’s launch.",
  },
  {
    id: "talk",
    name: "Transcript",
    text: "It began with “Let us hear from the people who use it first.”",
  },
  { id: "memo", name: "Notes", text: "Bring in the developers next time." },
] as const;
const [page, setPage] = useState<Page>("digest");

<div>
  <Tabs value={page} onValueChange={setPage}>
    <TabsList label="About the meeting" fill>
      {pages.map(({ id, name }) => (
        <TabsTab key={id} value={id}>
          {name}
        </TabsTab>
      ))}
    </TabsList>
    {pages.map(({ id, text }) => (
      <TabsPanel key={id} value={id}>
        {text}
      </TabsPanel>
    ))}
  </Tabs>
</div>`},children:(0,W.jsx)(`div`,{className:`pv-tabs-side`,children:(0,W.jsxs)(Z,{value:n,onValueChange:r,children:[(0,W.jsx)(se,{label:e.info,fill:!0,children:t.map(({id:e,name:t})=>(0,W.jsx)(Q,{value:e,children:t},e))}),t.map(({id:e,text:t})=>(0,W.jsx)($,{value:e,children:t},e))]})})})]})}export{de as default,le as meta};