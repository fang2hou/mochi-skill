import{$c as e,Fi as t,Gi as n,Hi as r,Ki as i,Ls as a,Mi as o,Ni as s,Oc as c,Pi as l,Ui as u,Wi as d,Y as f,Zs as p,ai as m,b as h,d as g,g as _,gl as v,h as y,hl as ee,kc as b,l as x,la as S,m as C,o as w,p as T,qi as E,si as D,x as O}from"./index-cJFtIsY0.js";var k=v(ee(),1),A=(e,t)=>e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1,j=e=>e!==void 0&&Number.parseFloat(String(e))===0;function M(e,t){let{defaultSize:n,minSize:r=0,maxSize:i,collapsible:a,size:o}=e,s=o===void 0?t?.folded??!1:j(o),c=o===void 0||s?t?.size:o;return{size:t===void 0&&c===void 0?n:c,weight:t?.weight??1,min:r,max:i,folded:s&&(a===!0||o!==void 0)}}var N=e=>e===void 0||typeof e==`number`&&Number.isFinite(e)||typeof e==`string`&&/^[\d.]+%$/.test(e);function P(e,t){try{let n=JSON.parse(o(e)??`[]`);return Array.isArray(n)&&n.length===t&&n.every(e=>typeof e?.weight==`number`&&typeof e.folded==`boolean`&&N(e.size))?n:[]}catch{return[]}}var F=class{#e;#t;#n=new Map;#r=new Map;#i;#a=!1;#o=!1;constructor(e,t){this.#e=e===`horizontal`,this.#t=t}setHeld(e,t){this.#o=t,t||window.setTimeout(()=>{for(let{box:t,options:n}of this.#f(e)??[])n().size!==void 0&&this.changePanel(t)})}watch(e){this.#i=e;let t=this.#c(),n=this.#t===void 0?[]:P(this.#t,t.length);for(let[e,r]of t.entries()){let t=n[e];t!==void 0&&r.options().size===void 0&&(r.wish={...r.wish,...t,size:t.size})}let r=new ResizeObserver(()=>this.#h());return r.observe(e),this.#h(),()=>{r.disconnect();for(let{hand:e}of this.#r.values())e.stop();this.#i=void 0}}addPanel(e,t){let n=M(t());return this.#n.set(e,{box:e,options:t,wish:n,told:NaN,held:0,opening:!1}),this.#m(),()=>{this.#n.delete(e),this.#m()}}addLine(e){let t=u(this.#C(e));return this.#r.set(e,{element:e,hand:t}),this.#m(),()=>{t.stop(),this.#r.delete(e),this.#m()}}handOf(e){return this.#f(e)===void 0?void 0:this.#r.get(e)?.hand}changePanel(e){let t=this.#n.get(e);if(t===void 0||this.#o)return;let n=t.options(),r=M(n,t.wish),{size:i}=n,a=i!==void 0&&!(typeof i==`number`&&Math.abs(i-t.told)<1),o=a?this.#p(t):void 0;if(this.#i===void 0||o===void 0){let{wish:e}=t;if(e.min===r.min&&e.max===r.max&&e.folded===r.folded&&!a)return;t.wish=a?r:{...r,size:e.size},this.#m();return}let s=this.#f(o.element);if(s===void 0)return;let c=s[0]===t,l=this.#d(s[0])+this.#d(s[1]);if(t.wish={...r,folded:t.wish.folded},r.folded){o.hand.go({size:c?0:l,folded:c?`before`:`after`});return}let u=this.#s(t,r);o.hand.go({size:c?u:l-u,folded:void 0})}#s(e,t){let n=this.#c(),r=n.map(n=>n===e?{...t,folded:!1}:n.wish);return i(this.#l(),r)[n.indexOf(e)]??0}#c(){return[...this.#n.values()].sort((e,t)=>A(e.box,t.box))}#l(){let e=e=>this.#e?e.offsetWidth:e.offsetHeight,t=this.#i;return t===void 0?0:[...this.#r.keys()].reduce((t,n)=>t-e(n),this.#e?t.clientWidth:t.clientHeight)}#u(){let e=this.#c(),t=i(this.#l(),e.map(({wish:e})=>e));return new Map(e.map((e,n)=>[e,t[n]??0]))}#d(e){return this.#u().get(e)??0}#f(e){let t=this.#c(),n=t.findIndex(({box:t})=>A(e,t)<0),r=[t[n-1],t[n]];return r[0]&&r[1]?[r[0],r[1]]:void 0}#p(e){let t=[...this.#r.values()].filter(({element:t})=>this.#f(t)?.includes(e));return t.find(({element:t})=>this.#f(t)?.[0]===e)??t[0]}#m(){this.#a||this.#i===void 0||(this.#a=!0,queueMicrotask(()=>{this.#a=!1,this.#h()}))}#h(){let e=this.#l();if(!(this.#i===void 0||e<=0)){for(let{hand:e}of this.#r.values())e.stop();for(let[t,n]of this.#u()){let{least:r}=d(t.wish,e);t.opening=t.wish.folded,t.held=t.wish.folded?Math.max(t.held,r):Math.min(r,n),this.#g(t,n),this.#_(t),t.told=Math.round(n)}this.#v()}}#g({box:e,held:t},n){e.style.flex=`0 0 ${n}px`;let{firstElementChild:r}=e;r instanceof HTMLElement&&(r.style[this.#e?`minWidth`:`minHeight`]=`${t}px`)}#_({box:e,wish:t}){e.inert=t.folded,e.toggleAttribute(`data-collapsed`,t.folded)}#v(){for(let e of this.#r.keys()){let n=this.#f(e);n!==void 0&&(e.setAttribute(`aria-controls`,n[0].box.id),t(e,this.#y(n),this.#b(n)))}}#y(e){let t=this.#l(),[r,i]=e.map(e=>({...d(e.wish,t),folds:e.options().collapsible===!0})),a=this.#d(e[0])+this.#d(e[1]);return r&&i?n(a,r,i):{least:0,most:a}}#b([e,t]){let n=e.wish.folded?`before`:t.wish.folded?`after`:void 0;return{size:this.#d(e),folded:n}}#x(e,t,n){let r=Math.round(t);(n!==`onSizeChange`||r!==e.told)&&(n===`onSizeChange`&&(e.told=r),e.options()[n]?.(r))}#S(e,t,n,r){let{least:i}=d(e.wish,r);n===0?((e.held<=i||e.opening)&&(e.held=Math.max(e.held,t,i)),e.opening=!0):(e.opening&&=t<n-.5,e.held=e.opening?n:Math.min(i,n))}#C(e){let t=0,n=0,r=()=>{let t=this.#f(e);if(t===void 0)throw Error(`A handle stands between panels`);return t},a=()=>{let e=r();return n=this.#l(),t=this.#d(e[0])+this.#d(e[1]),e};return{place:()=>this.#b(a()),limits:()=>this.#y(a()),normal:()=>{let e=a(),r=this.#c(),o=r.map(({wish:e,options:t})=>({...e,size:t().defaultSize,weight:1,folded:!1})),s=i(n,o),[c=0,l=0]=e.map(e=>s[r.indexOf(e)]),[u,d]=e.map(e=>e.options().defaultSize);return u===void 0?d===void 0?t*c/(c+l||1):t-l:c},opened:()=>{let[e,n]=a();return e.wish.folded?this.#s(e,e.wish):t-this.#s(n,n.wish)},show:(e,i)=>{let[a,o]=r(),s=Math.min(Math.max(e,0),t);a.box.style.justifyContent=`flex-end`,o.box.style.justifyContent=`flex-start`,this.#S(a,s,i.size,n),this.#S(o,t-s,t-i.size,n),this.#g(a,s),this.#g(o,t-s),this.#x(a,i.size,`onSizeChange`),this.#x(o,t-i.size,`onSizeChange`)},settle:({size:e,folded:i})=>{let a=r(),o=this.#c(),c=new Map([[o.indexOf(a[0]),i===`before`?`folded`:e],[o.indexOf(a[1]),i===`after`?`folded`:t-e]]),l=E(n,o.map(({wish:e})=>e),c);for(let[e,t]of o.entries())t.wish=l[e]??t.wish;for(let e of a)this.#_(e);this.#v(),this.#t!==void 0&&s(this.#t,JSON.stringify(o.map(({wish:{size:e,weight:t,folded:n}})=>({size:e,weight:t,folded:n})))),this.#x(a[0],e,`onSizeCommitted`),this.#x(a[1],t-e,`onSizeCommitted`)}}}},I=c(),L={ja:{horizontal:`幅を変更`,vertical:`高さを変更`},zh:{horizontal:`调整宽度`,vertical:`调整高度`},"zh-Hant":{horizontal:`調整寬度`,vertical:`調整高度`},ko:{horizontal:`너비 조절`,vertical:`높이 조절`},en:{horizontal:`Change the width`,vertical:`Change the height`}},R=(0,k.createContext)(void 0);function z(){let e=(0,k.use)(R);if(e===void 0)throw Error(`A panel and its handle stand in a ResizablePanelGroup`);return e}function B(e,t){if(typeof e==`function`)return e(t);e&&(e.current=t)}function V({orientation:e=`horizontal`,storageKey:t,className:n,ref:r,...i}){let a=(0,k.useRef)(null),o=(0,k.useMemo)(()=>({group:new F(e,t),orientation:e}),[e,t]);return(0,k.useLayoutEffect)(()=>a.current===null?void 0:o.group.watch(a.current),[o]),(0,I.jsx)(R,{value:o,children:(0,I.jsx)(`div`,{ref:e=>(a.current=e,B(r,e)),"data-panels":e,className:b(`ui-resizable`,n),...i})})}function H(e){return e===void 0?{flex:`1 1 0`}:{flex:`0 1 ${typeof e==`number`?`${e}px`:e}`}}function U({defaultSize:e,minSize:t=0,maxSize:n,collapsible:r=!1,size:i,onSizeChange:a,onSizeCommitted:o,className:s,...c}){let{group:l}=z(),u=(0,k.useRef)(null),d=(0,k.useId)(),f={defaultSize:e,minSize:t,maxSize:n,collapsible:r,size:i,onSizeChange:a,onSizeCommitted:o},p=(0,k.useRef)(f);return(0,k.useLayoutEffect)(()=>{p.current=f}),(0,k.useLayoutEffect)(()=>u.current===null?void 0:l.addPanel(u.current,()=>p.current),[l]),(0,k.useLayoutEffect)(()=>{u.current!==null&&l.changePanel(u.current)},[l,i,t,n,r]),(0,I.jsx)(`div`,{ref:u,id:d,className:`ui-resizable__panel`,style:H(i??e),children:(0,I.jsx)(`div`,{className:b(`ui-resizable__content`,s),...c})})}function W({label:e,ref:t,onHeldChange:n,...r}){let{group:i,orientation:a}=z(),o=(0,k.useRef)(null),s=S(L,{[a]:e});return(0,k.useLayoutEffect)(()=>o.current===null?void 0:i.addLine(o.current),[i]),(0,I.jsx)(l,{ref:e=>(o.current=e,B(t,e)),hand:()=>o.current===null?void 0:i.handOf(o.current),onHeldChange:e=>{o.current!==null&&i.setHeld(o.current,e),n?.(e)},orientation:a,"aria-label":s[a],...r})}var G={title:{ja:`リサイズパネル`,zh:`可调面板`,en:`Resizable panels`},group:`layout`,order:17},K=m({ja:{beside:`左右に並べる`,besideNote:`境目をドラッグすると幅が変わります。ダブルクリックで最初の幅に戻ります。`,three:`3つのパネル`,threeNote:`動かした境目の両側だけが変わります。`,above:`上下に並べる`,collapsing:`閉じられるパネル`,collapsingNote:`最小の幅よりずっと狭くすると閉じます。境目を戻すか、ボタンを押すと開きます。`,remembered:`幅を覚える`,rememberedNote:`storageKey を付けると、次に開いたときも同じ幅で表示されます。`,mail:`メールの一覧と本文`,advice:`使い方のヒント`,places:`場所`,details:`詳細`,page:`本文`,drawing:`図面`,log:`記録`,toggle:`一覧`,subject:`見学会の持ち物について`,greeting:`佐藤様`,p1:`いつもお世話になっております。来週の見学会について、当日の流れをお送りします。`,p2:`集合は10時、正面玄関の受付前です。歩きやすい靴でお越しください。雨の場合も予定どおり行います。`,p3:`昼食はこちらで用意します。食べられないものがありましたら、木曜日までにお知らせください。`,closing:`高橋 直人`,from1:`高橋 直人`,from2:`鈴木 彩`,from3:`田中 健`,from4:`伊藤 真理`,subject2:`請求書の宛名の変更`,subject3:`議事録を共有します`,subject4:`来月の勤務表`,doText:`一覧と本文のように、幅の好みが人によって違うところに使います。`,dontText:`最小の幅を決めないと、中の文字が読めなくなるまで狭くできてしまいます。`},zh:{beside:`左右排列`,besideNote:`拖动分界线可以调整宽度，双击恢复最初的宽度。`,three:`三个面板`,threeNote:`只有被拖动的分界线两侧会变化。`,above:`上下排列`,collapsing:`可以收起的面板`,collapsingNote:`拖到远小于最小宽度时会收起。往回拖或点按钮即可展开。`,remembered:`记住宽度`,rememberedNote:`加上 storageKey，下次打开时宽度不变。`,mail:`邮件列表与正文`,advice:`使用建议`,places:`位置`,details:`详情`,page:`正文`,drawing:`图纸`,log:`记录`,toggle:`列表`,subject:`参观当天的注意事项`,greeting:`林女士：`,p1:`您好！下周参观活动的当天安排发给您。`,p2:`上午十点在正门前台集合，请穿方便走路的鞋。如遇下雨，活动照常进行。`,p3:`午餐由我们准备。如有忌口，请在周四之前告诉我们。`,closing:`陈 志远`,from1:`陈 志远`,from2:`王 雨桐`,from3:`李 明`,from4:`赵 佳宁`,subject2:`发票抬头变更`,subject3:`会议纪要已共享`,subject4:`下个月的排班表`,doText:`用在每个人习惯的宽度不同的地方，例如列表与正文。`,dontText:`不设最小宽度，面板就能窄到里面的文字无法阅读。`},en:{beside:`Side by side`,besideNote:`Drag the line to change the width. A double click brings the first width back.`,three:`Three panels`,threeNote:`Only the two panels beside the line change.`,above:`Above each other`,collapsing:`One that collapses`,collapsingNote:`Drawn far below its least width it goes away. Draw the line back or press the button to open it.`,remembered:`Remembering the width`,rememberedNote:`With storageKey the width is the same on the next visit.`,mail:`A list and a letter`,advice:`Good to know`,places:`Places`,details:`Details`,page:`Page`,drawing:`Drawing`,log:`Log`,toggle:`List`,subject:`What to bring on Thursday`,greeting:`Dear Maya,`,p1:`Here is the plan for the site visit next week.`,p2:`We meet at ten at the front desk. Please wear shoes you can walk in. We go ahead in the rain as well.`,p3:`Lunch is on us. Let me know by Tuesday if there is anything you don’t eat.`,closing:`Daniel Reed`,from1:`Daniel Reed`,from2:`Priya Shah`,from3:`Tom Becker`,from4:`Elena Rossi`,subject2:`New address for invoices`,subject3:`Minutes from Monday`,subject4:`Shifts for next month`,doText:`Use it where people like different widths, such as a list and its letter.`,dontText:`Without a least width the panel can be drawn until its words can no longer be read.`}});function q(){let e=D(K);return(0,I.jsxs)(V,{style:{height:240},children:[(0,I.jsx)(U,{defaultSize:240,minSize:160,maxSize:400,style:{padding:`var(--space-8)`},children:e.places}),(0,I.jsx)(W,{}),(0,I.jsx)(U,{minSize:200,style:{padding:`var(--space-8)`},children:e.page})]})}function J(){let e=D(K);return(0,I.jsxs)(V,{style:{height:240},children:[(0,I.jsx)(U,{defaultSize:`25%`,minSize:120,style:{padding:`var(--space-8)`},children:e.places}),(0,I.jsx)(W,{}),(0,I.jsx)(U,{minSize:160,style:{padding:`var(--space-8)`},children:e.page}),(0,I.jsx)(W,{}),(0,I.jsx)(U,{defaultSize:`25%`,minSize:120,style:{padding:`var(--space-8)`},children:e.details})]})}function Y(){let e=D(K);return(0,I.jsxs)(V,{orientation:`vertical`,style:{height:320},children:[(0,I.jsx)(U,{minSize:80,style:{padding:`var(--space-8)`},children:e.drawing}),(0,I.jsx)(W,{}),(0,I.jsx)(U,{defaultSize:`35%`,minSize:64,style:{padding:`var(--space-8)`},children:e.log})]})}function X(){let t=D(K),[n,r]=(0,k.useState)(220);return(0,I.jsxs)(V,{style:{height:260},children:[(0,I.jsx)(U,{collapsible:!0,defaultSize:220,minSize:160,maxSize:360,size:n,onSizeCommitted:r,style:{padding:`var(--space-8)`},children:t.places}),(0,I.jsx)(W,{}),(0,I.jsx)(U,{minSize:200,style:{padding:`var(--space-6)`},children:(0,I.jsx)(p,{label:t.toggle,tone:`plain`,"aria-expanded":n>0,onClick:()=>r(n>0?0:220),children:(0,I.jsx)(a,{icon:e,size:20})})})]})}function Z(){let e=D(K);return(0,I.jsxs)(V,{storageKey:`notes-panels`,style:{height:200},children:[(0,I.jsx)(U,{defaultSize:`50%`,minSize:`25%`,style:{padding:`var(--space-8)`},children:e.page}),(0,I.jsx)(W,{}),(0,I.jsx)(U,{minSize:`25%`,style:{padding:`var(--space-8)`},children:e.details})]})}function Q(){let e=D(K),t=[{from:e.from1,subject:e.subject},{from:e.from2,subject:e.subject2},{from:e.from3,subject:e.subject3},{from:e.from4,subject:e.subject4}],[n,i]=(0,k.useState)(e.subject);return(0,I.jsxs)(V,{style:{height:440},children:[(0,I.jsx)(U,{defaultSize:280,minSize:200,maxSize:420,children:(0,I.jsx)(r,{style:{height:`100%`},children:(0,I.jsx)(w,{style:{padding:`var(--space-6) 0 0 var(--space-6)`},children:t.map(({from:e,subject:t})=>(0,I.jsx)(x,{children:(0,I.jsxs)(g,{selected:t===n,onClick:()=>i(t),children:[(0,I.jsx)(f,{name:e}),(0,I.jsx)(T,{title:e,description:t})]})},t))})})}),(0,I.jsx)(W,{}),(0,I.jsx)(U,{minSize:280,children:(0,I.jsx)(r,{style:{height:`100%`},children:(0,I.jsxs)(`article`,{style:{maxWidth:560,padding:`var(--space-10) var(--space-4) 0 var(--space-12)`},children:[(0,I.jsx)(`h3`,{style:{margin:`0 0 var(--space-8)`},children:n}),(0,I.jsx)(`p`,{children:e.greeting}),(0,I.jsx)(`p`,{children:e.p1}),(0,I.jsx)(`p`,{children:e.p2}),(0,I.jsx)(`p`,{children:e.p3}),(0,I.jsx)(`p`,{children:e.closing})]})})})]})}function $({least:e}){let t=D(K);return(0,I.jsxs)(V,{style:{height:160},children:[(0,I.jsx)(U,{defaultSize:e===0?44:132,minSize:e,style:{padding:`var(--space-6)`},children:(0,I.jsxs)(w,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gap:`var(--space-4)`},children:[(0,I.jsx)(x,{children:(0,I.jsx)(T,{title:t.from1,description:t.subject})}),(0,I.jsx)(x,{children:(0,I.jsx)(T,{title:t.from2,description:t.subject2})})]})}),(0,I.jsx)(W,{}),(0,I.jsx)(U,{minSize:e,style:{padding:`var(--space-6) var(--space-8)`},children:t.p1})]})}function te(){let e=D(K);return(0,I.jsxs)(_,{children:[(0,I.jsx)(y,{id:`side-by-side`,code:{ja:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function SideBySide() {
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize={240}
        minSize={160}
        maxSize={400}
        style={{ padding: "var(--space-8)" }}
      >
        場所
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-8)" }}>
        本文
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,zh:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function SideBySide() {
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize={240}
        minSize={160}
        maxSize={400}
        style={{ padding: "var(--space-8)" }}
      >
        位置
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-8)" }}>
        正文
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,en:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function SideBySide() {
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize={240}
        minSize={160}
        maxSize={400}
        style={{ padding: "var(--space-8)" }}
      >
        Places
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-8)" }}>
        Page
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`},needs:{parts:[],packages:[]},title:e.beside,note:e.besideNote,flush:!0,of:q}),(0,I.jsx)(y,{id:`three-panels`,code:{ja:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function ThreePanels() {
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        場所
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={160} style={{ padding: "var(--space-8)" }}>
        本文
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        詳細
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,zh:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function ThreePanels() {
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        位置
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={160} style={{ padding: "var(--space-8)" }}>
        正文
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        详情
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,en:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function ThreePanels() {
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        Places
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={160} style={{ padding: "var(--space-8)" }}>
        Page
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        Details
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`},needs:{parts:[],packages:[]},title:e.three,note:e.threeNote,flush:!0,of:J}),(0,I.jsx)(y,{id:`one-above-the-other`,code:{ja:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function OneAboveTheOther() {
  return (
    <ResizablePanelGroup orientation="vertical" style={{ height: 320 }}>
      <ResizablePanel minSize={80} style={{ padding: "var(--space-8)" }}>
        図面
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="35%"
        minSize={64}
        style={{ padding: "var(--space-8)" }}
      >
        記録
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,zh:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function OneAboveTheOther() {
  return (
    <ResizablePanelGroup orientation="vertical" style={{ height: 320 }}>
      <ResizablePanel minSize={80} style={{ padding: "var(--space-8)" }}>
        图纸
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="35%"
        minSize={64}
        style={{ padding: "var(--space-8)" }}
      >
        记录
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,en:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function OneAboveTheOther() {
  return (
    <ResizablePanelGroup orientation="vertical" style={{ height: 320 }}>
      <ResizablePanel minSize={80} style={{ padding: "var(--space-8)" }}>
        Drawing
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="35%"
        minSize={64}
        style={{ padding: "var(--space-8)" }}
      >
        Log
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`},needs:{parts:[],packages:[]},title:e.above,flush:!0,of:Y}),(0,I.jsx)(y,{id:`collapsing`,code:{ja:`import { PanelLeft } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Collapsing() {
  const [width, setWidth] = useState(220);
  return (
    <ResizablePanelGroup style={{ height: 260 }}>
      <ResizablePanel
        collapsible
        defaultSize={220}
        minSize={160}
        maxSize={360}
        size={width}
        onSizeCommitted={setWidth}
        style={{ padding: "var(--space-8)" }}
      >
        場所
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-6)" }}>
        <IconButton
          label="一覧"
          tone="plain"
          aria-expanded={width > 0}
          onClick={() => setWidth(width > 0 ? 0 : 220)}
        >
          <Icon icon={PanelLeft} size={20} />
        </IconButton>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,zh:`import { PanelLeft } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Collapsing() {
  const [width, setWidth] = useState(220);
  return (
    <ResizablePanelGroup style={{ height: 260 }}>
      <ResizablePanel
        collapsible
        defaultSize={220}
        minSize={160}
        maxSize={360}
        size={width}
        onSizeCommitted={setWidth}
        style={{ padding: "var(--space-8)" }}
      >
        位置
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-6)" }}>
        <IconButton
          label="列表"
          tone="plain"
          aria-expanded={width > 0}
          onClick={() => setWidth(width > 0 ? 0 : 220)}
        >
          <Icon icon={PanelLeft} size={20} />
        </IconButton>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,en:`import { PanelLeft } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Collapsing() {
  const [width, setWidth] = useState(220);
  return (
    <ResizablePanelGroup style={{ height: 260 }}>
      <ResizablePanel
        collapsible
        defaultSize={220}
        minSize={160}
        maxSize={360}
        size={width}
        onSizeCommitted={setWidth}
        style={{ padding: "var(--space-8)" }}
      >
        Places
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-6)" }}>
        <IconButton
          label="List"
          tone="plain"
          aria-expanded={width > 0}
          onClick={() => setWidth(width > 0 ? 0 : 220)}
        >
          <Icon icon={PanelLeft} size={20} />
        </IconButton>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.collapsing,note:e.collapsingNote,flush:!0,of:X}),(0,I.jsx)(y,{id:`remembered`,code:{ja:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Remembered() {
  return (
    <ResizablePanelGroup storageKey="notes-panels" style={{ height: 200 }}>
      <ResizablePanel
        defaultSize="50%"
        minSize="25%"
        style={{ padding: "var(--space-8)" }}
      >
        本文
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize="25%" style={{ padding: "var(--space-8)" }}>
        詳細
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,zh:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Remembered() {
  return (
    <ResizablePanelGroup storageKey="notes-panels" style={{ height: 200 }}>
      <ResizablePanel
        defaultSize="50%"
        minSize="25%"
        style={{ padding: "var(--space-8)" }}
      >
        正文
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize="25%" style={{ padding: "var(--space-8)" }}>
        详情
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,en:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Remembered() {
  return (
    <ResizablePanelGroup storageKey="notes-panels" style={{ height: 200 }}>
      <ResizablePanel
        defaultSize="50%"
        minSize="25%"
        style={{ padding: "var(--space-8)" }}
      >
        Page
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize="25%" style={{ padding: "var(--space-8)" }}>
        Details
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`},needs:{parts:[],packages:[]},title:e.remembered,note:e.rememberedNote,flush:!0,of:Z}),(0,I.jsx)(y,{id:`list-and-letter`,code:{ja:`import { useState } from "react";
import { Avatar } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";

export function ListAndLetter() {
  const letters = [
    { from: "高橋 直人", subject: "見学会の持ち物について" },
    { from: "鈴木 彩", subject: "請求書の宛名の変更" },
    { from: "田中 健", subject: "議事録を共有します" },
    { from: "伊藤 真理", subject: "来月の勤務表" },
  ];
  const [open, setOpen] = useState("見学会の持ち物について");
  return (
    <ResizablePanelGroup style={{ height: 440 }}>
      <ResizablePanel defaultSize={280} minSize={200} maxSize={420}>
        <ScrollArea style={{ height: "100%" }}>
          <List style={{ padding: "var(--space-6) 0 0 var(--space-6)" }}>
            {letters.map(({ from, subject }) => (
              <ListItem key={subject}>
                <ListRow
                  selected={subject === open}
                  onClick={() => setOpen(subject)}
                >
                  <Avatar name={from} />
                  <ListText title={from} description={subject} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={280}>
        <ScrollArea style={{ height: "100%" }}>
          <article
            style={{
              maxWidth: 560,
              padding: "var(--space-10) var(--space-4) 0 var(--space-12)",
            }}
          >
            <h3 style={{ margin: "0 0 var(--space-8)" }}>{open}</h3>
            <p>佐藤様</p>
            <p>
              いつもお世話になっております。来週の見学会について、当日の流れをお送りします。
            </p>
            <p>
              集合は10時、正面玄関の受付前です。歩きやすい靴でお越しください。雨の場合も予定どおり行います。
            </p>
            <p>
              昼食はこちらで用意します。食べられないものがありましたら、木曜日までにお知らせください。
            </p>
            <p>高橋 直人</p>
          </article>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,zh:`import { useState } from "react";
import { Avatar } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";

export function ListAndLetter() {
  const letters = [
    { from: "陈 志远", subject: "参观当天的注意事项" },
    { from: "王 雨桐", subject: "发票抬头变更" },
    { from: "李 明", subject: "会议纪要已共享" },
    { from: "赵 佳宁", subject: "下个月的排班表" },
  ];
  const [open, setOpen] = useState("参观当天的注意事项");
  return (
    <ResizablePanelGroup style={{ height: 440 }}>
      <ResizablePanel defaultSize={280} minSize={200} maxSize={420}>
        <ScrollArea style={{ height: "100%" }}>
          <List style={{ padding: "var(--space-6) 0 0 var(--space-6)" }}>
            {letters.map(({ from, subject }) => (
              <ListItem key={subject}>
                <ListRow
                  selected={subject === open}
                  onClick={() => setOpen(subject)}
                >
                  <Avatar name={from} />
                  <ListText title={from} description={subject} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={280}>
        <ScrollArea style={{ height: "100%" }}>
          <article
            style={{
              maxWidth: 560,
              padding: "var(--space-10) var(--space-4) 0 var(--space-12)",
            }}
          >
            <h3 style={{ margin: "0 0 var(--space-8)" }}>{open}</h3>
            <p>林女士：</p>
            <p>您好！下周参观活动的当天安排发给您。</p>
            <p>
              上午十点在正门前台集合，请穿方便走路的鞋。如遇下雨，活动照常进行。
            </p>
            <p>午餐由我们准备。如有忌口，请在周四之前告诉我们。</p>
            <p>陈 志远</p>
          </article>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,en:`import { useState } from "react";
import { Avatar } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";

export function ListAndLetter() {
  const letters = [
    { from: "Daniel Reed", subject: "What to bring on Thursday" },
    { from: "Priya Shah", subject: "New address for invoices" },
    { from: "Tom Becker", subject: "Minutes from Monday" },
    { from: "Elena Rossi", subject: "Shifts for next month" },
  ];
  const [open, setOpen] = useState("What to bring on Thursday");
  return (
    <ResizablePanelGroup style={{ height: 440 }}>
      <ResizablePanel defaultSize={280} minSize={200} maxSize={420}>
        <ScrollArea style={{ height: "100%" }}>
          <List style={{ padding: "var(--space-6) 0 0 var(--space-6)" }}>
            {letters.map(({ from, subject }) => (
              <ListItem key={subject}>
                <ListRow
                  selected={subject === open}
                  onClick={() => setOpen(subject)}
                >
                  <Avatar name={from} />
                  <ListText title={from} description={subject} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={280}>
        <ScrollArea style={{ height: "100%" }}>
          <article
            style={{
              maxWidth: 560,
              padding: "var(--space-10) var(--space-4) 0 var(--space-12)",
            }}
          >
            <h3 style={{ margin: "0 0 var(--space-8)" }}>{open}</h3>
            <p>Dear Maya,</p>
            <p>Here is the plan for the site visit next week.</p>
            <p>
              We meet at ten at the front desk. Please wear shoes you can walk
              in. We go ahead in the rain as well.
            </p>
            <p>
              Lunch is on us. Let me know by Tuesday if there is anything you
              don’t eat.
            </p>
            <p>Daniel Reed</p>
          </article>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`},needs:{parts:[`avatar`,`list`,`scroll-area`],packages:[]},title:e.mail,flush:!0,of:Q}),(0,I.jsxs)(C,{title:e.advice,children:[(0,I.jsx)(h,{note:e.doText,children:(0,I.jsx)($,{least:120})}),(0,I.jsx)(O,{note:e.dontText,children:(0,I.jsx)($,{least:0})})]})]})}export{te as default,G as meta};