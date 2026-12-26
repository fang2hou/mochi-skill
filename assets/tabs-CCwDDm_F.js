import{$o as e,Bs as t,Da as n,Ea as r,Eo as i,Fi as a,Ha as o,Ma as s,Mo as c,Na as l,Oa as u,Os as ee,Qs as d,Sc as f,Ua as p,Wa as m,Yo as h,Ys as g,_,cc as v,cs as y,ec as b,el as x,fi as S,g as C,gc as w,go as T,h as E,hc as D,ja as O,jo as k,ks as A,lc as j,ls as M,ms as te,nc as N,oc as ne,sc as P,so as F,tl as I,ua as L,ui as R,vc as z,yc as B}from"./index-Cvn0cXzT.js";var V=I(x(),1),H=V.createContext(void 0);function U(){let e=V.useContext(H);if(e===void 0)throw Error(P(64));return e}var W=`data-activation-direction`,G={tabActivationDirection:e=>({[W]:e})},K=D(),q=V.forwardRef(function(t,n){let{className:r,defaultValue:i=0,onValueChange:a,orientation:o=`horizontal`,render:c,value:u,style:ee,...d}=t,f=t.defaultValue!==void 0,p=V.useRef([]),[m,g]=V.useState(()=>new Map),[_,b]=l({controlled:u,default:i,name:`Tabs`,state:`value`}),x=u!==void 0,[S,C]=V.useState(()=>new Map),w=V.useRef(void 0),T=V.useCallback(e=>J(S,e)?.[0]??null,[S]),[E,D]=V.useState(()=>({previousValue:_,tabActivationDirection:`none`})),{previousValue:O,tabActivationDirection:k}=E,A=k,M=_;O!==_&&(A=re(O,_,o,S),O!=null&&_!=null&&J(S,_)==null&&(M=O));let N=O!==M||k!==A;v(()=>{N&&D({previousValue:M,tabActivationDirection:A})},[M,N,A]);let ne=j((e,t)=>{t.activationDirection=re(_,e,o,S),a?.(e,t),t.isCanceled||b(()=>e)}),P=j((e,t)=>{a?.(e,te(t,void 0,void 0,{activationDirection:`none`}))}),F=j((e,t)=>(g(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{g(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),I=V.useCallback(e=>m.get(e),[m]),L=V.useCallback(e=>J(S,e)?.[1].id,[S]),R=V.useMemo(()=>({getTabElementBySelectedValue:T,getTabIdByPanelValue:L,getTabPanelIdByValue:I,onValueChange:ne,orientation:o,registerMountedTabPanel:F,setTabMap:C,tabActivationDirection:A,value:_}),[T,L,I,ne,o,F,C,A,_]),z=V.useRef(!f),U=V.useRef(i),W=V.useRef(f);v(()=>{if(x)return;function t(e,t){b(()=>e),D({previousValue:e,tabActivationDirection:`none`}),P(e,t),z.current=!1}if(S.size===0){_!==null&&w.current?.isConnected===!1&&t(null,y);return}w.current=S.keys().next().value;let n=J(S,_)?.[1],r=n?.disabled,i=n==null&&_!==null;if(!r&&_===U.current&&(W.current=!1),W.current&&r&&_===U.current)return;let a=z.current;if(r||i){let n=null;for(let e of S.values())if(!e.disabled){n=e.value??null;break}if(_===n){z.current=!1;return}let i=y;a?i=e:r&&(i=h),t(n,i)}else a&&n!=null&&(P(_,e),z.current=!1)},[x,P,b,S,_]);let q=B(`div`,t,{state:{orientation:o,tabActivationDirection:A},ref:n,props:d,stateAttributesMapping:G});return(0,K.jsx)(H.Provider,{value:R,children:(0,K.jsx)(s,{elementsRef:p,children:q})})});function J(e,t){for(let n of e)if(t===n[1].value)return n}function re(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=J(r,e)?.[0],c=J(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var ie=V.createContext(void 0);function ae(){let e=V.useContext(ie);if(e===void 0)throw Error(P(65));return e}var oe=V.forwardRef(function(e,n){let{className:r,disabled:a=!1,render:s,value:c,id:l,nativeButton:u=!0,style:ee,...f}=e,{value:p,getTabPanelIdByValue:h,onValueChange:g,orientation:_,tabActivationDirection:y}=U(),{activateOnFocus:x,registerTabResizeObserverElement:S,tabsListElement:C}=ae(),{highlightedIndex:w,onHighlightedIndexChange:T}=ne(),E=i(l),D=F(e,E)||void 0,O=V.useMemo(()=>({disabled:a,id:D,value:c}),[a,D,c]),{compositeProps:k,compositeRef:A,index:P}=o({metadata:O}),I=c===p,L=V.useRef(!1),R=V.useRef(null),z=j(e=>{R.current?.(),R.current=e?S(e):null});v(()=>{L.current?L.current=!1:I&&P>-1&&w!==P&&(C!=null&&b(C,d(N(C)))||a||T(P))},[I,P,w,T,a,C]);let{getButtonProps:H,buttonRef:W}=t({disabled:a,native:u,focusableWhenDisabled:!0}),K=h(c),q=V.useRef(!1);function J(e){g(c,te(M,e.nativeEvent,void 0,{activationDirection:`none`}))}function re(e){I||a||J(e)}function ie(e){I||a||x&&!q.current&&J(e)}function oe(e){if(I||a)return;q.current=e.button!==0;let t=N(e.currentTarget);function n(){q.current=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n)}t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n)}return B(`button`,e,{state:{disabled:a,active:I,orientation:_,tabActivationDirection:y},ref:[n,W,A,z],props:[k,{role:`tab`,"aria-controls":K,"aria-selected":I,id:D,onClick:re,onFocus:ie,onPointerDown:oe,[m]:I?``:void 0,onKeyDownCapture(){L.current=!0}},f,H],stateAttributesMapping:G})}),se=`data-index`,ce={...G,...g},le=V.forwardRef(function(e,t){let{className:n,value:r,render:a,keepMounted:o=!1,style:s,...l}=e,{value:u,getTabIdByPanelValue:ee,orientation:d,tabActivationDirection:f,registerMountedTabPanel:m}=U(),h=i(),{ref:g,index:_}=p(),y=r===u,{mounted:b,transitionStatus:x,setMounted:S}=c(y),C=!b,w=ee(r),E={hidden:C,orientation:d,tabActivationDirection:f,transitionStatus:x},D=V.useRef(null),O=B(`div`,e,{state:E,ref:[t,g,D],props:[{"aria-labelledby":w,hidden:C,id:h,role:`tabpanel`,tabIndex:y?0:-1,inert:T(!y),[se]:_},l],stateAttributesMapping:ce});return k({open:y,ref:D,onComplete(){y||S(!1)}}),v(()=>{if(!(h==null||C&&!o))return m(r,h)},[C,o,r,h,m]),!o&&!b?null:O}),ue=V.forwardRef(function(e,t){let{activateOnFocus:n=!1,className:r,loopFocus:i=!0,render:a,style:o,...s}=e,{orientation:c,setTabMap:l,tabActivationDirection:u}=U(),[ee,d]=V.useState(0),[p,m]=V.useState(null),h=V.useRef(new Set),g=V.useRef(new Set),_=V.useRef(null);v(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{h.current.forEach(e=>{e()})});return _.current=e,p&&e.observe(p),g.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),_.current=null}},[p]);let y=j(e=>(h.current.add(e),()=>{h.current.delete(e)})),b=j(e=>(g.current.add(e),_.current?.observe(e),()=>{g.current.delete(e),_.current?.unobserve(e)})),x={orientation:c,tabActivationDirection:u},S={"aria-orientation":c===`vertical`?`vertical`:void 0,role:`tablist`},C=V.useMemo(()=>({activateOnFocus:n,registerIndicatorUpdateListener:y,registerTabResizeObserverElement:b,tabsListElement:p}),[n,y,b,p]);return(0,K.jsx)(ie.Provider,{value:C,children:(0,K.jsx)(O,{render:a,className:r,style:o,state:x,refs:[t,m],props:[S,s],stateAttributesMapping:G,highlightedIndex:ee,enableHomeAndEndKeys:!0,loopFocus:i,orientation:c,onHighlightedIndexChange:d,onMapChange:l,disabledIndices:f})})}),de=(0,V.createContext)(void 0);function Y({className:e,onValueChange:t,...n}){let r=(0,V.useRef)(null);return(0,V.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,K.jsx)(de,{value:r,children:(0,K.jsx)(q,{className:w(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function X({label:e,size:t,fill:r,thumbGroup:i,activateOnFocus:a=!0,className:o,children:s,...c}){return(0,K.jsx)(ue,{className:n({size:t,fill:r,className:o}),"aria-label":e,activateOnFocus:a,...c,children:(0,K.jsxs)(`div`,{className:u,children:[(0,K.jsx)(L,{group:i}),s]})})}function Z({className:e,children:t,...n}){let i=a(t);return(0,K.jsx)(oe,{className:r(e),...n,children:i===void 0?t:(0,K.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":i,children:i})})}function fe({shown:e,render:t,ref:n,...r}){let i=(0,V.use)(de),a=(0,V.useRef)(null);return(0,V.useLayoutEffect)(()=>{e&&a.current!==null&&i!==void 0&&(i.current??=A(),i.current.show(a.current))},[e,i]),z({defaultTagName:`div`,render:t,ref:n===void 0?a:[n,a],props:r})}function Q({className:e,render:t,...n}){return(0,K.jsx)(le,{className:w(`ui-tabs__panel`,ee,e),render:(e,{hidden:n,transitionStatus:r})=>(0,K.jsx)(fe,{...e,render:t,shown:!n&&r!==`ending`}),...n})}var pe={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},$=R({ja:{sizes:`サイズ`,basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{sizes:`尺寸`,basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{sizes:`Sizes`,basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function me(){let e=S($);return(0,K.jsxs)(Y,{defaultValue:`digest`,style:{width:420},children:[(0,K.jsxs)(X,{label:e.switch,children:[(0,K.jsx)(Z,{value:`list`,children:e.list}),(0,K.jsx)(Z,{value:`digest`,children:e.digest}),(0,K.jsx)(Z,{value:`talk`,children:e.talk}),(0,K.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,K.jsx)(Q,{value:`list`,children:e.listText}),(0,K.jsx)(Q,{value:`digest`,children:e.digestText}),(0,K.jsx)(Q,{value:`talk`,children:e.talkText}),(0,K.jsx)(Q,{value:`memo`,children:e.memoText})]})}function he({size:e}){let t=S($);return(0,K.jsx)(Y,{defaultValue:`list`,children:(0,K.jsxs)(X,{label:t.switch,size:e,children:[(0,K.jsx)(Z,{value:`list`,children:t.list}),(0,K.jsx)(Z,{value:`digest`,children:t.digest})]})})}function ge(){return(0,K.jsxs)(_,{by:`size`,wide:!0,children:[(0,K.jsx)(he,{size:`large`}),(0,K.jsx)(he,{size:`regular`}),(0,K.jsx)(he,{size:`compact`})]})}function _e(){let e=S($);return(0,K.jsxs)(Y,{defaultValue:`list`,style:{width:420},children:[(0,K.jsxs)(X,{label:e.switch,size:`compact`,children:[(0,K.jsx)(Z,{value:`list`,children:e.list}),(0,K.jsx)(Z,{value:`digest`,children:e.digest}),(0,K.jsx)(Z,{value:`talk`,disabled:!0,children:e.talk})]}),(0,K.jsx)(Q,{value:`list`,children:e.three}),(0,K.jsx)(Q,{value:`digest`,children:e.later})]})}function ve(){let e=S($),[t,n]=(0,V.useState)(`digest`);return(0,K.jsx)(`div`,{style:{width:400,minWidth:320,maxWidth:`100%`,height:160,padding:`var(--space-7)`,borderRadius:`var(--surface-radius-section)`,cornerShape:`squircle`,boxShadow:`inset 0 0 0 1px var(--color-border)`,overflow:`hidden`,resize:`horizontal`},children:(0,K.jsxs)(Y,{value:t,onValueChange:n,children:[(0,K.jsxs)(X,{label:e.info,fill:!0,children:[(0,K.jsx)(Z,{value:`list`,children:e.list}),(0,K.jsx)(Z,{value:`digest`,children:e.digest}),(0,K.jsx)(Z,{value:`talk`,children:e.talk}),(0,K.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,K.jsx)(Q,{value:`list`,children:e.listText}),(0,K.jsx)(Q,{value:`digest`,children:e.digestText}),(0,K.jsx)(Q,{value:`talk`,children:e.talkText}),(0,K.jsx)(Q,{value:`memo`,children:e.memoText})]})})}function ye(){let e=S($);return(0,K.jsxs)(C,{children:[(0,K.jsx)(E,{id:`basic`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:me}),(0,K.jsx)(E,{id:`sizes`,code:{ja:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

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
}`},needs:{parts:[],packages:[]},title:e.sizes,of:ge}),(0,K.jsx)(E,{id:`disabled`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
}`},needs:{parts:[],packages:[]},title:e.withDisabled,of:_e}),(0,K.jsx)(E,{id:`side-panel`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:ve})]})}export{ye as default,pe as meta};