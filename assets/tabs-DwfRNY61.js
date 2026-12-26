import{$o as e,$s as t,Bo as n,Bs as r,Ca as i,Co as a,Di as o,Fa as s,Gs as c,Hc as l,Na as u,Pa as d,Qa as f,Qs as p,Sa as m,So as h,Us as g,Vc as _,Wo as v,Zs as y,_o as b,as as x,bs as S,ec as C,es as w,ii as T,js as E,lc as D,na as O,ni as k,oc as A,pc as j,qs as M,s as N,sc as P,so as F,uc as I,va as L,wa as ee,ya as R,ys as z}from"./index-DhEqkKWZ.js";var B=l(_(),1),V=B.createContext(void 0);function H(){let e=B.useContext(V);if(e===void 0)throw Error(p(64));return e}var U=`data-activation-direction`,W={tabActivationDirection:e=>({[U]:e})},G=A(),K=B.forwardRef(function(r,a){let{className:o,defaultValue:s=0,onValueChange:c,orientation:l=`horizontal`,render:u,value:d,style:f,...p}=r,m=r.defaultValue!==void 0,h=B.useRef([]),[g,_]=B.useState(()=>new Map),[y,b]=ee({controlled:d,default:s,name:`Tabs`,state:`value`}),S=d!==void 0,[w,T]=B.useState(()=>new Map),E=B.useRef(void 0),D=B.useCallback(e=>q(w,e)?.[0]??null,[w]),[O,k]=B.useState(()=>({previousValue:y,tabActivationDirection:`none`})),{previousValue:A,tabActivationDirection:j}=O,M=j,N=y;A!==y&&(M=J(A,y,l,w),A!=null&&y!=null&&q(w,y)==null&&(N=A));let P=A!==N||j!==M;t(()=>{P&&k({previousValue:N,tabActivationDirection:M})},[N,P,M]);let F=C((e,t)=>{t.activationDirection=J(y,e,l,w),c?.(e,t),t.isCanceled||b(()=>e)}),L=C((e,t)=>{c?.(e,x(t,void 0,void 0,{activationDirection:`none`}))}),R=C((e,t)=>(_(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{_(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),z=B.useCallback(e=>g.get(e),[g]),H=B.useCallback(e=>q(w,e)?.[1].id,[w]),U=B.useMemo(()=>({getTabElementBySelectedValue:D,getTabIdByPanelValue:H,getTabPanelIdByValue:z,onValueChange:F,orientation:l,registerMountedTabPanel:R,setTabMap:T,tabActivationDirection:M,value:y}),[D,H,z,F,l,R,T,M,y]),K=B.useRef(!m),Y=B.useRef(s),X=B.useRef(m);t(()=>{if(S)return;function t(e,t){b(()=>e),k({previousValue:e,tabActivationDirection:`none`}),L(e,t),K.current=!1}if(w.size===0){y!==null&&E.current?.isConnected===!1&&t(null,e);return}E.current=w.keys().next().value;let r=q(w,y)?.[1],i=r?.disabled,a=r==null&&y!==null;if(!i&&y===Y.current&&(X.current=!1),X.current&&i&&y===Y.current)return;let o=K.current;if(i||a){let r=null;for(let e of w.values())if(!e.disabled){r=e.value??null;break}if(y===r){K.current=!1;return}let a=e;o?a=v:i&&(a=n),t(r,a)}else o&&r!=null&&(L(y,v),K.current=!1)},[S,L,b,w,y]);let Z=I(`div`,r,{state:{orientation:l,tabActivationDirection:M},ref:a,props:p,stateAttributesMapping:W});return(0,G.jsx)(V.Provider,{value:U,children:(0,G.jsx)(i,{elementsRef:h,children:Z})})});function q(e,t){for(let n of e)if(t===n[1].value)return n}function J(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=q(r,e)?.[0],c=q(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var Y=B.createContext(void 0);function X(){let e=B.useContext(Y);if(e===void 0)throw Error(p(65));return e}var Z=B.forwardRef(function(e,n){let{className:r,disabled:i=!1,render:a,value:o,id:l,nativeButton:d=!0,style:p,...m}=e,{value:h,getTabPanelIdByValue:_,onValueChange:v,orientation:S,tabActivationDirection:T}=H(),{activateOnFocus:D,registerTabResizeObserverElement:O,tabsListElement:k}=X(),{highlightedIndex:A,onHighlightedIndexChange:j}=y(),N=b(l),P=f(e,N)||void 0,F=B.useMemo(()=>({disabled:i,id:P,value:o}),[i,P,o]),{compositeProps:L,compositeRef:ee,index:R}=u({metadata:F}),z=o===h,V=B.useRef(!1),U=B.useRef(null),G=C(e=>{U.current?.(),U.current=e?O(e):null});t(()=>{V.current?V.current=!1:z&&R>-1&&A!==R&&(k!=null&&c(k,g(M(k)))||i||j(R))},[z,R,A,j,i,k]);let{getButtonProps:K,buttonRef:q}=E({disabled:i,native:d,focusableWhenDisabled:!0}),J=_(o),Y=B.useRef(!1);function Z(e){v(o,x(w,e.nativeEvent,void 0,{activationDirection:`none`}))}function te(e){z||i||Z(e)}function ne(e){z||i||D&&!Y.current&&Z(e)}function re(e){if(z||i)return;Y.current=e.button!==0;let t=M(e.currentTarget);function n(){Y.current=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n)}t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n)}return I(`button`,e,{state:{disabled:i,active:z,orientation:S,tabActivationDirection:T},ref:[n,q,ee,G],props:[L,{role:`tab`,"aria-controls":J,"aria-selected":z,id:P,onClick:te,onFocus:ne,onPointerDown:re,[s]:z?``:void 0,onKeyDownCapture(){V.current=!0}},m,K],stateAttributesMapping:W})}),te=`data-index`,ne={...W,...r},re=B.forwardRef(function(e,n){let{className:r,value:i,render:o,keepMounted:s=!1,style:c,...l}=e,{value:u,getTabIdByPanelValue:f,orientation:p,tabActivationDirection:m,registerMountedTabPanel:g}=H(),_=b(),{ref:v,index:y}=d(),x=i===u,{mounted:S,transitionStatus:C,setMounted:w}=a(x),T=!S,E=f(i),D={hidden:T,orientation:p,tabActivationDirection:m,transitionStatus:C},O=B.useRef(null),k=I(`div`,e,{state:D,ref:[n,v,O],props:[{"aria-labelledby":E,hidden:T,id:_,role:`tabpanel`,tabIndex:x?0:-1,inert:F(!x),[te]:y},l],stateAttributesMapping:ne});return h({open:x,ref:O,onComplete(){x||w(!1)}}),t(()=>{if(!(_==null||T&&!s))return g(i,_)},[T,s,i,_,g]),!s&&!S?null:k}),ie=B.forwardRef(function(e,n){let{activateOnFocus:r=!1,className:i,loopFocus:a=!0,render:o,style:s,...c}=e,{orientation:l,setTabMap:u,tabActivationDirection:d}=H(),[f,p]=B.useState(0),[h,g]=B.useState(null),_=B.useRef(new Set),v=B.useRef(new Set),y=B.useRef(null);t(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{_.current.forEach(e=>{e()})});return y.current=e,h&&e.observe(h),v.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),y.current=null}},[h]);let b=C(e=>(_.current.add(e),()=>{_.current.delete(e)})),x=C(e=>(v.current.add(e),y.current?.observe(e),()=>{v.current.delete(e),y.current?.unobserve(e)})),S={orientation:l,tabActivationDirection:d},w={"aria-orientation":l===`vertical`?`vertical`:void 0,role:`tablist`},T=B.useMemo(()=>({activateOnFocus:r,registerIndicatorUpdateListener:b,registerTabResizeObserverElement:x,tabsListElement:h}),[r,b,x,h]);return(0,G.jsx)(Y.Provider,{value:T,children:(0,G.jsx)(m,{render:o,className:i,style:s,state:S,refs:[n,g],props:[w,c],stateAttributesMapping:W,highlightedIndex:f,enableHomeAndEndKeys:!0,loopFocus:a,orientation:l,onHighlightedIndexChange:p,onMapChange:u,disabledIndices:j})})}),ae=(0,B.createContext)(void 0);function oe({className:e,onValueChange:t,...n}){let r=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,G.jsx)(ae,{value:r,children:(0,G.jsx)(K,{className:P(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function se({label:e,size:t,fill:n,thumbGroup:r,activateOnFocus:i=!0,className:a,children:o,...s}){return(0,G.jsxs)(ie,{className:R({size:t,fill:n,className:a}),"aria-label":e,activateOnFocus:i,...s,children:[(0,G.jsx)(O,{group:r}),o]})}function Q({className:e,children:t,...n}){let r=o(t);return(0,G.jsx)(Z,{className:L(e),...n,children:r===void 0?t:(0,G.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":r,children:r})})}function ce({shown:e,render:t,ref:n,...r}){let i=(0,B.use)(ae),a=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>{e&&a.current!==null&&i!==void 0&&(i.current??=S(),i.current.show(a.current))},[e,i]),D({defaultTagName:`div`,render:t,ref:n===void 0?a:[n,a],props:r})}function $({className:e,render:t,...n}){return(0,G.jsx)(re,{className:P(`ui-tabs__panel`,z,e),render:(e,{hidden:n,transitionStatus:r})=>(0,G.jsx)(ce,{...e,render:t,shown:!n&&r!==`ending`}),...n})}var le={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},ue=k({ja:{basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function de(){let e=T(ue),t=[{id:`list`,name:e.list,text:e.listText},{id:`digest`,name:e.digest,text:e.digestText},{id:`talk`,name:e.talk,text:e.talkText},{id:`memo`,name:e.memo,text:e.memoText}],[n,r]=(0,B.useState)(`digest`);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(N,{title:e.basic,note:e.basicNote,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
</Tabs>`},children:(0,G.jsxs)(oe,{defaultValue:`digest`,children:[(0,G.jsx)(se,{label:e.switch,children:t.map(({id:e,name:t})=>(0,G.jsx)(Q,{value:e,children:t},e))}),t.map(({id:e,text:t})=>(0,G.jsx)($,{value:e,children:t},e))]})}),(0,G.jsx)(N,{title:e.withDisabled,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
</Tabs>`},children:(0,G.jsxs)(oe,{defaultValue:`list`,children:[(0,G.jsxs)(se,{label:e.switch,size:`compact`,children:[(0,G.jsx)(Q,{value:`list`,children:e.list}),(0,G.jsx)(Q,{value:`digest`,children:e.digest}),(0,G.jsx)(Q,{value:`talk`,disabled:!0,children:e.talk})]}),(0,G.jsx)($,{value:`list`,children:e.three}),(0,G.jsx)($,{value:`digest`,children:e.later})]})}),(0,G.jsx)(N,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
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