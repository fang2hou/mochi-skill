import{Ba as e,Ca as t,Da as n,Do as r,Go as i,Gs as a,Is as o,Js as s,Kc as c,Mi as l,Oa as u,Oo as ee,Qs as d,Ra as f,So as p,Ts as m,Xs as h,Yo as g,ac as _,as as v,dc as y,dr as b,fc as x,fo as S,fr as C,hc as te,ic as w,is as T,ka as E,li as D,mc as O,nc as k,qc as A,rc as j,ro as M,sa as N,si as P,ur as F,us as ne,vc as I,wa as L,ws as R,za as z}from"./index-BhjCUGJW.js";var B=A(c(),1),re=B.createContext(void 0);function V(){let e=B.useContext(re);if(e===void 0)throw Error(j(64));return e}var H=`data-activation-direction`,U={tabActivationDirection:e=>({[H]:e})},W=y(),G=B.forwardRef(function(e,t){let{className:n,defaultValue:r=0,onValueChange:a,orientation:o=`horizontal`,render:s,value:c,style:l,...ee}=e,d=e.defaultValue!==void 0,f=B.useRef([]),[p,m]=B.useState(()=>new Map),[h,v]=E({controlled:c,default:r,name:`Tabs`,state:`value`}),y=c!==void 0,[b,x]=B.useState(()=>new Map),S=B.useRef(void 0),C=B.useCallback(e=>K(b,e)?.[0]??null,[b]),[D,O]=B.useState(()=>({previousValue:h,tabActivationDirection:`none`})),{previousValue:k,tabActivationDirection:A}=D,j=A,M=h;k!==h&&(j=q(k,h,o,b),k!=null&&h!=null&&K(b,h)==null&&(M=k));let N=k!==M||A!==j;w(()=>{N&&O({previousValue:M,tabActivationDirection:j})},[M,N,j]);let P=_((e,t)=>{t.activationDirection=q(h,e,o,b),a?.(e,t),t.isCanceled||v(()=>e)}),F=_((e,t)=>{a?.(e,ne(t,void 0,void 0,{activationDirection:`none`}))}),I=_((e,t)=>(m(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{m(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),L=B.useCallback(e=>p.get(e),[p]),R=B.useCallback(e=>K(b,e)?.[1].id,[b]),z=B.useMemo(()=>({getTabElementBySelectedValue:C,getTabIdByPanelValue:R,getTabPanelIdByValue:L,onValueChange:P,orientation:o,registerMountedTabPanel:I,setTabMap:x,tabActivationDirection:j,value:h}),[C,R,L,P,o,I,x,j,h]),V=B.useRef(!d),H=B.useRef(r),G=B.useRef(d);w(()=>{if(y)return;function e(e,t){v(()=>e),O({previousValue:e,tabActivationDirection:`none`}),F(e,t),V.current=!1}if(b.size===0){h!==null&&S.current?.isConnected===!1&&e(null,T);return}S.current=b.keys().next().value;let t=K(b,h)?.[1],n=t?.disabled,r=t==null&&h!==null;if(!n&&h===H.current&&(G.current=!1),G.current&&n&&h===H.current)return;let a=V.current;if(n||r){let t=null;for(let e of b.values())if(!e.disabled){t=e.value??null;break}if(h===t){V.current=!1;return}let r=T;a?r=g:n&&(r=i),e(t,r)}else a&&t!=null&&(F(h,g),V.current=!1)},[y,F,v,b,h]);let J=te(`div`,e,{state:{orientation:o,tabActivationDirection:j},ref:t,props:ee,stateAttributesMapping:U});return(0,W.jsx)(re.Provider,{value:z,children:(0,W.jsx)(u,{elementsRef:f,children:J})})});function K(e,t){for(let n of e)if(t===n[1].value)return n}function q(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=K(r,e)?.[0],c=K(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var J=B.createContext(void 0);function ie(){let e=B.useContext(J);if(e===void 0)throw Error(j(65));return e}var ae=B.forwardRef(function(t,n){let{className:r,disabled:i=!1,render:a,value:c,id:l,nativeButton:u=!0,style:ee,...m}=t,{value:g,getTabPanelIdByValue:y,onValueChange:b,orientation:x,tabActivationDirection:S}=V(),{activateOnFocus:C,registerTabResizeObserverElement:T,tabsListElement:E}=ie(),{highlightedIndex:D,onHighlightedIndexChange:O}=k(),A=p(l),j=M(t,A)||void 0,N=B.useMemo(()=>({disabled:i,id:j,value:c}),[i,j,c]),{compositeProps:P,compositeRef:F,index:I}=f({metadata:N}),L=c===g,R=B.useRef(!1),z=B.useRef(null),re=_(e=>{z.current?.(),z.current=e?T(e):null});w(()=>{R.current?R.current=!1:L&&I>-1&&D!==I&&(E!=null&&h(E,s(d(E)))||i||O(I))},[L,I,D,O,i,E]);let{getButtonProps:H,buttonRef:W}=o({disabled:i,native:u,focusableWhenDisabled:!0}),G=y(c),K=B.useRef(!1);function q(e){b(c,ne(v,e.nativeEvent,void 0,{activationDirection:`none`}))}function J(e){L||i||q(e)}function ae(e){L||i||C&&!K.current&&q(e)}function oe(e){if(L||i)return;K.current=e.button!==0;let t=d(e.currentTarget);function n(){K.current=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n)}t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n)}return te(`button`,t,{state:{disabled:i,active:L,orientation:x,tabActivationDirection:S},ref:[n,W,F,re],props:[P,{role:`tab`,"aria-controls":G,"aria-selected":L,id:j,onClick:J,onFocus:ae,onPointerDown:oe,[e]:L?``:void 0,onKeyDownCapture(){R.current=!0}},m,H],stateAttributesMapping:U})}),oe=`data-index`,se={...U,...a},ce=B.forwardRef(function(e,t){let{className:n,value:i,render:a,keepMounted:o=!1,style:s,...c}=e,{value:l,getTabIdByPanelValue:u,orientation:d,tabActivationDirection:f,registerMountedTabPanel:m}=V(),h=p(),{ref:g,index:_}=z(),v=i===l,{mounted:y,transitionStatus:b,setMounted:x}=ee(v),C=!y,T=u(i),E={hidden:C,orientation:d,tabActivationDirection:f,transitionStatus:b},D=B.useRef(null),O=te(`div`,e,{state:E,ref:[t,g,D],props:[{"aria-labelledby":T,hidden:C,id:h,role:`tabpanel`,tabIndex:v?0:-1,inert:S(!v),[oe]:_},c],stateAttributesMapping:se});return r({open:v,ref:D,onComplete(){v||x(!1)}}),w(()=>{if(!(h==null||C&&!o))return m(i,h)},[C,o,i,h,m]),!o&&!y?null:O}),le=B.forwardRef(function(e,t){let{activateOnFocus:r=!1,className:i,loopFocus:a=!0,render:o,style:s,...c}=e,{orientation:l,setTabMap:u,tabActivationDirection:ee}=V(),[d,f]=B.useState(0),[p,m]=B.useState(null),h=B.useRef(new Set),g=B.useRef(new Set),v=B.useRef(null);w(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{h.current.forEach(e=>{e()})});return v.current=e,p&&e.observe(p),g.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),v.current=null}},[p]);let y=_(e=>(h.current.add(e),()=>{h.current.delete(e)})),b=_(e=>(g.current.add(e),v.current?.observe(e),()=>{g.current.delete(e),v.current?.unobserve(e)})),x={orientation:l,tabActivationDirection:ee},S={"aria-orientation":l===`vertical`?`vertical`:void 0,role:`tablist`},C=B.useMemo(()=>({activateOnFocus:r,registerIndicatorUpdateListener:y,registerTabResizeObserverElement:b,tabsListElement:p}),[r,y,b,p]);return(0,W.jsx)(J.Provider,{value:C,children:(0,W.jsx)(n,{render:o,className:i,style:s,state:x,refs:[t,m],props:[S,c],stateAttributesMapping:U,highlightedIndex:d,enableHomeAndEndKeys:!0,loopFocus:a,orientation:l,onHighlightedIndexChange:f,onMapChange:u,disabledIndices:I})})}),ue=(0,B.createContext)(void 0);function Y({className:e,onValueChange:t,...n}){let r=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,W.jsx)(ue,{value:r,children:(0,W.jsx)(G,{className:x(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function X({label:e,size:t,fill:n,thumbGroup:r,activateOnFocus:i=!0,className:a,children:o,...s}){return(0,W.jsxs)(le,{className:L({size:t,fill:n,className:a}),"aria-label":e,activateOnFocus:i,...s,children:[(0,W.jsx)(N,{group:r}),o]})}function Z({className:e,children:n,...r}){let i=l(n);return(0,W.jsx)(ae,{className:t(e),...r,children:i===void 0?n:(0,W.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":i,children:i})})}function de({shown:e,render:t,ref:n,...r}){let i=(0,B.use)(ue),a=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>{e&&a.current!==null&&i!==void 0&&(i.current??=m(),i.current.show(a.current))},[e,i]),O({defaultTagName:`div`,render:t,ref:n===void 0?a:[n,a],props:r})}function Q({className:e,render:t,...n}){return(0,W.jsx)(ce,{className:x(`ui-tabs__panel`,R,e),render:(e,{hidden:n,transitionStatus:r})=>(0,W.jsx)(de,{...e,render:t,shown:!n&&r!==`ending`}),...n})}var fe={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},$=P({ja:{sizes:`サイズ`,basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{sizes:`尺寸`,basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{sizes:`Sizes`,basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function pe(){let e=D($);return(0,W.jsxs)(Y,{defaultValue:`digest`,style:{width:420},children:[(0,W.jsxs)(X,{label:e.switch,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,children:e.talk}),(0,W.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,W.jsx)(Q,{value:`list`,children:e.listText}),(0,W.jsx)(Q,{value:`digest`,children:e.digestText}),(0,W.jsx)(Q,{value:`talk`,children:e.talkText}),(0,W.jsx)(Q,{value:`memo`,children:e.memoText})]})}function me({size:e}){let t=D($);return(0,W.jsx)(Y,{defaultValue:`list`,children:(0,W.jsxs)(X,{label:t.switch,size:e,children:[(0,W.jsx)(Z,{value:`list`,children:t.list}),(0,W.jsx)(Z,{value:`digest`,children:t.digest})]})})}function he(){return(0,W.jsxs)(C,{by:`size`,wide:!0,children:[(0,W.jsx)(me,{size:`large`}),(0,W.jsx)(me,{size:`regular`}),(0,W.jsx)(me,{size:`compact`})]})}function ge(){let e=D($);return(0,W.jsxs)(Y,{defaultValue:`list`,style:{width:420},children:[(0,W.jsxs)(X,{label:e.switch,size:`compact`,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,disabled:!0,children:e.talk})]}),(0,W.jsx)(Q,{value:`list`,children:e.three}),(0,W.jsx)(Q,{value:`digest`,children:e.later})]})}function _e(){let e=D($),[t,n]=(0,B.useState)(`digest`);return(0,W.jsx)(`div`,{style:{width:400,minWidth:320,maxWidth:`100%`,height:160,padding:`var(--space-7)`,borderRadius:`var(--surface-radius-section)`,cornerShape:`squircle`,boxShadow:`inset 0 0 0 1px var(--color-border)`,overflow:`hidden`,resize:`horizontal`},children:(0,W.jsxs)(Y,{value:t,onValueChange:n,children:[(0,W.jsxs)(X,{label:e.info,fill:!0,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,children:e.talk}),(0,W.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,W.jsx)(Q,{value:`list`,children:e.listText}),(0,W.jsx)(Q,{value:`digest`,children:e.digestText}),(0,W.jsx)(Q,{value:`talk`,children:e.talkText}),(0,W.jsx)(Q,{value:`memo`,children:e.memoText})]})})}function ve(){let e=D($);return(0,W.jsxs)(b,{children:[(0,W.jsx)(F,{id:`basic`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
}`},needs:[],title:e.basic,note:e.basicNote,of:pe}),(0,W.jsx)(F,{id:`sizes`,code:{ja:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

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
}`},needs:[],title:e.sizes,of:he}),(0,W.jsx)(F,{id:`disabled`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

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
}`},needs:[],title:e.withDisabled,of:ge}),(0,W.jsx)(F,{id:`side-panel`,code:{ja:`import { useState } from "react";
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
}`},needs:[],title:e.scene,note:e.sceneNote,of:_e})]})}export{ve as default,fe as meta};