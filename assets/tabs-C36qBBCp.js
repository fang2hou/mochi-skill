import{$c as e,Aa as t,Ao as n,Ba as r,Ds as i,Ea as a,Es as o,Ha as s,Ni as c,Qc as l,Qs as u,Rs as d,Ta as f,Va as p,Xs as m,Zo as h,_c as g,ac as _,ao as v,bc as y,ca as b,ci as x,dr as S,ec as C,fr as w,fs as T,gc as E,ic as D,ja as ee,ka as O,ko as k,mc as A,mo as j,oc as M,os as te,pc as N,pr as P,qo as F,qs as I,sc as L,ss as ne,ui as R,wa as re,wo as z}from"./index-BarDOCiV.js";var B=e(l(),1),ie=B.createContext(void 0);function V(){let e=B.useContext(ie);if(e===void 0)throw Error(_(64));return e}var H=`data-activation-direction`,U={tabActivationDirection:e=>({[H]:e})},W=N(),G=B.forwardRef(function(e,n){let{className:r,defaultValue:i=0,onValueChange:a,orientation:o=`horizontal`,render:s,value:c,style:l,...u}=e,d=e.defaultValue!==void 0,f=B.useRef([]),[p,m]=B.useState(()=>new Map),[_,v]=ee({controlled:c,default:i,name:`Tabs`,state:`value`}),y=c!==void 0,[b,x]=B.useState(()=>new Map),S=B.useRef(void 0),C=B.useCallback(e=>K(b,e)?.[0]??null,[b]),[w,E]=B.useState(()=>({previousValue:_,tabActivationDirection:`none`})),{previousValue:D,tabActivationDirection:O}=w,k=O,A=_;D!==_&&(k=q(D,_,o,b),D!=null&&_!=null&&K(b,_)==null&&(A=D));let j=D!==A||O!==k;M(()=>{j&&E({previousValue:A,tabActivationDirection:k})},[A,j,k]);let N=L((e,t)=>{t.activationDirection=q(_,e,o,b),a?.(e,t),t.isCanceled||v(()=>e)}),P=L((e,t)=>{a?.(e,T(t,void 0,void 0,{activationDirection:`none`}))}),I=L((e,t)=>(m(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{m(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),ne=B.useCallback(e=>p.get(e),[p]),R=B.useCallback(e=>K(b,e)?.[1].id,[b]),re=B.useMemo(()=>({getTabElementBySelectedValue:C,getTabIdByPanelValue:R,getTabPanelIdByValue:ne,onValueChange:N,orientation:o,registerMountedTabPanel:I,setTabMap:x,tabActivationDirection:k,value:_}),[C,R,ne,N,o,I,x,k,_]),z=B.useRef(!d),V=B.useRef(i),H=B.useRef(d);M(()=>{if(y)return;function e(e,t){v(()=>e),E({previousValue:e,tabActivationDirection:`none`}),P(e,t),z.current=!1}if(b.size===0){_!==null&&S.current?.isConnected===!1&&e(null,te);return}S.current=b.keys().next().value;let t=K(b,_)?.[1],n=t?.disabled,r=t==null&&_!==null;if(!n&&_===V.current&&(H.current=!1),H.current&&n&&_===V.current)return;let i=z.current;if(n||r){let t=null;for(let e of b.values())if(!e.disabled){t=e.value??null;break}if(_===t){z.current=!1;return}let r=te;i?r=h:n&&(r=F),e(t,r)}else i&&t!=null&&(P(_,h),z.current=!1)},[y,P,v,b,_]);let G=g(`div`,e,{state:{orientation:o,tabActivationDirection:k},ref:n,props:u,stateAttributesMapping:U});return(0,W.jsx)(ie.Provider,{value:re,children:(0,W.jsx)(t,{elementsRef:f,children:G})})});function K(e,t){for(let n of e)if(t===n[1].value)return n}function q(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=K(r,e)?.[0],c=K(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var J=B.createContext(void 0);function ae(){let e=B.useContext(J);if(e===void 0)throw Error(_(65));return e}var oe=B.forwardRef(function(e,t){let{className:n,disabled:i=!1,render:a,value:o,id:c,nativeButton:l=!0,style:f,...p}=e,{value:h,getTabPanelIdByValue:_,onValueChange:y,orientation:b,tabActivationDirection:x}=V(),{activateOnFocus:S,registerTabResizeObserverElement:w,tabsListElement:E}=ae(),{highlightedIndex:ee,onHighlightedIndexChange:O}=D(),k=z(c),A=v(e,k)||void 0,j=B.useMemo(()=>({disabled:i,id:A,value:o}),[i,A,o]),{compositeProps:te,compositeRef:N,index:P}=r({metadata:j}),F=o===h,I=B.useRef(!1),R=B.useRef(null),re=L(e=>{R.current?.(),R.current=e?w(e):null});M(()=>{I.current?I.current=!1:F&&P>-1&&ee!==P&&(E!=null&&u(E,m(C(E)))||i||O(P))},[F,P,ee,O,i,E]);let{getButtonProps:ie,buttonRef:H}=d({disabled:i,native:l,focusableWhenDisabled:!0}),W=_(o),G=B.useRef(!1);function K(e){y(o,T(ne,e.nativeEvent,void 0,{activationDirection:`none`}))}function q(e){F||i||K(e)}function J(e){F||i||S&&!G.current&&K(e)}function oe(e){if(F||i)return;G.current=e.button!==0;let t=C(e.currentTarget);function n(){G.current=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n)}t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n)}return g(`button`,e,{state:{disabled:i,active:F,orientation:b,tabActivationDirection:x},ref:[t,H,N,re],props:[te,{role:`tab`,"aria-controls":W,"aria-selected":F,id:A,onClick:q,onFocus:J,onPointerDown:oe,[s]:F?``:void 0,onKeyDownCapture(){I.current=!0}},p,ie],stateAttributesMapping:U})}),se=`data-index`,ce={...U,...I},le=B.forwardRef(function(e,t){let{className:r,value:i,render:a,keepMounted:o=!1,style:s,...c}=e,{value:l,getTabIdByPanelValue:u,orientation:d,tabActivationDirection:f,registerMountedTabPanel:m}=V(),h=z(),{ref:_,index:v}=p(),y=i===l,{mounted:b,transitionStatus:x,setMounted:S}=n(y),C=!b,w=u(i),T={hidden:C,orientation:d,tabActivationDirection:f,transitionStatus:x},E=B.useRef(null),D=g(`div`,e,{state:T,ref:[t,_,E],props:[{"aria-labelledby":w,hidden:C,id:h,role:`tabpanel`,tabIndex:y?0:-1,inert:j(!y),[se]:v},c],stateAttributesMapping:ce});return k({open:y,ref:E,onComplete(){y||S(!1)}}),M(()=>{if(!(h==null||C&&!o))return m(i,h)},[C,o,i,h,m]),!o&&!b?null:D}),ue=B.forwardRef(function(e,t){let{activateOnFocus:n=!1,className:r,loopFocus:i=!0,render:a,style:o,...s}=e,{orientation:c,setTabMap:l,tabActivationDirection:u}=V(),[d,f]=B.useState(0),[p,m]=B.useState(null),h=B.useRef(new Set),g=B.useRef(new Set),_=B.useRef(null);M(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{h.current.forEach(e=>{e()})});return _.current=e,p&&e.observe(p),g.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),_.current=null}},[p]);let v=L(e=>(h.current.add(e),()=>{h.current.delete(e)})),b=L(e=>(g.current.add(e),_.current?.observe(e),()=>{g.current.delete(e),_.current?.unobserve(e)})),x={orientation:c,tabActivationDirection:u},S={"aria-orientation":c===`vertical`?`vertical`:void 0,role:`tablist`},C=B.useMemo(()=>({activateOnFocus:n,registerIndicatorUpdateListener:v,registerTabResizeObserverElement:b,tabsListElement:p}),[n,v,b,p]);return(0,W.jsx)(J.Provider,{value:C,children:(0,W.jsx)(O,{render:a,className:r,style:o,state:x,refs:[t,m],props:[S,s],stateAttributesMapping:U,highlightedIndex:d,enableHomeAndEndKeys:!0,loopFocus:i,orientation:c,onHighlightedIndexChange:f,onMapChange:l,disabledIndices:y})})}),de=(0,B.createContext)(void 0);function Y({className:e,onValueChange:t,...n}){let r=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,W.jsx)(de,{value:r,children:(0,W.jsx)(G,{className:A(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function X({label:e,size:t,fill:n,thumbGroup:r,activateOnFocus:i=!0,className:o,children:s,...c}){return(0,W.jsx)(ue,{className:f({size:t,fill:n,className:o}),"aria-label":e,activateOnFocus:i,...c,children:(0,W.jsxs)(`div`,{className:a,children:[(0,W.jsx)(b,{group:r}),s]})})}function Z({className:e,children:t,...n}){let r=c(t);return(0,W.jsx)(oe,{className:re(e),...n,children:r===void 0?t:(0,W.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":r,children:r})})}function fe({shown:e,render:t,ref:n,...r}){let a=(0,B.use)(de),o=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>{e&&o.current!==null&&a!==void 0&&(a.current??=i(),a.current.show(o.current))},[e,a]),E({defaultTagName:`div`,render:t,ref:n===void 0?o:[n,o],props:r})}function Q({className:e,render:t,...n}){return(0,W.jsx)(le,{className:A(`ui-tabs__panel`,o,e),render:(e,{hidden:n,transitionStatus:r})=>(0,W.jsx)(fe,{...e,render:t,shown:!n&&r!==`ending`}),...n})}var pe={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},$=x({ja:{sizes:`サイズ`,basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{sizes:`尺寸`,basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{sizes:`Sizes`,basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function me(){let e=R($);return(0,W.jsxs)(Y,{defaultValue:`digest`,style:{width:420},children:[(0,W.jsxs)(X,{label:e.switch,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,children:e.talk}),(0,W.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,W.jsx)(Q,{value:`list`,children:e.listText}),(0,W.jsx)(Q,{value:`digest`,children:e.digestText}),(0,W.jsx)(Q,{value:`talk`,children:e.talkText}),(0,W.jsx)(Q,{value:`memo`,children:e.memoText})]})}function he({size:e}){let t=R($);return(0,W.jsx)(Y,{defaultValue:`list`,children:(0,W.jsxs)(X,{label:t.switch,size:e,children:[(0,W.jsx)(Z,{value:`list`,children:t.list}),(0,W.jsx)(Z,{value:`digest`,children:t.digest})]})})}function ge(){return(0,W.jsxs)(P,{by:`size`,wide:!0,children:[(0,W.jsx)(he,{size:`large`}),(0,W.jsx)(he,{size:`regular`}),(0,W.jsx)(he,{size:`compact`})]})}function _e(){let e=R($);return(0,W.jsxs)(Y,{defaultValue:`list`,style:{width:420},children:[(0,W.jsxs)(X,{label:e.switch,size:`compact`,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,disabled:!0,children:e.talk})]}),(0,W.jsx)(Q,{value:`list`,children:e.three}),(0,W.jsx)(Q,{value:`digest`,children:e.later})]})}function ve(){let e=R($),[t,n]=(0,B.useState)(`digest`);return(0,W.jsx)(`div`,{style:{width:400,minWidth:320,maxWidth:`100%`,height:160,padding:`var(--space-7)`,borderRadius:`var(--surface-radius-section)`,cornerShape:`squircle`,boxShadow:`inset 0 0 0 1px var(--color-border)`,overflow:`hidden`,resize:`horizontal`},children:(0,W.jsxs)(Y,{value:t,onValueChange:n,children:[(0,W.jsxs)(X,{label:e.info,fill:!0,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,children:e.talk}),(0,W.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,W.jsx)(Q,{value:`list`,children:e.listText}),(0,W.jsx)(Q,{value:`digest`,children:e.digestText}),(0,W.jsx)(Q,{value:`talk`,children:e.talkText}),(0,W.jsx)(Q,{value:`memo`,children:e.memoText})]})})}function ye(){let e=R($);return(0,W.jsxs)(w,{children:[(0,W.jsx)(S,{id:`basic`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:me}),(0,W.jsx)(S,{id:`sizes`,code:{ja:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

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
}`},needs:{parts:[],packages:[]},title:e.sizes,of:ge}),(0,W.jsx)(S,{id:`disabled`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
}`},needs:{parts:[],packages:[]},title:e.withDisabled,of:_e}),(0,W.jsx)(S,{id:`side-panel`,code:{ja:`import { useState } from "react";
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