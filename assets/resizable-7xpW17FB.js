import{Bs as e,Ea as t,Fi as n,Gi as r,Ii as i,Ji as a,Ki as o,Mc as s,Ni as c,Pi as l,Ta as u,Ui as d,Wi as f,Y as p,ai as m,b as h,d as g,ec as _,g as v,h as y,jc as b,l as x,m as S,nl as C,o as w,p as T,qi as E,si as D,ua as ee,vl as O,x as k,yl as A}from"./index-Cam3-4Um.js";/* empty css                  */var j=A(O(),1),M=(e,t)=>e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1,N=e=>e!==void 0&&Number.parseFloat(String(e))===0;function P(e,t){let{defaultSize:n,minSize:r=0,maxSize:i,collapsible:a,size:o}=e,s=o===void 0?t?.folded??!1:N(o),c=o===void 0||s?t?.size:o;return{size:t===void 0&&c===void 0?n:c,weight:t?.weight??1,min:r,max:i,folded:s&&(a===!0||o!==void 0)}}var F=e=>e===void 0||typeof e==`number`&&Number.isFinite(e)||typeof e==`string`&&/^[\d.]+%$/.test(e);function I(e,t){try{let n=JSON.parse(c(e)??`[]`);return Array.isArray(n)&&n.length===t&&n.every(e=>typeof e?.weight==`number`&&typeof e.folded==`boolean`&&F(e.size))?n:[]}catch{return[]}}var L=class{#e;#t;#n=new Map;#r=new Map;#i;#a=!1;#o=!1;constructor(e,t){this.#e=e===`horizontal`,this.#t=t}setHeld(e,t){this.#o=t,t||window.setTimeout(()=>{for(let{box:t,options:n}of this.#f(e)??[])n().size!==void 0&&this.changePanel(t)})}watch(e){this.#i=e;let n=this.#c(),r=this.#t===void 0?[]:I(this.#t,n.length);for(let[e,t]of n.entries()){let n=r[e];n!==void 0&&t.options().size===void 0&&(t.wish={...t.wish,...n,size:n.size})}let i=t(this.#h);return i.observe(e),u([this.#h]),()=>{i.disconnect();for(let{hand:e}of this.#r.values())e.stop();this.#i=void 0}}addPanel(e,t){let n=P(t());return this.#n.set(e,{box:e,options:t,wish:n,told:NaN,held:0,opening:!1}),this.#m(),()=>{this.#n.delete(e),this.#m()}}addLine(e){let t=f(this.#C(e));return this.#r.set(e,{element:e,hand:t}),this.#m(),()=>{t.stop(),this.#r.delete(e),this.#m()}}handOf(e){return this.#f(e)===void 0?void 0:this.#r.get(e)?.hand}changePanel(e){let t=this.#n.get(e);if(t===void 0||this.#o)return;let n=t.options(),r=P(n,t.wish),{size:i}=n,a=i!==void 0&&!(typeof i==`number`&&Math.abs(i-t.told)<1),o=a?this.#p(t):void 0;if(this.#i===void 0||o===void 0){let{wish:e}=t;if(e.min===r.min&&e.max===r.max&&e.folded===r.folded&&!a)return;t.wish=a?r:{...r,size:e.size},this.#m();return}let s=this.#f(o.element);if(s===void 0)return;let c=s[0]===t,l=this.#d(s[0])+this.#d(s[1]);if(t.wish={...r,folded:t.wish.folded},r.folded){o.hand.go({size:c?0:l,folded:c?`before`:`after`});return}let u=this.#s(t,r);o.hand.go({size:c?u:l-u,folded:void 0})}#s(e,t){let n=this.#c(),r=n.map(n=>n===e?{...t,folded:!1}:n.wish);return E(this.#l(),r)[n.indexOf(e)]??0}#c(){return[...this.#n.values()].sort((e,t)=>M(e.box,t.box))}#l(){let e=e=>this.#e?e.offsetWidth:e.offsetHeight,t=this.#i;return t===void 0?0:[...this.#r.keys()].reduce((t,n)=>t-e(n),this.#e?t.clientWidth:t.clientHeight)}#u(e=this.#l()){let t=this.#c(),n=E(e,t.map(({wish:e})=>e));return new Map(t.map((e,t)=>[e,n[t]??0]))}#d(e){return this.#u().get(e)??0}#f(e){let t=this.#c(),n=t.findIndex(({box:t})=>M(e,t)<0),r=[t[n-1],t[n]];return r[0]&&r[1]?[r[0],r[1]]:void 0}#p(e){let t=[...this.#r.values()].filter(({element:t})=>this.#f(t)?.includes(e));return t.find(({element:t})=>this.#f(t)?.[0]===e)??t[0]}#m(){this.#a||this.#i===void 0||(this.#a=!0,queueMicrotask(()=>{this.#a=!1,u([this.#h])}))}#h=()=>{let e=this.#l();if(!(this.#i===void 0||e<=0))return()=>{for(let{hand:e}of this.#r.values())e.stop();let t=this.#u(e);for(let[n,i]of t){let{least:t}=r(n.wish,e);n.opening=n.wish.folded,n.held=n.wish.folded?Math.max(n.held,t):Math.min(t,i),this.#g(n,i),this.#_(n),n.told=Math.round(i)}this.#v(e,t)}};#g({box:e,held:t},n){e.style.flex=`0 0 ${n}px`;let{firstElementChild:r}=e;r instanceof HTMLElement&&(r.style[this.#e?`minWidth`:`minHeight`]=`${t}px`)}#_({box:e,wish:t}){e.inert=t.folded,e.toggleAttribute(`data-collapsed`,t.folded)}#v(e=this.#l(),t=this.#u(e)){for(let n of this.#r.keys()){let r=this.#f(n);r!==void 0&&(n.setAttribute(`aria-controls`,r[0].box.id),i(n,this.#y(r,e,t),this.#b(r,t)))}}#y(e,t=this.#l(),n=this.#u(t)){let[i,a]=e.map(e=>({...r(e.wish,t),folds:e.options().collapsible===!0})),s=(n.get(e[0])??0)+(n.get(e[1])??0);return i&&a?o(s,i,a):{least:0,most:s}}#b([e,t],n=this.#u()){let r=e.wish.folded?`before`:t.wish.folded?`after`:void 0;return{size:n.get(e)??0,folded:r}}#x(e,t,n){let r=Math.round(t);(n!==`onSizeChange`||r!==e.told)&&(n===`onSizeChange`&&(e.told=r),e.options()[n]?.(r))}#S(e,t,n,i){let{least:a}=r(e.wish,i);n===0?((e.held<=a||e.opening)&&(e.held=Math.max(e.held,t,a)),e.opening=!0):(e.opening&&=t<n-.5,e.held=e.opening?n:Math.min(a,n))}#C(e){let t=0,n=0,r=()=>{let t=this.#f(e);if(t===void 0)throw Error(`A handle stands between panels`);return t},i=()=>{let e=r();return n=this.#l(),t=this.#d(e[0])+this.#d(e[1]),e};return{place:()=>this.#b(i()),limits:()=>this.#y(i()),normal:()=>{let e=i(),r=this.#c(),a=r.map(({wish:e,options:t})=>({...e,size:t().defaultSize,weight:1,folded:!1})),o=E(n,a),[s=0,c=0]=e.map(e=>o[r.indexOf(e)]),[l,u]=e.map(e=>e.options().defaultSize);return l===void 0?u===void 0?t*s/(s+c||1):t-c:s},opened:()=>{let[e,n]=i();return e.wish.folded?this.#s(e,e.wish):t-this.#s(n,n.wish)},show:(e,i)=>{let[a,o]=r(),s=Math.min(Math.max(e,0),t);a.box.style.justifyContent=`flex-end`,o.box.style.justifyContent=`flex-start`,this.#S(a,s,i.size,n),this.#S(o,t-s,t-i.size,n),this.#g(a,s),this.#g(o,t-s),this.#x(a,i.size,`onSizeChange`),this.#x(o,t-i.size,`onSizeChange`)},settle:({size:e,folded:i})=>{let o=r(),s=this.#c(),c=new Map([[s.indexOf(o[0]),i===`before`?`folded`:e],[s.indexOf(o[1]),i===`after`?`folded`:t-e]]),u=a(n,s.map(({wish:e})=>e),c);for(let[e,t]of s.entries())t.wish=u[e]??t.wish;for(let e of o)this.#_(e);this.#v(),this.#t!==void 0&&l(this.#t,JSON.stringify(s.map(({wish:{size:e,weight:t,folded:n}})=>({size:e,weight:t,folded:n})))),this.#x(o[0],e,`onSizeCommitted`),this.#x(o[1],t-e,`onSizeCommitted`)}}}},R=b(),z={ja:{horizontal:`幅を変更`,vertical:`高さを変更`},zh:{horizontal:`调整宽度`,vertical:`调整高度`},"zh-Hant":{horizontal:`調整寬度`,vertical:`調整高度`},ko:{horizontal:`너비 조절`,vertical:`높이 조절`},en:{horizontal:`Change the width`,vertical:`Change the height`}},B=(0,j.createContext)(void 0);function V(){let e=(0,j.use)(B);if(e===void 0)throw Error(`A panel and its handle stand in a ResizablePanelGroup`);return e}function H(e,t){if(typeof e==`function`)return e(t);e&&(e.current=t)}function U({orientation:e=`horizontal`,storageKey:t,className:n,ref:r,...i}){let a=(0,j.useRef)(null),o=(0,j.useMemo)(()=>({group:new L(e,t),orientation:e}),[e,t]);return(0,j.useLayoutEffect)(()=>a.current===null?void 0:o.group.watch(a.current),[o]),(0,R.jsx)(B,{value:o,children:(0,R.jsx)(`div`,{ref:e=>(a.current=e,H(r,e)),"data-panels":e,className:s(`ui-resizable`,n),...i})})}function W(e){return e===void 0?{flex:`1 1 0`}:{flex:`0 1 ${typeof e==`number`?`${e}px`:e}`}}function G({defaultSize:e,minSize:t=0,maxSize:n,collapsible:r=!1,size:i,onSizeChange:a,onSizeCommitted:o,className:c,...l}){let{group:u}=V(),d=(0,j.useRef)(null),f=(0,j.useId)(),p={defaultSize:e,minSize:t,maxSize:n,collapsible:r,size:i,onSizeChange:a,onSizeCommitted:o},m=(0,j.useRef)(p);return(0,j.useLayoutEffect)(()=>{m.current=p}),(0,j.useLayoutEffect)(()=>d.current===null?void 0:u.addPanel(d.current,()=>m.current),[u]),(0,j.useLayoutEffect)(()=>{d.current!==null&&u.changePanel(d.current)},[u,i,t,n,r]),(0,R.jsx)(`div`,{ref:d,id:f,className:`ui-resizable__panel`,style:W(i??e),children:(0,R.jsx)(`div`,{className:s(`ui-resizable__content`,c),...l})})}function K({label:e,ref:t,onHeldChange:r,...i}){let{group:a,orientation:o}=V(),s=(0,j.useRef)(null),c=ee(z,{[o]:e});return(0,j.useLayoutEffect)(()=>s.current===null?void 0:a.addLine(s.current),[a]),(0,R.jsx)(n,{ref:e=>(s.current=e,H(t,e)),hand:()=>s.current===null?void 0:a.handOf(s.current),onHeldChange:e=>{s.current!==null&&a.setHeld(s.current,e),r?.(e)},orientation:o,"aria-label":c[o],...i})}var q={title:{ja:`リサイズパネル`,zh:`可调面板`,en:`Resizable panels`},group:`layout`,order:17},J=m({ja:{beside:`左右に並べる`,besideNote:`境目をドラッグすると幅が変わります。ダブルクリックで最初の幅に戻ります。`,trip:`週末の箱根旅行`,tripNote:`10時の特急、宿は駅から歩いて5分`,tripText:`土曜は10時の特急で出発。お昼は湯本でそばを食べて、午後は美術館へ。宿の夕食は6時半から。日曜は晴れたら芦ノ湖まで足をのばし、雨なら温泉でのんびり。`,gift:`母の誕生日プレゼント`,giftNote:`軽い日傘か、前にほしがっていた急須`,books:`図書館に返す本`,booksNote:`3冊とも金曜まで`,three:`3つのパネル`,threeNote:`動かした境目の両側だけが変わります。`,above:`上下に並べる`,collapsing:`閉じられるパネル`,collapsingNote:`最小の幅よりずっと狭くすると閉じます。境目を戻すか、ボタンを押すと開きます。`,remembered:`幅を覚える`,rememberedNote:`storageKey を付けると、次に開いたときも同じ幅で表示されます。`,mail:`メールの一覧と本文`,advice:`使い方のヒント`,places:`場所`,details:`詳細`,page:`本文`,drawing:`図面`,log:`記録`,toggle:`一覧`,subject:`見学会の持ち物について`,greeting:`佐藤様`,p1:`いつもお世話になっております。来週の見学会について、当日の流れをお送りします。`,p2:`集合は10時、正面玄関の受付前です。歩きやすい靴でお越しください。雨の場合も予定どおり行います。`,p3:`昼食はこちらで用意します。食べられないものがありましたら、木曜日までにお知らせください。`,closing:`高橋 直人`,from1:`高橋 直人`,from2:`鈴木 彩`,from3:`田中 健`,from4:`伊藤 真理`,subject2:`請求書の宛名の変更`,subject3:`議事録を共有します`,subject4:`来月の勤務表`,doText:`一覧と本文のように、幅の好みが人によって違うところに使います。`,dontText:`最小の幅を決めないと、中の文字が読めなくなるまで狭くできてしまいます。`},zh:{beside:`左右排列`,besideNote:`拖动分界线可以调整宽度，双击恢复最初的宽度。`,trip:`周末去杭州`,tripNote:`周六九点的高铁，酒店就在西湖边`,tripText:`周六九点的高铁，到了先把行李放酒店。中午吃片儿川，下午沿着西湖慢慢走，傍晚去断桥看日落。周日去龙井村喝茶，四点前到车站就行。要是下雨，就改去博物馆。`,gift:`给妈妈挑生日礼物`,giftNote:`轻一点的遮阳伞，或者她念叨过的那把茶壶`,books:`该还图书馆的书`,booksNote:`三本，周五到期`,three:`三个面板`,threeNote:`只有被拖动的分界线两侧会变化。`,above:`上下排列`,collapsing:`可以收起的面板`,collapsingNote:`拖到远小于最小宽度时会收起。往回拖或点按钮即可展开。`,remembered:`记住宽度`,rememberedNote:`加上 storageKey，下次打开时宽度不变。`,mail:`邮件列表与正文`,advice:`使用建议`,places:`位置`,details:`详情`,page:`正文`,drawing:`图纸`,log:`记录`,toggle:`列表`,subject:`参观当天的注意事项`,greeting:`林女士：`,p1:`您好！下周参观活动的当天安排发给您。`,p2:`上午十点在正门前台集合，请穿方便走路的鞋。如遇下雨，活动照常进行。`,p3:`午餐由我们准备。如有忌口，请在周四之前告诉我们。`,closing:`陈 志远`,from1:`陈 志远`,from2:`王 雨桐`,from3:`李 明`,from4:`赵 佳宁`,subject2:`发票抬头变更`,subject3:`会议纪要已共享`,subject4:`下个月的排班表`,doText:`用在每个人习惯的宽度不同的地方，例如列表与正文。`,dontText:`不设最小宽度，面板就能窄到里面的文字无法阅读。`},en:{beside:`Side by side`,besideNote:`Drag the line to change the width. A double click brings the first width back.`,trip:`Weekend by the sea`,tripNote:`Train at nine, the inn is by the harbour`,tripText:`We take the nine o’clock train on Saturday and leave our bags at the inn. Fish and chips on the pier, then the long walk along the cliffs. On Sunday we sleep in and look for shells. If it rains, there is the little museum.`,gift:`A present for Mum`,giftNote:`A light umbrella, or the teapot she keeps talking about`,books:`Library books to return`,booksNote:`All three by Friday`,three:`Three panels`,threeNote:`Only the two panels beside the line change.`,above:`Above each other`,collapsing:`One that collapses`,collapsingNote:`Drawn far below its least width it goes away. Draw the line back or press the button to open it.`,remembered:`Remembering the width`,rememberedNote:`With storageKey the width is the same on the next visit.`,mail:`A list and a letter`,advice:`Good to know`,places:`Places`,details:`Details`,page:`Page`,drawing:`Drawing`,log:`Log`,toggle:`List`,subject:`What to bring on Thursday`,greeting:`Dear Maya,`,p1:`Here is the plan for the site visit next week.`,p2:`We meet at ten at the front desk. Please wear shoes you can walk in. We go ahead in the rain as well.`,p3:`Lunch is on us. Let me know by Tuesday if there is anything you don’t eat.`,closing:`Daniel Reed`,from1:`Daniel Reed`,from2:`Priya Shah`,from3:`Tom Becker`,from4:`Elena Rossi`,subject2:`New address for invoices`,subject3:`Minutes from Monday`,subject4:`Shifts for next month`,doText:`Use it where people like different widths, such as a list and its letter.`,dontText:`Without a least width the panel can be drawn until its words can no longer be read.`}});function Y(){let e=D(J);return(0,R.jsxs)(U,{style:{height:280},children:[(0,R.jsx)(G,{defaultSize:`28%`,minSize:128,maxSize:360,style:{padding:`var(--space-6)`},children:(0,R.jsxs)(w,{children:[(0,R.jsx)(x,{children:(0,R.jsx)(g,{selected:!0,children:(0,R.jsx)(T,{title:e.trip,description:e.tripNote})})}),(0,R.jsx)(x,{children:(0,R.jsx)(g,{children:(0,R.jsx)(T,{title:e.gift,description:e.giftNote})})}),(0,R.jsx)(x,{children:(0,R.jsx)(g,{children:(0,R.jsx)(T,{title:e.books,description:e.booksNote})})})]})}),(0,R.jsx)(K,{}),(0,R.jsxs)(G,{minSize:160,style:{padding:`var(--space-8) var(--space-10)`},children:[(0,R.jsx)(`h3`,{style:{margin:`0 0 var(--space-4)`},children:e.trip}),(0,R.jsx)(`p`,{style:{margin:0},children:e.tripText})]})]})}function X(){let e=D(J);return(0,R.jsxs)(U,{style:{height:240},children:[(0,R.jsx)(G,{defaultSize:`25%`,minSize:120,style:{padding:`var(--space-8)`},children:e.places}),(0,R.jsx)(K,{}),(0,R.jsx)(G,{minSize:160,style:{padding:`var(--space-8)`},children:e.page}),(0,R.jsx)(K,{}),(0,R.jsx)(G,{defaultSize:`25%`,minSize:120,style:{padding:`var(--space-8)`},children:e.details})]})}function Z(){let e=D(J);return(0,R.jsxs)(U,{orientation:`vertical`,style:{height:320},children:[(0,R.jsx)(G,{minSize:80,style:{padding:`var(--space-8)`},children:e.drawing}),(0,R.jsx)(K,{}),(0,R.jsx)(G,{defaultSize:`35%`,minSize:64,style:{padding:`var(--space-8)`},children:e.log})]})}function Q(){let t=D(J),[n,r]=(0,j.useState)(220);return(0,R.jsxs)(U,{style:{height:260},children:[(0,R.jsx)(G,{collapsible:!0,defaultSize:220,minSize:160,maxSize:360,size:n,onSizeCommitted:r,style:{padding:`var(--space-8)`},children:t.places}),(0,R.jsx)(K,{}),(0,R.jsx)(G,{minSize:200,style:{padding:`var(--space-6)`},children:(0,R.jsx)(_,{label:t.toggle,tone:`plain`,"aria-expanded":n>0,onClick:()=>r(n>0?0:220),children:(0,R.jsx)(e,{icon:C,size:20})})})]})}function te(){let e=D(J);return(0,R.jsxs)(U,{storageKey:`notes-panels`,style:{height:200},children:[(0,R.jsx)(G,{defaultSize:`50%`,minSize:`25%`,style:{padding:`var(--space-8)`},children:e.page}),(0,R.jsx)(K,{}),(0,R.jsx)(G,{minSize:`25%`,style:{padding:`var(--space-8)`},children:e.details})]})}function ne(){let e=D(J),t=[{from:e.from1,subject:e.subject},{from:e.from2,subject:e.subject2},{from:e.from3,subject:e.subject3},{from:e.from4,subject:e.subject4}],[n,r]=(0,j.useState)(e.subject);return(0,R.jsxs)(U,{style:{height:440},children:[(0,R.jsx)(G,{defaultSize:280,minSize:200,maxSize:420,children:(0,R.jsx)(d,{style:{height:`100%`},children:(0,R.jsx)(w,{style:{padding:`var(--space-6) 0 0 var(--space-6)`},children:t.map(({from:e,subject:t})=>(0,R.jsx)(x,{children:(0,R.jsxs)(g,{selected:t===n,onClick:()=>r(t),children:[(0,R.jsx)(p,{name:e}),(0,R.jsx)(T,{title:e,description:t})]})},t))})})}),(0,R.jsx)(K,{}),(0,R.jsx)(G,{minSize:280,children:(0,R.jsx)(d,{style:{height:`100%`},children:(0,R.jsxs)(`article`,{style:{maxWidth:560,padding:`var(--space-10) var(--space-4) 0 var(--space-12)`},children:[(0,R.jsx)(`h3`,{style:{margin:`0 0 var(--space-8)`},children:n}),(0,R.jsx)(`p`,{children:e.greeting}),(0,R.jsx)(`p`,{children:e.p1}),(0,R.jsx)(`p`,{children:e.p2}),(0,R.jsx)(`p`,{children:e.p3}),(0,R.jsx)(`p`,{children:e.closing})]})})})]})}function $({least:e}){let t=D(J);return(0,R.jsxs)(U,{style:{height:160},children:[(0,R.jsx)(G,{defaultSize:e===0?44:132,minSize:e,style:{padding:`var(--space-6)`},children:(0,R.jsxs)(w,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gap:`var(--space-4)`},children:[(0,R.jsx)(x,{children:(0,R.jsx)(T,{title:t.from1,description:t.subject})}),(0,R.jsx)(x,{children:(0,R.jsx)(T,{title:t.from2,description:t.subject2})})]})}),(0,R.jsx)(K,{}),(0,R.jsx)(G,{minSize:e,style:{padding:`var(--space-6) var(--space-8)`},children:t.p1})]})}function re(){let e=D(J);return(0,R.jsxs)(v,{children:[(0,R.jsx)(y,{id:`side-by-side`,code:{ja:`import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function SideBySide() {
  return (
    <ResizablePanelGroup style={{ height: 280 }}>
      <ResizablePanel
        defaultSize="28%"
        minSize={128}
        maxSize={360}
        style={{ padding: "var(--space-6)" }}
      >
        <List>
          <ListItem>
            <ListRow selected>
              <ListText
                title="週末の箱根旅行"
                description="10時の特急、宿は駅から歩いて5分"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                title="母の誕生日プレゼント"
                description="軽い日傘か、前にほしがっていた急須"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="図書館に返す本" description="3冊とも金曜まで" />
            </ListRow>
          </ListItem>
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={160}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>週末の箱根旅行</h3>
        <p style={{ margin: 0 }}>
          土曜は10時の特急で出発。お昼は湯本でそばを食べて、午後は美術館へ。宿の夕食は6時半から。日曜は晴れたら芦ノ湖まで足をのばし、雨なら温泉でのんびり。
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,zh:`import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function SideBySide() {
  return (
    <ResizablePanelGroup style={{ height: 280 }}>
      <ResizablePanel
        defaultSize="28%"
        minSize={128}
        maxSize={360}
        style={{ padding: "var(--space-6)" }}
      >
        <List>
          <ListItem>
            <ListRow selected>
              <ListText
                title="周末去杭州"
                description="周六九点的高铁，酒店就在西湖边"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                title="给妈妈挑生日礼物"
                description="轻一点的遮阳伞，或者她念叨过的那把茶壶"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="该还图书馆的书" description="三本，周五到期" />
            </ListRow>
          </ListItem>
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={160}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>周末去杭州</h3>
        <p style={{ margin: 0 }}>
          周六九点的高铁，到了先把行李放酒店。中午吃片儿川，下午沿着西湖慢慢走，傍晚去断桥看日落。周日去龙井村喝茶，四点前到车站就行。要是下雨，就改去博物馆。
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,en:`import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function SideBySide() {
  return (
    <ResizablePanelGroup style={{ height: 280 }}>
      <ResizablePanel
        defaultSize="28%"
        minSize={128}
        maxSize={360}
        style={{ padding: "var(--space-6)" }}
      >
        <List>
          <ListItem>
            <ListRow selected>
              <ListText
                title="Weekend by the sea"
                description="Train at nine, the inn is by the harbour"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                title="A present for Mum"
                description="A light umbrella, or the teapot she keeps talking about"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                title="Library books to return"
                description="All three by Friday"
              />
            </ListRow>
          </ListItem>
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={160}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>Weekend by the sea</h3>
        <p style={{ margin: 0 }}>
          We take the nine o’clock train on Saturday and leave our bags at the
          inn. Fish and chips on the pier, then the long walk along the cliffs.
          On Sunday we sleep in and look for shells. If it rains, there is the
          little museum.
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`},needs:{parts:[`list`],packages:[]},title:e.beside,note:e.besideNote,flush:!0,of:Y}),(0,R.jsx)(y,{id:`three-panels`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.three,note:e.threeNote,flush:!0,of:X}),(0,R.jsx)(y,{id:`one-above-the-other`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.above,flush:!0,of:Z}),(0,R.jsx)(y,{id:`collapsing`,code:{ja:`import { PanelLeft } from "lucide-react";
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
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.collapsing,note:e.collapsingNote,flush:!0,of:Q}),(0,R.jsx)(y,{id:`remembered`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.remembered,note:e.rememberedNote,flush:!0,of:te}),(0,R.jsx)(y,{id:`list-and-letter`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[`avatar`,`list`,`scroll-area`],packages:[]},title:e.mail,flush:!0,of:ne}),(0,R.jsxs)(S,{title:e.advice,children:[(0,R.jsx)(h,{note:e.doText,children:(0,R.jsx)($,{least:120})}),(0,R.jsx)(k,{note:e.dontText,children:(0,R.jsx)($,{least:0})})]})]})}export{re as default,q as meta};