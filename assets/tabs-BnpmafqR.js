import{$s as e,Bs as t,Da as n,Ea as r,Ga as i,Gs as a,Is as o,Ko as s,Ks as c,Lo as l,Mc as u,Nc as d,No as f,Ns as p,Oa as m,Qo as h,Rs as g,Ws as _,Yi as v,Yr as y,Zr as b,_a as x,bi as S,da as C,ec as w,eo as T,fa as E,ga as D,go as O,ha as k,ho as A,ms as j,nc as M,oc as N,ps as P,qo as F,qs as I,rc as L,s as R,uo as z,ws as B}from"./index-CqoUvLsX.js";var V=d(u(),1),H=V.createContext(void 0);function U(){let e=V.useContext(H);if(e===void 0)throw Error(a(64));return e}var W=`data-activation-direction`,G={tabActivationDirection:e=>({[W]:e})},K=e(),q=V.forwardRef(function(e,t){let{className:n,defaultValue:r=0,onValueChange:i,orientation:a=`horizontal`,render:o,value:u,style:d,...p}=e,m=e.defaultValue!==void 0,g=V.useRef([]),[_,v]=V.useState(()=>new Map),[y,b]=x({controlled:u,default:r,name:`Tabs`,state:`value`}),S=u!==void 0,[C,w]=V.useState(()=>new Map),T=V.useRef(void 0),E=V.useCallback(e=>J(C,e)?.[0]??null,[C]),[O,k]=V.useState(()=>({previousValue:y,tabActivationDirection:`none`})),{previousValue:A,tabActivationDirection:j}=O,M=j,N=y;A!==y&&(M=Y(A,y,a,C),A!=null&&y!=null&&J(C,y)==null&&(N=A));let P=A!==N||j!==M;c(()=>{P&&k({previousValue:N,tabActivationDirection:M})},[N,P,M]);let F=I((e,t)=>{t.activationDirection=Y(y,e,a,C),i?.(e,t),t.isCanceled||b(()=>e)}),R=I((e,t)=>{i?.(e,h(t,void 0,void 0,{activationDirection:`none`}))}),z=I((e,t)=>(v(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{v(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),B=V.useCallback(e=>_.get(e),[_]),U=V.useCallback(e=>J(C,e)?.[1].id,[C]),W=V.useMemo(()=>({getTabElementBySelectedValue:E,getTabIdByPanelValue:U,getTabPanelIdByValue:B,onValueChange:F,orientation:a,registerMountedTabPanel:z,setTabMap:w,tabActivationDirection:M,value:y}),[E,U,B,F,a,z,w,M,y]),q=V.useRef(!m),X=V.useRef(r),ee=V.useRef(m);c(()=>{if(S)return;function e(e,t){b(()=>e),k({previousValue:e,tabActivationDirection:`none`}),R(e,t),q.current=!1}if(C.size===0){y!==null&&T.current?.isConnected===!1&&e(null,s);return}T.current=C.keys().next().value;let t=J(C,y)?.[1],n=t?.disabled,r=t==null&&y!==null;if(!n&&y===X.current&&(ee.current=!1),ee.current&&n&&y===X.current)return;let i=q.current;if(n||r){let t=null;for(let e of C.values())if(!e.disabled){t=e.value??null;break}if(y===t){q.current=!1;return}let r=s;i?r=l:n&&(r=f),e(t,r)}else i&&t!=null&&(R(y,l),q.current=!1)},[S,R,b,C,y]);let Z=L(`div`,e,{state:{orientation:a,tabActivationDirection:M},ref:t,props:p,stateAttributesMapping:G});return(0,K.jsx)(H.Provider,{value:W,children:(0,K.jsx)(D,{elementsRef:g,children:Z})})});function J(e,t){for(let n of e)if(t===n[1].value)return n}function Y(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=J(r,e)?.[0],c=J(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var X=V.createContext(void 0);function ee(){let e=V.useContext(X);if(e===void 0)throw Error(a(65));return e}var Z=V.forwardRef(function(e,n){let{className:a,disabled:s=!1,render:l,value:u,id:d,nativeButton:f=!0,style:p,...v}=e,{value:y,getTabPanelIdByValue:b,onValueChange:x,orientation:S,tabActivationDirection:C}=U(),{activateOnFocus:w,registerTabResizeObserverElement:T,tabsListElement:E}=ee(),{highlightedIndex:D,onHighlightedIndexChange:O}=_(),k=z(d),A=i(e,k)||void 0,j=V.useMemo(()=>({disabled:s,id:A,value:u}),[s,A,u]),{compositeProps:M,compositeRef:N,index:P}=r({metadata:j}),R=u===y,H=V.useRef(!1),W=V.useRef(null),K=I(e=>{W.current?.(),W.current=e?T(e):null});c(()=>{H.current?H.current=!1:R&&P>-1&&D!==P&&(E!=null&&g(E,o(t(E)))||s||O(P))},[R,P,D,O,s,E]);let{getButtonProps:q,buttonRef:J}=B({disabled:s,native:f,focusableWhenDisabled:!0}),Y=b(u),X=V.useRef(!1);function Z(e){x(u,h(F,e.nativeEvent,void 0,{activationDirection:`none`}))}function te(e){R||s||Z(e)}function ne(e){R||s||w&&!X.current&&Z(e)}function re(e){if(R||s)return;X.current=e.button!==0;let n=t(e.currentTarget);function r(){X.current=!1,n.removeEventListener(`pointerup`,r),n.removeEventListener(`pointercancel`,r)}n.addEventListener(`pointerup`,r),n.addEventListener(`pointercancel`,r)}return L(`button`,e,{state:{disabled:s,active:R,orientation:S,tabActivationDirection:C},ref:[n,J,N,K],props:[M,{role:`tab`,"aria-controls":Y,"aria-selected":R,id:A,onClick:te,onFocus:ne,onPointerDown:re,[m]:R?``:void 0,onKeyDownCapture(){H.current=!0}},v,q],stateAttributesMapping:G})}),te=`data-index`,ne={...G,...p},re=V.forwardRef(function(e,t){let{className:r,value:i,render:a,keepMounted:o=!1,style:s,...l}=e,{value:u,getTabIdByPanelValue:d,orientation:f,tabActivationDirection:p,registerMountedTabPanel:m}=U(),h=z(),{ref:g,index:_}=n(),v=i===u,{mounted:y,transitionStatus:b,setMounted:x}=O(v),S=!y,C=d(i),w={hidden:S,orientation:f,tabActivationDirection:p,transitionStatus:b},E=V.useRef(null),D=L(`div`,e,{state:w,ref:[t,g,E],props:[{"aria-labelledby":C,hidden:S,id:h,role:`tabpanel`,tabIndex:v?0:-1,inert:T(!v),[te]:_},l],stateAttributesMapping:ne});return A({open:v,ref:E,onComplete(){v||x(!1)}}),c(()=>{if(!(h==null||S&&!o))return m(i,h)},[S,o,i,h,m]),!o&&!y?null:D}),ie=V.forwardRef(function(e,t){let{activateOnFocus:n=!1,className:r,loopFocus:i=!0,render:a,style:o,...s}=e,{orientation:l,setTabMap:u,tabActivationDirection:d}=U(),[f,p]=V.useState(0),[m,h]=V.useState(null),g=V.useRef(new Set),_=V.useRef(new Set),v=V.useRef(null);c(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{g.current.forEach(e=>{e()})});return v.current=e,m&&e.observe(m),_.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),v.current=null}},[m]);let y=I(e=>(g.current.add(e),()=>{g.current.delete(e)})),b=I(e=>(_.current.add(e),v.current?.observe(e),()=>{_.current.delete(e),v.current?.unobserve(e)})),x={orientation:l,tabActivationDirection:d},S={"aria-orientation":l===`vertical`?`vertical`:void 0,role:`tablist`},C=V.useMemo(()=>({activateOnFocus:n,registerIndicatorUpdateListener:y,registerTabResizeObserverElement:b,tabsListElement:m}),[n,y,b,m]);return(0,K.jsx)(X.Provider,{value:C,children:(0,K.jsx)(k,{render:a,className:r,style:o,state:x,refs:[t,h],props:[S,s],stateAttributesMapping:G,highlightedIndex:f,enableHomeAndEndKeys:!0,loopFocus:i,orientation:l,onHighlightedIndexChange:p,onMapChange:u,disabledIndices:N})})}),ae=(0,V.createContext)(void 0);function oe({className:e,onValueChange:t,...n}){let r=(0,V.useRef)(null);return(0,V.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,K.jsx)(ae,{value:r,children:(0,K.jsx)(q,{className:w(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function se({label:e,size:t,fill:n,thumbGroup:r,activateOnFocus:i=!0,className:a,children:o,...s}){return(0,K.jsxs)(ie,{className:E({size:t,fill:n,className:a}),"aria-label":e,activateOnFocus:i,...s,children:[(0,K.jsx)(v,{group:r}),o]})}function Q({className:e,children:t,...n}){let r=S(t);return(0,K.jsx)(Z,{className:C(e),...n,children:r===void 0?t:(0,K.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":r,children:r})})}function ce({shown:e,render:t,ref:n,...r}){let i=(0,V.use)(ae),a=(0,V.useRef)(null);return(0,V.useLayoutEffect)(()=>{e&&a.current!==null&&i!==void 0&&(i.current??=j(),i.current.show(a.current))},[e,i]),M({defaultTagName:`div`,render:t,ref:n===void 0?a:[n,a],props:r})}function $({className:e,render:t,...n}){return(0,K.jsx)(re,{className:w(`ui-tabs__panel`,P,e),render:(e,{hidden:n,transitionStatus:r})=>(0,K.jsx)(ce,{...e,render:t,shown:!n&&r!==`ending`}),...n})}var le={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},ue=y({ja:{basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function de(){let e=b(ue),t=[{id:`list`,name:e.list,text:e.listText},{id:`digest`,name:e.digest,text:e.digestText},{id:`talk`,name:e.talk,text:e.talkText},{id:`memo`,name:e.memo,text:e.memoText}],[n,r]=(0,V.useState)(`digest`);return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(R,{title:e.basic,note:e.basicNote,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
</Tabs>`},children:(0,K.jsxs)(oe,{defaultValue:`digest`,children:[(0,K.jsx)(se,{label:e.switch,children:t.map(({id:e,name:t})=>(0,K.jsx)(Q,{value:e,children:t},e))}),t.map(({id:e,text:t})=>(0,K.jsx)($,{value:e,children:t},e))]})}),(0,K.jsx)(R,{title:e.withDisabled,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
</Tabs>`},children:(0,K.jsxs)(oe,{defaultValue:`list`,children:[(0,K.jsxs)(se,{label:e.switch,size:`compact`,children:[(0,K.jsx)(Q,{value:`list`,children:e.list}),(0,K.jsx)(Q,{value:`digest`,children:e.digest}),(0,K.jsx)(Q,{value:`talk`,disabled:!0,children:e.talk})]}),(0,K.jsx)($,{value:`list`,children:e.three}),(0,K.jsx)($,{value:`digest`,children:e.later})]})}),(0,K.jsx)(R,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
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