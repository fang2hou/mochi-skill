import{$s as e,Aa as t,Ba as n,Co as r,Es as i,Ko as a,Ks as o,Ls as s,Ni as c,Oa as l,Oo as u,Qc as d,Ta as f,Ts as p,Va as m,Xo as h,Ys as g,Zc as _,Zs as v,ac as y,as as b,ca as x,ci as S,dr as C,ds as w,fc as T,fr as E,gc as ee,hc as D,ic as O,io as k,ka as A,ko as j,oc as M,os as N,pc as P,po as te,pr as F,rc as I,ui as L,wa as R,yc as z,za as ne}from"./index-Bz7w2ZOD.js";var B=d(_(),1),re=B.createContext(void 0);function V(){let e=B.useContext(re);if(e===void 0)throw Error(O(64));return e}var H=`data-activation-direction`,U={tabActivationDirection:e=>({[H]:e})},W=T(),G=B.forwardRef(function(e,n){let{className:r,defaultValue:i=0,onValueChange:o,orientation:s=`horizontal`,render:c,value:l,style:u,...d}=e,f=e.defaultValue!==void 0,p=B.useRef([]),[m,g]=B.useState(()=>new Map),[_,v]=t({controlled:l,default:i,name:`Tabs`,state:`value`}),x=l!==void 0,[S,C]=B.useState(()=>new Map),T=B.useRef(void 0),E=B.useCallback(e=>K(S,e)?.[0]??null,[S]),[D,O]=B.useState(()=>({previousValue:_,tabActivationDirection:`none`})),{previousValue:k,tabActivationDirection:j}=D,N=j,P=_;k!==_&&(N=q(k,_,s,S),k!=null&&_!=null&&K(S,_)==null&&(P=k));let te=k!==P||j!==N;y(()=>{te&&O({previousValue:P,tabActivationDirection:N})},[P,te,N]);let F=M((e,t)=>{t.activationDirection=q(_,e,s,S),o?.(e,t),t.isCanceled||v(()=>e)}),I=M((e,t)=>{o?.(e,w(t,void 0,void 0,{activationDirection:`none`}))}),L=M((e,t)=>(g(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{g(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),R=B.useCallback(e=>m.get(e),[m]),z=B.useCallback(e=>K(S,e)?.[1].id,[S]),ne=B.useMemo(()=>({getTabElementBySelectedValue:E,getTabIdByPanelValue:z,getTabPanelIdByValue:R,onValueChange:F,orientation:s,registerMountedTabPanel:L,setTabMap:C,tabActivationDirection:N,value:_}),[E,z,R,F,s,L,C,N,_]),V=B.useRef(!f),H=B.useRef(i),G=B.useRef(f);y(()=>{if(x)return;function e(e,t){v(()=>e),O({previousValue:e,tabActivationDirection:`none`}),I(e,t),V.current=!1}if(S.size===0){_!==null&&T.current?.isConnected===!1&&e(null,b);return}T.current=S.keys().next().value;let t=K(S,_)?.[1],n=t?.disabled,r=t==null&&_!==null;if(!n&&_===H.current&&(G.current=!1),G.current&&n&&_===H.current)return;let i=V.current;if(n||r){let t=null;for(let e of S.values())if(!e.disabled){t=e.value??null;break}if(_===t){V.current=!1;return}let r=b;i?r=h:n&&(r=a),e(t,r)}else i&&t!=null&&(I(_,h),V.current=!1)},[x,I,v,S,_]);let J=ee(`div`,e,{state:{orientation:s,tabActivationDirection:N},ref:n,props:d,stateAttributesMapping:U});return(0,W.jsx)(re.Provider,{value:ne,children:(0,W.jsx)(A,{elementsRef:p,children:J})})});function K(e,t){for(let n of e)if(t===n[1].value)return n}function q(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=K(r,e)?.[0],c=K(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var J=B.createContext(void 0);function ie(){let e=B.useContext(J);if(e===void 0)throw Error(O(65));return e}var ae=B.forwardRef(function(t,n){let{className:i,disabled:a=!1,render:o,value:c,id:l,nativeButton:u=!0,style:d,...f}=t,{value:p,getTabPanelIdByValue:h,onValueChange:_,orientation:b,tabActivationDirection:x}=V(),{activateOnFocus:S,registerTabResizeObserverElement:C,tabsListElement:T}=ie(),{highlightedIndex:E,onHighlightedIndexChange:D}=I(),O=r(l),A=k(t,O)||void 0,j=B.useMemo(()=>({disabled:a,id:A,value:c}),[a,A,c]),{compositeProps:P,compositeRef:te,index:F}=ne({metadata:j}),L=c===p,R=B.useRef(!1),z=B.useRef(null),re=M(e=>{z.current?.(),z.current=e?C(e):null});y(()=>{R.current?R.current=!1:L&&F>-1&&E!==F&&(T!=null&&v(T,g(e(T)))||a||D(F))},[L,F,E,D,a,T]);let{getButtonProps:H,buttonRef:W}=s({disabled:a,native:u,focusableWhenDisabled:!0}),G=h(c),K=B.useRef(!1);function q(e){_(c,w(N,e.nativeEvent,void 0,{activationDirection:`none`}))}function J(e){L||a||q(e)}function ae(e){L||a||S&&!K.current&&q(e)}function oe(t){if(L||a)return;K.current=t.button!==0;let n=e(t.currentTarget);function r(){K.current=!1,n.removeEventListener(`pointerup`,r),n.removeEventListener(`pointercancel`,r)}n.addEventListener(`pointerup`,r),n.addEventListener(`pointercancel`,r)}return ee(`button`,t,{state:{disabled:a,active:L,orientation:b,tabActivationDirection:x},ref:[n,W,te,re],props:[P,{role:`tab`,"aria-controls":G,"aria-selected":L,id:A,onClick:J,onFocus:ae,onPointerDown:oe,[m]:L?``:void 0,onKeyDownCapture(){R.current=!0}},f,H],stateAttributesMapping:U})}),oe=`data-index`,se={...U,...o},ce=B.forwardRef(function(e,t){let{className:i,value:a,render:o,keepMounted:s=!1,style:c,...l}=e,{value:d,getTabIdByPanelValue:f,orientation:p,tabActivationDirection:m,registerMountedTabPanel:h}=V(),g=r(),{ref:_,index:v}=n(),b=a===d,{mounted:x,transitionStatus:S,setMounted:C}=j(b),w=!x,T=f(a),E={hidden:w,orientation:p,tabActivationDirection:m,transitionStatus:S},D=B.useRef(null),O=ee(`div`,e,{state:E,ref:[t,_,D],props:[{"aria-labelledby":T,hidden:w,id:g,role:`tabpanel`,tabIndex:b?0:-1,inert:te(!b),[oe]:v},l],stateAttributesMapping:se});return u({open:b,ref:D,onComplete(){b||C(!1)}}),y(()=>{if(!(g==null||w&&!s))return h(a,g)},[w,s,a,g,h]),!s&&!x?null:O}),le=B.forwardRef(function(e,t){let{activateOnFocus:n=!1,className:r,loopFocus:i=!0,render:a,style:o,...s}=e,{orientation:c,setTabMap:u,tabActivationDirection:d}=V(),[f,p]=B.useState(0),[m,h]=B.useState(null),g=B.useRef(new Set),_=B.useRef(new Set),v=B.useRef(null);y(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{g.current.forEach(e=>{e()})});return v.current=e,m&&e.observe(m),_.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),v.current=null}},[m]);let b=M(e=>(g.current.add(e),()=>{g.current.delete(e)})),x=M(e=>(_.current.add(e),v.current?.observe(e),()=>{_.current.delete(e),v.current?.unobserve(e)})),S={orientation:c,tabActivationDirection:d},C={"aria-orientation":c===`vertical`?`vertical`:void 0,role:`tablist`},w=B.useMemo(()=>({activateOnFocus:n,registerIndicatorUpdateListener:b,registerTabResizeObserverElement:x,tabsListElement:m}),[n,b,x,m]);return(0,W.jsx)(J.Provider,{value:w,children:(0,W.jsx)(l,{render:a,className:r,style:o,state:S,refs:[t,h],props:[C,s],stateAttributesMapping:U,highlightedIndex:f,enableHomeAndEndKeys:!0,loopFocus:i,orientation:c,onHighlightedIndexChange:p,onMapChange:u,disabledIndices:z})})}),ue=(0,B.createContext)(void 0);function Y({className:e,onValueChange:t,...n}){let r=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,W.jsx)(ue,{value:r,children:(0,W.jsx)(G,{className:P(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function X({label:e,size:t,fill:n,thumbGroup:r,activateOnFocus:i=!0,className:a,children:o,...s}){return(0,W.jsxs)(le,{className:f({size:t,fill:n,className:a}),"aria-label":e,activateOnFocus:i,...s,children:[(0,W.jsx)(x,{group:r}),o]})}function Z({className:e,children:t,...n}){let r=c(t);return(0,W.jsx)(ae,{className:R(e),...n,children:r===void 0?t:(0,W.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":r,children:r})})}function de({shown:e,render:t,ref:n,...r}){let a=(0,B.use)(ue),o=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>{e&&o.current!==null&&a!==void 0&&(a.current??=i(),a.current.show(o.current))},[e,a]),D({defaultTagName:`div`,render:t,ref:n===void 0?o:[n,o],props:r})}function Q({className:e,render:t,...n}){return(0,W.jsx)(ce,{className:P(`ui-tabs__panel`,p,e),render:(e,{hidden:n,transitionStatus:r})=>(0,W.jsx)(de,{...e,render:t,shown:!n&&r!==`ending`}),...n})}var fe={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},$=S({ja:{sizes:`サイズ`,basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{sizes:`尺寸`,basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{sizes:`Sizes`,basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function pe(){let e=L($);return(0,W.jsxs)(Y,{defaultValue:`digest`,style:{width:420},children:[(0,W.jsxs)(X,{label:e.switch,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,children:e.talk}),(0,W.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,W.jsx)(Q,{value:`list`,children:e.listText}),(0,W.jsx)(Q,{value:`digest`,children:e.digestText}),(0,W.jsx)(Q,{value:`talk`,children:e.talkText}),(0,W.jsx)(Q,{value:`memo`,children:e.memoText})]})}function me({size:e}){let t=L($);return(0,W.jsx)(Y,{defaultValue:`list`,children:(0,W.jsxs)(X,{label:t.switch,size:e,children:[(0,W.jsx)(Z,{value:`list`,children:t.list}),(0,W.jsx)(Z,{value:`digest`,children:t.digest})]})})}function he(){return(0,W.jsxs)(F,{by:`size`,wide:!0,children:[(0,W.jsx)(me,{size:`large`}),(0,W.jsx)(me,{size:`regular`}),(0,W.jsx)(me,{size:`compact`})]})}function ge(){let e=L($);return(0,W.jsxs)(Y,{defaultValue:`list`,style:{width:420},children:[(0,W.jsxs)(X,{label:e.switch,size:`compact`,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,disabled:!0,children:e.talk})]}),(0,W.jsx)(Q,{value:`list`,children:e.three}),(0,W.jsx)(Q,{value:`digest`,children:e.later})]})}function _e(){let e=L($),[t,n]=(0,B.useState)(`digest`);return(0,W.jsx)(`div`,{style:{width:400,minWidth:320,maxWidth:`100%`,height:160,padding:`var(--space-7)`,borderRadius:`var(--surface-radius-section)`,cornerShape:`squircle`,boxShadow:`inset 0 0 0 1px var(--color-border)`,overflow:`hidden`,resize:`horizontal`},children:(0,W.jsxs)(Y,{value:t,onValueChange:n,children:[(0,W.jsxs)(X,{label:e.info,fill:!0,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,children:e.talk}),(0,W.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,W.jsx)(Q,{value:`list`,children:e.listText}),(0,W.jsx)(Q,{value:`digest`,children:e.digestText}),(0,W.jsx)(Q,{value:`talk`,children:e.talkText}),(0,W.jsx)(Q,{value:`memo`,children:e.memoText})]})})}function ve(){let e=L($);return(0,W.jsxs)(E,{children:[(0,W.jsx)(C,{id:`basic`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="表示の切り替え">
        <TabsTab value="list">確認リスト</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk">文字起こし</TabsTab>
        <TabsTab value="memo">メモ</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。
      </TabsPanel>
      <TabsPanel value="digest">
        来月の導入に向けて、見積もりを2案で提出することになりました。
      </TabsPanel>
      <TabsPanel value="talk">
        「まずは現場の声を聞かせてください」という一言から始まりました。
      </TabsPanel>
      <TabsPanel value="memo">次回は開発チームにも声をかける。</TabsPanel>
    </Tabs>
  );
}`,zh:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="切换视图">
        <TabsTab value="list">确认清单</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk">逐字记录</TabsTab>
        <TabsTab value="memo">备忘</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        需要确认三点：上线时间、分工，以及与现有系统的衔接。
      </TabsPanel>
      <TabsPanel value="digest">
        为了下个月上线，决定提交两个报价方案。
      </TabsPanel>
      <TabsPanel value="talk">会议从一句“先听听一线的声音”开始。</TabsPanel>
      <TabsPanel value="memo">下次也叫上开发团队。</TabsPanel>
    </Tabs>
  );
}`,en:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="Switch the view">
        <TabsTab value="list">Checklist</TabsTab>
        <TabsTab value="digest">Key points</TabsTab>
        <TabsTab value="talk">Transcript</TabsTab>
        <TabsTab value="memo">Notes</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        Three things to confirm: the launch date, who does what, and how it
        connects to what exists.
      </TabsPanel>
      <TabsPanel value="digest">
        We agreed to send two quotes ahead of next month’s launch.
      </TabsPanel>
      <TabsPanel value="talk">
        It began with “Let us hear from the people who use it first.”
      </TabsPanel>
      <TabsPanel value="memo">Bring in the developers next time.</TabsPanel>
    </Tabs>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:pe}),(0,W.jsx)(C,{id:`sizes`,code:{ja:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="表示の切り替え" size={size}>
        <TabsTab value="list">確認リスト</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,zh:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="切换视图" size={size}>
        <TabsTab value="list">确认清单</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,en:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="Switch the view" size={size}>
        <TabsTab value="list">Checklist</TabsTab>
        <TabsTab value="digest">Key points</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,of:he}),(0,W.jsx)(C,{id:`disabled`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="表示の切り替え" size="compact">
        <TabsTab value="list">確認リスト</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk" disabled>
          文字起こし
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">3件の確認事項があります。</TabsPanel>
      <TabsPanel value="digest">要点は会議のあとに届きます。</TabsPanel>
    </Tabs>
  );
}`,zh:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="切换视图" size="compact">
        <TabsTab value="list">确认清单</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk" disabled>
          逐字记录
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">有 3 项需要确认。</TabsPanel>
      <TabsPanel value="digest">要点会在会后送达。</TabsPanel>
    </Tabs>
  );
}`,en:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="Switch the view" size="compact">
        <TabsTab value="list">Checklist</TabsTab>
        <TabsTab value="digest">Key points</TabsTab>
        <TabsTab value="talk" disabled>
          Transcript
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">There are three things to confirm.</TabsPanel>
      <TabsPanel value="digest">
        The key points arrive after the meeting.
      </TabsPanel>
    </Tabs>
  );
}`},needs:{parts:[],packages:[]},title:e.withDisabled,of:ge}),(0,W.jsx)(C,{id:`side-panel`,code:{ja:`import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <div
      style={{
        width: 400,
        minWidth: 320,
        maxWidth: "100%",
        height: 160,
        padding: "var(--space-7)",
        borderRadius: "var(--surface-radius-section)",
        cornerShape: "squircle",
        boxShadow: "inset 0 0 0 1px var(--color-border)",
        overflow: "hidden",
        resize: "horizontal",
      }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="会議の情報" fill>
          <TabsTab value="list">確認リスト</TabsTab>
          <TabsTab value="digest">要点</TabsTab>
          <TabsTab value="talk">文字起こし</TabsTab>
          <TabsTab value="memo">メモ</TabsTab>
        </TabsList>
        <TabsPanel value="list">
          導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。
        </TabsPanel>
        <TabsPanel value="digest">
          来月の導入に向けて、見積もりを2案で提出することになりました。
        </TabsPanel>
        <TabsPanel value="talk">
          「まずは現場の声を聞かせてください」という一言から始まりました。
        </TabsPanel>
        <TabsPanel value="memo">次回は開発チームにも声をかける。</TabsPanel>
      </Tabs>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <div
      style={{
        width: 400,
        minWidth: 320,
        maxWidth: "100%",
        height: 160,
        padding: "var(--space-7)",
        borderRadius: "var(--surface-radius-section)",
        cornerShape: "squircle",
        boxShadow: "inset 0 0 0 1px var(--color-border)",
        overflow: "hidden",
        resize: "horizontal",
      }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="会议信息" fill>
          <TabsTab value="list">确认清单</TabsTab>
          <TabsTab value="digest">要点</TabsTab>
          <TabsTab value="talk">逐字记录</TabsTab>
          <TabsTab value="memo">备忘</TabsTab>
        </TabsList>
        <TabsPanel value="list">
          需要确认三点：上线时间、分工，以及与现有系统的衔接。
        </TabsPanel>
        <TabsPanel value="digest">
          为了下个月上线，决定提交两个报价方案。
        </TabsPanel>
        <TabsPanel value="talk">会议从一句“先听听一线的声音”开始。</TabsPanel>
        <TabsPanel value="memo">下次也叫上开发团队。</TabsPanel>
      </Tabs>
    </div>
  );
}`,en:`import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <div
      style={{
        width: 400,
        minWidth: 320,
        maxWidth: "100%",
        height: 160,
        padding: "var(--space-7)",
        borderRadius: "var(--surface-radius-section)",
        cornerShape: "squircle",
        boxShadow: "inset 0 0 0 1px var(--color-border)",
        overflow: "hidden",
        resize: "horizontal",
      }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="About the meeting" fill>
          <TabsTab value="list">Checklist</TabsTab>
          <TabsTab value="digest">Key points</TabsTab>
          <TabsTab value="talk">Transcript</TabsTab>
          <TabsTab value="memo">Notes</TabsTab>
        </TabsList>
        <TabsPanel value="list">
          Three things to confirm: the launch date, who does what, and how it
          connects to what exists.
        </TabsPanel>
        <TabsPanel value="digest">
          We agreed to send two quotes ahead of next month’s launch.
        </TabsPanel>
        <TabsPanel value="talk">
          It began with “Let us hear from the people who use it first.”
        </TabsPanel>
        <TabsPanel value="memo">Bring in the developers next time.</TabsPanel>
      </Tabs>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:_e})]})}export{ve as default,fe as meta};