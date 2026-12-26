import{Bs as e,Ho as t,Hs as n,Ic as r,Js as i,Lc as a,Ls as o,Ma as s,Na as c,Os as l,Qo as u,Ro as d,Sa as f,Ti as p,Ws as m,Xa as h,Xs as g,Ys as _,Zo as v,Zs as y,_a as b,_s as x,ao as S,ba as C,bo as w,ea as T,ei as E,ga as D,ho as O,ic as k,ja as A,ni as j,oc as M,rc as N,rs as ee,s as P,sc as F,uc as I,vs as L,xa as R,xo as z}from"./index-tch2V-rW.js";var B=a(r(),1),V=B.createContext(void 0);function H(){let e=B.useContext(V);if(e===void 0)throw Error(_(64));return e}var U=`data-activation-direction`,W={tabActivationDirection:e=>({[U]:e})},G=N(),K=B.forwardRef(function(e,n){let{className:r,defaultValue:i=0,onValueChange:a,orientation:o=`horizontal`,render:s,value:c,style:l,...u}=e,p=e.defaultValue!==void 0,m=B.useRef([]),[h,_]=B.useState(()=>new Map),[b,x]=f({controlled:c,default:i,name:`Tabs`,state:`value`}),S=c!==void 0,[C,w]=B.useState(()=>new Map),T=B.useRef(void 0),E=B.useCallback(e=>q(C,e)?.[0]??null,[C]),[D,O]=B.useState(()=>({previousValue:b,tabActivationDirection:`none`})),{previousValue:k,tabActivationDirection:A}=D,j=A,M=b;k!==b&&(j=J(k,b,o,C),k!=null&&b!=null&&q(C,b)==null&&(M=k));let N=k!==M||A!==j;g(()=>{N&&O({previousValue:M,tabActivationDirection:j})},[M,N,j]);let P=y((e,t)=>{t.activationDirection=J(b,e,o,C),a?.(e,t),t.isCanceled||x(()=>e)}),I=y((e,t)=>{a?.(e,ee(t,void 0,void 0,{activationDirection:`none`}))}),L=y((e,t)=>(_(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{_(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),z=B.useCallback(e=>h.get(e),[h]),H=B.useCallback(e=>q(C,e)?.[1].id,[C]),U=B.useMemo(()=>({getTabElementBySelectedValue:E,getTabIdByPanelValue:H,getTabPanelIdByValue:z,onValueChange:P,orientation:o,registerMountedTabPanel:L,setTabMap:w,tabActivationDirection:j,value:b}),[E,H,z,P,o,L,w,j,b]),K=B.useRef(!p),Y=B.useRef(i),X=B.useRef(p);g(()=>{if(S)return;function e(e,t){x(()=>e),O({previousValue:e,tabActivationDirection:`none`}),I(e,t),K.current=!1}if(C.size===0){b!==null&&T.current?.isConnected===!1&&e(null,v);return}T.current=C.keys().next().value;let n=q(C,b)?.[1],r=n?.disabled,i=n==null&&b!==null;if(!r&&b===Y.current&&(X.current=!1),X.current&&r&&b===Y.current)return;let a=K.current;if(r||i){let n=null;for(let e of C.values())if(!e.disabled){n=e.value??null;break}if(b===n){K.current=!1;return}let i=v;a?i=t:r&&(i=d),e(n,i)}else a&&n!=null&&(I(b,t),K.current=!1)},[S,I,x,C,b]);let Z=F(`div`,e,{state:{orientation:o,tabActivationDirection:j},ref:n,props:u,stateAttributesMapping:W});return(0,G.jsx)(V.Provider,{value:U,children:(0,G.jsx)(R,{elementsRef:m,children:Z})})});function q(e,t){for(let n of e)if(t===n[1].value)return n}function J(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=q(r,e)?.[0],c=q(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var Y=B.createContext(void 0);function X(){let e=B.useContext(Y);if(e===void 0)throw Error(_(65));return e}var Z=B.forwardRef(function(t,r){let{className:a,disabled:o=!1,render:s,value:d,id:f,nativeButton:p=!0,style:_,...v}=t,{value:b,getTabPanelIdByValue:x,onValueChange:S,orientation:C,tabActivationDirection:w}=H(),{activateOnFocus:T,registerTabResizeObserverElement:E,tabsListElement:D}=X(),{highlightedIndex:k,onHighlightedIndexChange:j}=i(),M=O(f),N=h(t,M)||void 0,P=B.useMemo(()=>({disabled:o,id:N,value:d}),[o,N,d]),{compositeProps:I,compositeRef:L,index:R}=A({metadata:P}),z=d===b,V=B.useRef(!1),U=B.useRef(null),G=y(e=>{U.current?.(),U.current=e?E(e):null});g(()=>{V.current?V.current=!1:z&&R>-1&&k!==R&&(D!=null&&n(D,e(m(D)))||o||j(R))},[z,R,k,j,o,D]);let{getButtonProps:K,buttonRef:q}=l({disabled:o,native:p,focusableWhenDisabled:!0}),J=x(d),Y=B.useRef(!1);function Z(e){S(d,ee(u,e.nativeEvent,void 0,{activationDirection:`none`}))}function te(e){z||o||Z(e)}function ne(e){z||o||T&&!Y.current&&Z(e)}function re(e){if(z||o)return;Y.current=e.button!==0;let t=m(e.currentTarget);function n(){Y.current=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n)}t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n)}return F(`button`,t,{state:{disabled:o,active:z,orientation:C,tabActivationDirection:w},ref:[r,q,L,G],props:[I,{role:`tab`,"aria-controls":J,"aria-selected":z,id:N,onClick:te,onFocus:ne,onPointerDown:re,[c]:z?``:void 0,onKeyDownCapture(){V.current=!0}},v,K],stateAttributesMapping:W})}),te=`data-index`,ne={...W,...o},re=B.forwardRef(function(e,t){let{className:n,value:r,render:i,keepMounted:a=!1,style:o,...c}=e,{value:l,getTabIdByPanelValue:u,orientation:d,tabActivationDirection:f,registerMountedTabPanel:p}=H(),m=O(),{ref:h,index:_}=s(),v=r===l,{mounted:y,transitionStatus:b,setMounted:x}=z(v),C=!y,T=u(r),E={hidden:C,orientation:d,tabActivationDirection:f,transitionStatus:b},D=B.useRef(null),k=F(`div`,e,{state:E,ref:[t,h,D],props:[{"aria-labelledby":T,hidden:C,id:m,role:`tabpanel`,tabIndex:v?0:-1,inert:S(!v),[te]:_},c],stateAttributesMapping:ne});return w({open:v,ref:D,onComplete(){v||x(!1)}}),g(()=>{if(!(m==null||C&&!a))return p(r,m)},[C,a,r,m,p]),!a&&!y?null:k}),ie=B.forwardRef(function(e,t){let{activateOnFocus:n=!1,className:r,loopFocus:i=!0,render:a,style:o,...s}=e,{orientation:c,setTabMap:l,tabActivationDirection:u}=H(),[d,f]=B.useState(0),[p,m]=B.useState(null),h=B.useRef(new Set),_=B.useRef(new Set),v=B.useRef(null);g(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{h.current.forEach(e=>{e()})});return v.current=e,p&&e.observe(p),_.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),v.current=null}},[p]);let b=y(e=>(h.current.add(e),()=>{h.current.delete(e)})),x=y(e=>(_.current.add(e),v.current?.observe(e),()=>{_.current.delete(e),v.current?.unobserve(e)})),S={orientation:c,tabActivationDirection:u},w={"aria-orientation":c===`vertical`?`vertical`:void 0,role:`tablist`},T=B.useMemo(()=>({activateOnFocus:n,registerIndicatorUpdateListener:b,registerTabResizeObserverElement:x,tabsListElement:p}),[n,b,x,p]);return(0,G.jsx)(Y.Provider,{value:T,children:(0,G.jsx)(C,{render:a,className:r,style:o,state:S,refs:[t,m],props:[w,s],stateAttributesMapping:W,highlightedIndex:d,enableHomeAndEndKeys:!0,loopFocus:i,orientation:c,onHighlightedIndexChange:f,onMapChange:l,disabledIndices:I})})}),ae=(0,B.createContext)(void 0);function oe({className:e,onValueChange:t,...n}){let r=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,G.jsx)(ae,{value:r,children:(0,G.jsx)(K,{className:k(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function se({label:e,size:t,fill:n,thumbGroup:r,activateOnFocus:i=!0,className:a,children:o,...s}){return(0,G.jsxs)(ie,{className:b({size:t,fill:n,className:a}),"aria-label":e,activateOnFocus:i,...s,children:[(0,G.jsx)(T,{group:r}),o]})}function Q({className:e,children:t,...n}){let r=p(t);return(0,G.jsx)(Z,{className:D(e),...n,children:r===void 0?t:(0,G.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":r,children:r})})}function ce({shown:e,render:t,ref:n,...r}){let i=(0,B.use)(ae),a=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>{e&&a.current!==null&&i!==void 0&&(i.current??=L(),i.current.show(a.current))},[e,i]),M({defaultTagName:`div`,render:t,ref:n===void 0?a:[n,a],props:r})}function $({className:e,render:t,...n}){return(0,G.jsx)(re,{className:k(`ui-tabs__panel`,x,e),render:(e,{hidden:n,transitionStatus:r})=>(0,G.jsx)(ce,{...e,render:t,shown:!n&&r!==`ending`}),...n})}var le={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},ue=E({ja:{basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function de(){let e=j(ue),t=[{id:`list`,name:e.list,text:e.listText},{id:`digest`,name:e.digest,text:e.digestText},{id:`talk`,name:e.talk,text:e.talkText},{id:`memo`,name:e.memo,text:e.memoText}],[n,r]=(0,B.useState)(`digest`);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(P,{title:e.basic,note:e.basicNote,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
</Tabs>`},children:(0,G.jsxs)(oe,{defaultValue:`digest`,children:[(0,G.jsx)(se,{label:e.switch,children:t.map(({id:e,name:t})=>(0,G.jsx)(Q,{value:e,children:t},e))}),t.map(({id:e,text:t})=>(0,G.jsx)($,{value:e,children:t},e))]})}),(0,G.jsx)(P,{title:e.withDisabled,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
</Tabs>`},children:(0,G.jsxs)(oe,{defaultValue:`list`,children:[(0,G.jsxs)(se,{label:e.switch,size:`compact`,children:[(0,G.jsx)(Q,{value:`list`,children:e.list}),(0,G.jsx)(Q,{value:`digest`,children:e.digest}),(0,G.jsx)(Q,{value:`talk`,disabled:!0,children:e.talk})]}),(0,G.jsx)($,{value:`list`,children:e.three}),(0,G.jsx)($,{value:`digest`,children:e.later})]})}),(0,G.jsx)(P,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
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
</div>`},children:(0,G.jsx)(`div`,{className:`pv-tabs-side`,children:(0,G.jsxs)(oe,{value:n,onValueChange:r,children:[(0,G.jsx)(se,{label:e.info,fill:!0,children:t.map(({id:e,name:t})=>(0,G.jsx)(Q,{value:e,children:t},e))}),t.map(({id:e,text:t})=>(0,G.jsx)($,{value:e,children:t},e))]})})})]})}export{de as default,le as meta};