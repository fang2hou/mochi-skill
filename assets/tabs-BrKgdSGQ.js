import{Ca as e,Cs as t,Da as n,Do as r,Ea as i,Eo as a,Fs as o,Gc as s,Jo as c,Kc as l,La as u,Oa as d,Ra as f,Sa as p,Wo as m,Ws as h,Ys as g,Zs as _,_c as v,ci as y,cr as b,dc as x,do as S,ic as C,is as w,ji as T,lr as E,ls as D,mc as ee,nc as O,no as k,oa as A,oi as j,pc as M,qs as te,rc as N,rs as P,sr as F,tc as I,uc as L,ws as R,xo as z,za as ne}from"./index-B9DE45x2.js";var B=l(s(),1),re=B.createContext(void 0);function V(){let e=B.useContext(re);if(e===void 0)throw Error(O(64));return e}var H=`data-activation-direction`,U={tabActivationDirection:e=>({[H]:e})},W=L(),G=B.forwardRef(function(e,t){let{className:r,defaultValue:i=0,onValueChange:a,orientation:o=`horizontal`,render:s,value:l,style:u,...f}=e,p=e.defaultValue!==void 0,h=B.useRef([]),[g,_]=B.useState(()=>new Map),[v,y]=d({controlled:l,default:i,name:`Tabs`,state:`value`}),b=l!==void 0,[x,S]=B.useState(()=>new Map),w=B.useRef(void 0),T=B.useCallback(e=>K(x,e)?.[0]??null,[x]),[E,O]=B.useState(()=>({previousValue:v,tabActivationDirection:`none`})),{previousValue:k,tabActivationDirection:A}=E,j=A,M=v;k!==v&&(j=q(k,v,o,x),k!=null&&v!=null&&K(x,v)==null&&(M=k));let te=k!==M||A!==j;N(()=>{te&&O({previousValue:M,tabActivationDirection:j})},[M,te,j]);let F=C((e,t)=>{t.activationDirection=q(v,e,o,x),a?.(e,t),t.isCanceled||y(()=>e)}),I=C((e,t)=>{a?.(e,D(t,void 0,void 0,{activationDirection:`none`}))}),L=C((e,t)=>(_(n=>{let r=new Map(n);return r.set(e,t),r}),()=>{_(n=>{if(n.get(e)!==t)return n;let r=new Map(n);return r.delete(e),r})})),R=B.useCallback(e=>g.get(e),[g]),z=B.useCallback(e=>K(x,e)?.[1].id,[x]),ne=B.useMemo(()=>({getTabElementBySelectedValue:T,getTabIdByPanelValue:z,getTabPanelIdByValue:R,onValueChange:F,orientation:o,registerMountedTabPanel:L,setTabMap:S,tabActivationDirection:j,value:v}),[T,z,R,F,o,L,S,j,v]),V=B.useRef(!p),H=B.useRef(i),G=B.useRef(p);N(()=>{if(b)return;function e(e,t){y(()=>e),O({previousValue:e,tabActivationDirection:`none`}),I(e,t),V.current=!1}if(x.size===0){v!==null&&w.current?.isConnected===!1&&e(null,P);return}w.current=x.keys().next().value;let t=K(x,v)?.[1],n=t?.disabled,r=t==null&&v!==null;if(!n&&v===H.current&&(G.current=!1),G.current&&n&&v===H.current)return;let i=V.current;if(n||r){let t=null;for(let e of x.values())if(!e.disabled){t=e.value??null;break}if(v===t){V.current=!1;return}let r=P;i?r=c:n&&(r=m),e(t,r)}else i&&t!=null&&(I(v,c),V.current=!1)},[b,I,y,x,v]);let J=ee(`div`,e,{state:{orientation:o,tabActivationDirection:j},ref:t,props:f,stateAttributesMapping:U});return(0,W.jsx)(re.Provider,{value:ne,children:(0,W.jsx)(n,{elementsRef:h,children:J})})});function K(e,t){for(let n of e)if(t===n[1].value)return n}function q(e,t,n,r){if(e==null||t==null)return`none`;let[i,a,o]=n===`horizontal`?[`left`,`left`,`right`]:[`top`,`up`,`down`],s=K(r,e)?.[0],c=K(r,t)?.[0];if(s==null||c==null)return s!==c&&(typeof e==`number`||typeof e==`string`)&&typeof e==typeof t?t>e?o:a:`none`;let l=s.getBoundingClientRect()[i],u=c.getBoundingClientRect()[i];return u<l?a:u>l?o:`none`}var J=B.createContext(void 0);function ie(){let e=B.useContext(J);if(e===void 0)throw Error(O(65));return e}var ae=B.forwardRef(function(e,t){let{className:n,disabled:r=!1,render:i,value:a,id:s,nativeButton:c=!0,style:l,...d}=e,{value:f,getTabPanelIdByValue:p,onValueChange:m,orientation:h,tabActivationDirection:v}=V(),{activateOnFocus:y,registerTabResizeObserverElement:b,tabsListElement:x}=ie(),{highlightedIndex:S,onHighlightedIndexChange:T}=I(),E=z(s),O=k(e,E)||void 0,A=B.useMemo(()=>({disabled:r,id:O,value:a}),[r,O,a]),{compositeProps:j,compositeRef:M,index:P}=u({metadata:A}),F=a===f,L=B.useRef(!1),R=B.useRef(null),re=C(e=>{R.current?.(),R.current=e?b(e):null});N(()=>{L.current?L.current=!1:F&&P>-1&&S!==P&&(x!=null&&g(x,te(_(x)))||r||T(P))},[F,P,S,T,r,x]);let{getButtonProps:H,buttonRef:W}=o({disabled:r,native:c,focusableWhenDisabled:!0}),G=p(a),K=B.useRef(!1);function q(e){m(a,D(w,e.nativeEvent,void 0,{activationDirection:`none`}))}function J(e){F||r||q(e)}function ae(e){F||r||y&&!K.current&&q(e)}function oe(e){if(F||r)return;K.current=e.button!==0;let t=_(e.currentTarget);function n(){K.current=!1,t.removeEventListener(`pointerup`,n),t.removeEventListener(`pointercancel`,n)}t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n)}return ee(`button`,e,{state:{disabled:r,active:F,orientation:h,tabActivationDirection:v},ref:[t,W,M,re],props:[j,{role:`tab`,"aria-controls":G,"aria-selected":F,id:O,onClick:J,onFocus:ae,onPointerDown:oe,[ne]:F?``:void 0,onKeyDownCapture(){L.current=!0}},d,H],stateAttributesMapping:U})}),oe=`data-index`,se={...U,...h},ce=B.forwardRef(function(e,t){let{className:n,value:i,render:o,keepMounted:s=!1,style:c,...l}=e,{value:u,getTabIdByPanelValue:d,orientation:p,tabActivationDirection:m,registerMountedTabPanel:h}=V(),g=z(),{ref:_,index:v}=f(),y=i===u,{mounted:b,transitionStatus:x,setMounted:C}=r(y),w=!b,T=d(i),E={hidden:w,orientation:p,tabActivationDirection:m,transitionStatus:x},D=B.useRef(null),O=ee(`div`,e,{state:E,ref:[t,_,D],props:[{"aria-labelledby":T,hidden:w,id:g,role:`tabpanel`,tabIndex:y?0:-1,inert:S(!y),[oe]:v},l],stateAttributesMapping:se});return a({open:y,ref:D,onComplete(){y||C(!1)}}),N(()=>{if(!(g==null||w&&!s))return h(i,g)},[w,s,i,g,h]),!s&&!b?null:O}),le=B.forwardRef(function(e,t){let{activateOnFocus:n=!1,className:r,loopFocus:a=!0,render:o,style:s,...c}=e,{orientation:l,setTabMap:u,tabActivationDirection:d}=V(),[f,p]=B.useState(0),[m,h]=B.useState(null),g=B.useRef(new Set),_=B.useRef(new Set),y=B.useRef(null);N(()=>{if(typeof ResizeObserver>`u`)return;let e=new ResizeObserver(()=>{g.current.forEach(e=>{e()})});return y.current=e,m&&e.observe(m),_.current.forEach(t=>{e.observe(t)}),()=>{e.disconnect(),y.current=null}},[m]);let b=C(e=>(g.current.add(e),()=>{g.current.delete(e)})),x=C(e=>(_.current.add(e),y.current?.observe(e),()=>{_.current.delete(e),y.current?.unobserve(e)})),S={orientation:l,tabActivationDirection:d},w={"aria-orientation":l===`vertical`?`vertical`:void 0,role:`tablist`},T=B.useMemo(()=>({activateOnFocus:n,registerIndicatorUpdateListener:b,registerTabResizeObserverElement:x,tabsListElement:m}),[n,b,x,m]);return(0,W.jsx)(J.Provider,{value:T,children:(0,W.jsx)(i,{render:o,className:r,style:s,state:S,refs:[t,h],props:[w,c],stateAttributesMapping:U,highlightedIndex:f,enableHomeAndEndKeys:!0,loopFocus:a,orientation:l,onHighlightedIndexChange:p,onMapChange:u,disabledIndices:v})})}),ue=(0,B.createContext)(void 0);function Y({className:e,onValueChange:t,...n}){let r=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>()=>{r.current?.stop(),r.current=null},[]),(0,W.jsx)(ue,{value:r,children:(0,W.jsx)(G,{className:x(`ui-tabs`,e),onValueChange:e=>{e!==null&&t?.(e)},...n})})}function X({label:t,size:n,fill:r,thumbGroup:i,activateOnFocus:a=!0,className:o,children:s,...c}){return(0,W.jsxs)(le,{className:e({size:n,fill:r,className:o}),"aria-label":t,activateOnFocus:a,...c,children:[(0,W.jsx)(A,{group:i}),s]})}function Z({className:e,children:t,...n}){let r=T(t);return(0,W.jsx)(ae,{className:p(e),...n,children:r===void 0?t:(0,W.jsx)(`span`,{className:`ui-segmented__label ui-bold-room`,"data-text":r,children:r})})}function de({shown:e,render:t,ref:n,...r}){let i=(0,B.use)(ue),a=(0,B.useRef)(null);return(0,B.useLayoutEffect)(()=>{e&&a.current!==null&&i!==void 0&&(i.current??=R(),i.current.show(a.current))},[e,i]),M({defaultTagName:`div`,render:t,ref:n===void 0?a:[n,a],props:r})}function Q({className:e,render:n,...r}){return(0,W.jsx)(ce,{className:x(`ui-tabs__panel`,t,e),render:(e,{hidden:t,transitionStatus:r})=>(0,W.jsx)(de,{...e,render:n,shown:!t&&r!==`ending`}),...r})}var fe={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},$=j({ja:{sizes:`サイズ`,basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{sizes:`尺寸`,basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{sizes:`Sizes`,basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function pe(){let e=y($);return(0,W.jsxs)(Y,{defaultValue:`digest`,children:[(0,W.jsxs)(X,{label:e.switch,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,children:e.talk}),(0,W.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,W.jsx)(Q,{value:`list`,children:e.listText}),(0,W.jsx)(Q,{value:`digest`,children:e.digestText}),(0,W.jsx)(Q,{value:`talk`,children:e.talkText}),(0,W.jsx)(Q,{value:`memo`,children:e.memoText})]})}function me({size:e}){let t=y($);return(0,W.jsx)(Y,{defaultValue:`list`,children:(0,W.jsxs)(X,{label:t.switch,size:e,children:[(0,W.jsx)(Z,{value:`list`,children:t.list}),(0,W.jsx)(Z,{value:`digest`,children:t.digest})]})})}function he(){return(0,W.jsxs)(E,{by:`size`,wide:!0,children:[(0,W.jsx)(me,{size:`large`}),(0,W.jsx)(me,{size:`regular`}),(0,W.jsx)(me,{size:`compact`})]})}function ge(){let e=y($);return(0,W.jsxs)(Y,{defaultValue:`list`,children:[(0,W.jsxs)(X,{label:e.switch,size:`compact`,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,disabled:!0,children:e.talk})]}),(0,W.jsx)(Q,{value:`list`,children:e.three}),(0,W.jsx)(Q,{value:`digest`,children:e.later})]})}function _e(){let e=y($),[t,n]=(0,B.useState)(`digest`);return(0,W.jsx)(`div`,{style:{width:400,minWidth:320,maxWidth:`100%`,height:160,padding:`var(--space-7)`,borderRadius:`var(--surface-radius-section)`,cornerShape:`squircle`,boxShadow:`inset 0 0 0 1px var(--color-border)`,overflow:`hidden`,resize:`horizontal`},children:(0,W.jsxs)(Y,{value:t,onValueChange:n,children:[(0,W.jsxs)(X,{label:e.info,fill:!0,children:[(0,W.jsx)(Z,{value:`list`,children:e.list}),(0,W.jsx)(Z,{value:`digest`,children:e.digest}),(0,W.jsx)(Z,{value:`talk`,children:e.talk}),(0,W.jsx)(Z,{value:`memo`,children:e.memo})]}),(0,W.jsx)(Q,{value:`list`,children:e.listText}),(0,W.jsx)(Q,{value:`digest`,children:e.digestText}),(0,W.jsx)(Q,{value:`talk`,children:e.talkText}),(0,W.jsx)(Q,{value:`memo`,children:e.memoText})]})})}function ve(){let e=y($);return(0,W.jsxs)(b,{children:[(0,W.jsx)(F,{id:`basic`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest">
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
    <Tabs defaultValue="digest">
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
    <Tabs defaultValue="digest">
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
    </Tabs>
  );
}`,zh:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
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
    </Tabs>
  );
}`,en:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list">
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