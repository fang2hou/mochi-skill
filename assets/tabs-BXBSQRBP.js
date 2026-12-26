import{Ca as e,Cs as t,Da as n,Do as r,Ea as i,Eo as a,Fs as o,Gc as s,Jo as c,Kc as l,La as u,Oa as d,Ra as f,Sa as p,Wo as m,Ws as h,Ys as g,Zs as _,_c as v,ci as y,dc as b,do as x,ic as S,is as C,ji as w,ls as T,mc as E,mr as D,nc as O,no as k,oa as A,oi as j,pc as M,qs as N,rc as P,rs as F,tc as I,uc as L,ws as R,xo as z,za as B}from"./index-DxttYhgb.js";var V=l(s(),1),H=V.createContext(void 0);function U(){let e=V.useContext(H);if(e===void 0)throw Error(O(64));return e}var W=`data-activation-direction`,G={tabActivationDirection:e=>({[W]:e})},K=L(),q=V.forwardRef(function(e,t){let{className:r,defaultValue:i=0,onValueChange:a,orientation:o=`horizontal`,render:s,value:l,style:u,...f}=e,p=e.defaultValue!==void 0,h=V.useRef([]),[g,_]=V.useState(()=>new Map),[v,y]=d({controlled:l,default:i,name:`Tabs`,state:`value`}),b=l!==void 0,[x,C]=V.useState(()=>new Map),w=V.useRef(void 0),D=V.useCallback(e=>J(x,e)?.[0]??null,[x]),[O,k]=V.useState(()=>({previousValue:v,tabActivationDirection:`none`})),{previousValue:A,tabActivationDirection:j}=O,M=j,N=v;A!==v&&(M=Y(A,v,o,x),A!=null&&v!=null&&J(x,v)==null&&(N=A));let I=A!==N||j!==M;P(()=>{I&&k({previousValue:N,tabActivationDirection:M})},[N,I,M]);let L=S((e,t)=>{t.activationDirection=Y(v,e,o,x),a?.(e,t),t.isCanceled||y(()=>e)}),R=S((e,t)=>{a?.(e,T(t,void 0,void 0,{activationDirection:`none`}))}),z=S((e,t)=>(_(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{_(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),B=V.useCallback(e=>g.get(e),[g]),U=V.useCallback(e=>J(x,e)?.[1].id,[x]),W=V.useMemo(()=>({getTabElementBySelectedValue:D,getTabIdByPanelValue:U,getTabPanelIdByValue:B,onValueChange:L,orientation:o,registerMountedTabPanel:z,setTabMap:C,tabActivationDirection:M,value:v}),[D,U,B,L,o,z,C,M,v]),q=V.useRef(!p),X=V.useRef(i),ee=V.useRef(p);P(()=>{if(b)return;function e(e,t){y(()=>e),k({previousValue:e,tabActivationDirection:`none`}),R(e,t),q.current=!1}if(x.size===0){v!==null&&w.current?.isConnected===!1&&e(null,F);return}w.current=x.keys().next().value;let t=J(x,v)?.[1],n=t?.disabled,r=t==null&&v!==null;if(!n&&v===X.current&&(ee.current=!1),ee.current&&n&&v===X.current)return;let i=q.current;if(n||r){let t=null;for(let e of x.values())if(!e.disabled){t=e.value??null;break}if(v===t){q.current=!1;return}let r=F;i?r=c:n&&(r=m),e(t,r)}else i&&t!=null&&(R(v,c),q.current=!1)},[b,R,y,x,v]);let Z=E(`div`,e,{state:{orientation:o,tabActivationDirection:M},ref:t,props:f,stateAttributesMapping:G});return(0,K.jsx)(H.Provider,{value:W,children:(0,K.jsx)(n,{elementsRef:h,children:Z})})});function J(e,t){for(let n of e)if(t===n[1].value)return n}function Y(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=J(r,e)?.[0],c=J(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var X=V.createContext(void 0);function ee(){let e=V.useContext(X);if(e===void 0)throw Error(O(65));return e}var Z=V.forwardRef(function(e,t){let{className:n,disabled:r=!1,render:i,value:a,id:s,nativeButton:c=!0,style:l,...d}=e,{value:f,getTabPanelIdByValue:p,onValueChange:m,orientation:h,tabActivationDirection:v}=U(),{activateOnFocus:y,registerTabResizeObserverElement:b,tabsListElement:x}=ee(),{highlightedIndex:w,onHighlightedIndexChange:D}=I(),O=z(s),A=k(e,O)||void 0,j=V.useMemo(()=>({disabled:r,id:A,value:a}),[r,A,a]),{compositeProps:M,compositeRef:F,index:L}=u({metadata:j}),R=a===f,H=V.useRef(!1),W=V.useRef(null),K=S(e=>{W.current?.(),W.current=e?b(e):null});P(()=>{H.current?H.current=!1:R&&L>-1&&w!==L&&(x!=null&&g(x,N(_(x)))||r||D(L))},[R,L,w,D,r,x]);let{getButtonProps:q,buttonRef:J}=o({disabled:r,native:c,focusableWhenDisabled:!0}),Y=p(a),X=V.useRef(!1);function Z(e){m(a,T(C,e.nativeEvent,void 0,{activationDirection:`none`}))}function te(e){R||r||Z(e)}function ne(e){R||r||y&&!X.current&&Z(e)}function re(e){if(R||r)return;X.current=e.button!==0;let t=_(e.currentTarget);function n(){X.current=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n)}t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n)}return E(`button`,e,{state:{disabled:r,active:R,orientation:h,tabActivationDirection:v},ref:[t,J,F,K],props:[M,{role:`tab`,"aria-controls":Y,"aria-selected":R,id:A,onClick:te,onFocus:ne,onPointerDown:re,[B]:R?``:void 0,onKeyDownCapture(){H.current=!0}},d,q],stateAttributesMapping:G})}),te=`data-index`,ne={...G,...h},re=V.forwardRef(function(e,t){let{className:n,value:i,render:o,keepMounted:s=!1,style:c,...l}=e,{value:u,getTabIdByPanelValue:d,orientation:p,tabActivationDirection:m,registerMountedTabPanel:h}=U(),g=z(),{ref:_,index:v}=f(),y=i===u,{mounted:b,transitionStatus:S,setMounted:C}=r(y),w=!b,T=d(i),D={hidden:w,orientation:p,tabActivationDirection:m,transitionStatus:S},O=V.useRef(null),k=E(`div`,e,{state:D,ref:[t,_,O],props:[{"aria-labelledby":T,hidden:w,id:g,role:`tabpanel`,tabIndex:y?0:-1,inert:x(!y),[te]:v},l],stateAttributesMapping:ne});return a({open:y,ref:O,onComplete(){y||C(!1)}}),P(()=>{if(!(g==null||w&&!s))return h(i,g)},[w,s,i,g,h]),!s&&!b?null:k}),ie=V.forwardRef(function(e,t){let{activateOnFocus:n=!1,className:r,loopFocus:a=!0,render:o,style:s,...c}=e,{orientation:l,setTabMap:u,tabActivationDirection:d}=U(),[f,p]=V.useState(0),[m,h]=V.useState(null),g=V.useRef(new Set),_=V.useRef(new Set),y=V.useRef(null);P(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{g.current.forEach(e=>{e()})});return y.current=e,m&&e.observe(m),_.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),y.current=null}},[m]);let b=S(e=>(g.current.add(e),()=>{g.current.delete(e)})),x=S(e=>(_.current.add(e),y.current?.observe(e),()=>{_.current.delete(e),y.current?.unobserve(e)})),C={orientation:l,tabActivationDirection:d},w={"aria-orientation":l===`vertical`?`vertical`:void 0,role:`tablist`},T=V.useMemo(()=>({activateOnFocus:n,registerIndicatorUpdateListener:b,registerTabResizeObserverElement:x,tabsListElement:m}),[n,b,x,m]);return(0,K.jsx)(X.Provider,{value:T,children:(0,K.jsx)(i,{render:o,className:r,style:s,state:C,refs:[t,h],props:[w,c],stateAttributesMapping:G,highlightedIndex:f,enableHomeAndEndKeys:!0,loopFocus:a,orientation:l,onHighlightedIndexChange:p,onMapChange:u,disabledIndices:v})})}),ae=(0,V.createContext)(void 0);function oe({className:e,onValueChange:t,...n}){let r=(0,V.useRef)(null);return(0,V.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,K.jsx)(ae,{value:r,children:(0,K.jsx)(q,{className:b(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function se({label:t,size:n,fill:r,thumbGroup:i,activateOnFocus:a=!0,className:o,children:s,...c}){return(0,K.jsxs)(ie,{className:e({size:n,fill:r,className:o}),"aria-label":t,activateOnFocus:a,...c,children:[(0,K.jsx)(A,{group:i}),s]})}function Q({className:e,children:t,...n}){let r=w(t);return(0,K.jsx)(Z,{className:p(e),...n,children:r===void 0?t:(0,K.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":r,children:r})})}function ce({shown:e,render:t,ref:n,...r}){let i=(0,V.use)(ae),a=(0,V.useRef)(null);return(0,V.useLayoutEffect)(()=>{e&&a.current!==null&&i!==void 0&&(i.current??=R(),i.current.show(a.current))},[e,i]),M({defaultTagName:`div`,render:t,ref:n===void 0?a:[n,a],props:r})}function $({className:e,render:n,...r}){return(0,K.jsx)(re,{className:b(`ui-tabs__panel`,t,e),render:(e,{hidden:t,transitionStatus:r})=>(0,K.jsx)(ce,{...e,render:n,shown:!t&&r!==`ending`}),...r})}var le={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},ue=j({ja:{basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function de(){let e=y(ue),t=[{id:`list`,name:e.list,text:e.listText},{id:`digest`,name:e.digest,text:e.digestText},{id:`talk`,name:e.talk,text:e.talkText},{id:`memo`,name:e.memo,text:e.memoText}],[n,r]=(0,V.useState)(`digest`);return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(D,{title:e.basic,note:e.basicNote,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
</Tabs>`},children:(0,K.jsxs)(oe,{defaultValue:`digest`,children:[(0,K.jsx)(se,{label:e.switch,children:t.map(({id:e,name:t})=>(0,K.jsx)(Q,{value:e,children:t},e))}),t.map(({id:e,text:t})=>(0,K.jsx)($,{value:e,children:t},e))]})}),(0,K.jsx)(D,{title:e.withDisabled,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
</Tabs>`},children:(0,K.jsxs)(oe,{defaultValue:`list`,children:[(0,K.jsxs)(se,{label:e.switch,size:`compact`,children:[(0,K.jsx)(Q,{value:`list`,children:e.list}),(0,K.jsx)(Q,{value:`digest`,children:e.digest}),(0,K.jsx)(Q,{value:`talk`,disabled:!0,children:e.talk})]}),(0,K.jsx)($,{value:`list`,children:e.three}),(0,K.jsx)($,{value:`digest`,children:e.later})]})}),(0,K.jsx)(D,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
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
</div>`},children:(0,K.jsx)(`div`,{className:`pv-tabs-side`,children:(0,K.jsxs)(oe,{value:n,onValueChange:r,children:[(0,K.jsx)(se,{label:e.info,fill:!0,children:t.map(({id:e,name:t})=>(0,K.jsx)(Q,{value:e,children:t},e))}),t.map(({id:e,text:t})=>(0,K.jsx)($,{value:e,children:t},e))]})})})]})}export{de as default,le as meta};