import{t as e}from"./calendar-days-Bh0QSJhQ.js";import{Da as t,Ea as n,Fi as r,Gi as i,Ii as a,Ji as o,Ki as s,Mc as c,Nc as l,Ni as u,Pi as d,Sl as f,Ui as p,Vs as m,Wi as h,Y as g,Yi as _,ai as v,b as y,cl as b,d as x,da as ee,g as te,h as S,il as C,l as w,m as ne,o as T,p as E,qi as re,si as D,tc as O,u as ie,x as k,xi as A,xl as ae,yl as j}from"./index-Bgmy5PBs.js";import{t as M}from"./inbox-C5r9QZEJ.js";import{t as N}from"./settings-BrU8cOb9.js";import{t as oe}from"./users-round-BocqQtUQ.js";/* empty css                  */var P={name:`chart-no-axes-column`,size:24,node:[[`path`,{d:`M5 21v-6`,key:`1hz6c0`}],[`path`,{d:`M12 21V3`,key:`1lcnhd`}],[`path`,{d:`M19 21V9`,key:`unv183`}]],aliases:[`bar-chart-2`]};P.node;var se=j(P),F={name:`folder-closed`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}],[`path`,{d:`M2 10h20`,key:`1ir3d8`}]]};F.node;var I=j(F),L={name:`message-square-text`,size:24,node:[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}],[`path`,{d:`M7 11h10`,key:`1twpyw`}],[`path`,{d:`M7 15h6`,key:`d9of3u`}],[`path`,{d:`M7 7h8`,key:`af5zfr`}]]};L.node;var ce=j(L),R=f(ae(),1),z=(e,t)=>e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1,le=({collapsible:e,collapsedSize:t=0})=>e===!0?t:0,ue=(e,t)=>e!==void 0&&(typeof e==`number`?e<=t:Number.parseFloat(e)===0);function B(e){let{defaultSize:t,minSize:n=0,maxSize:r,collapsible:i=!1,collapsed:a,size:o}=e,s=le(e),c=a??ue(o??(s>0?t:void 0),s);return{size:o===void 0||c?t:o,weight:1,min:n,max:r,folded:c&&(i||o!==void 0),foldsTo:s}}var V=e=>e===void 0||typeof e==`number`&&Number.isFinite(e)||typeof e==`string`&&/^[\d.]+%$/.test(e);function H(e,t){try{let n=JSON.parse(u(e)??`[]`);return Array.isArray(n)&&n.length===t&&n.every(e=>typeof e?.weight==`number`&&typeof e.folded==`boolean`&&V(e.size))?n:[]}catch{return[]}}var de=class{#e;#t;#n=new Map;#r=new Map;#i;#a=!1;#o=!1;constructor(e,t){this.#e=e===`horizontal`,this.#t=t}setHeld(e,t){this.#o=t,t||window.setTimeout(()=>{for(let{box:t,options:n}of this.#p(e)??[])(n().size??n().collapsed)!==void 0&&this.changePanel(t)})}watch(e){this.#i=e;let r=this.#c(),i=this.#t===void 0?[]:H(this.#t,r.length);for(let[e,t]of r.entries()){let n=i[e];n!==void 0&&t.options().size===void 0&&(t.wish={...t.wish,...n,size:n.size})}let a=t(this.#g);return a.observe(e),n([this.#g]),()=>{a.disconnect();for(let{hand:e}of this.#r.values())e.stop();this.#i=void 0}}addPanel(e,t){return this.#n.set(e,{box:e,options:t,wish:B(t()),told:NaN,toldFolded:t().collapsed??!1,held:0,opening:!1}),this.#h(),()=>{this.#n.delete(e),this.#h()}}addLine(e){let t=h(this.#T(e));return this.#r.set(e,{element:e,hand:t}),this.#h(),()=>{t.stop(),this.#r.delete(e),this.#h()}}handOf(e){return this.#p(e)===void 0?void 0:this.#r.get(e)?.hand}changePanel(e){let t=this.#n.get(e);if(t===void 0||this.#o)return;let{wish:n}=t,{size:r,collapsed:i,collapsible:a=!1}=t.options(),o=B(t.options()),s=r!==void 0&&!(typeof r==`number`&&Math.abs(r-t.told)<1),c=i!==void 0&&i!==t.toldFolded,l=i===void 0?s?o.folded:n.folded&&(a||r!==void 0):c?o.folded:n.folded&&a,u={...o,weight:n.weight,size:s&&!o.folded?r:n.size,folded:l},d=s||c?this.#m(t):void 0,f=d&&this.#p(d.element);if(this.#i===void 0||d===void 0||f===void 0){if(!s&&n.min===u.min&&n.max===u.max&&n.foldsTo===u.foldsTo&&n.folded===u.folded)return;t.wish=u,this.#h();return}let p=f[0]===t,m=p?`before`:`after`,h=this.#f(f[0])+this.#f(f[1]);if(t.wish={...u,folded:n.folded},!l&&this.#x(f).stays===m){t.wish=u,t.toldFolded=!1,this.#h();return}let g=l?u.foldsTo:this.#s(t,u);d.hand.go({size:p?g:h-g,folded:l?m:void 0})}#s(e,t){let n=this.#c(),r=n.map(n=>n===e?{...t,folded:!1}:n.wish);return o(this.#l(),r)[n.indexOf(e)]??0}#c(){return[...this.#n.values()].sort((e,t)=>z(e.box,t.box))}#l(){let e=e=>this.#e?e.offsetWidth:e.offsetHeight,t=this.#i;return t===void 0?0:[...this.#r.keys()].reduce((t,n)=>t-e(n),this.#e?t.clientWidth:t.clientHeight)}#u(e=this.#l()){let t=this.#c(),n=o(e,t.map(({wish:e})=>e));return new Map(t.map((e,t)=>[e,n[t]??0]))}#d(e,t=this.#l()){let n=this.#c();return s(t,n.map(({wish:e})=>e))[n.indexOf(e)]?.folded??!1}#f(e){return this.#u().get(e)??0}#p(e){let t=this.#c(),n=t.findIndex(({box:t})=>z(e,t)<0),r=[t[n-1],t[n]];return r[0]&&r[1]?[r[0],r[1]]:void 0}#m(e){let t=[...this.#r.values()].filter(({element:t})=>this.#p(t)?.includes(e));return t.find(({element:t})=>this.#p(t)?.[0]===e)??t[0]}#h(){this.#a||this.#i===void 0||(this.#a=!0,queueMicrotask(()=>{this.#a=!1,n([this.#g])}))}#g=()=>{let e=this.#l();if(!(this.#i===void 0||e<=0))return()=>{for(let{hand:e}of this.#r.values())e.stop();let t=this.#u(e);for(let[n,r]of t){let{least:t}=i(n.wish,e),a=this.#d(n,e);n.opening=a,n.held=a?Math.max(n.held,t):Math.min(t,r),this.#_(n,r),this.#y(n,a),this.#v(n,a),n.told=Math.round(r)}this.#b(e,t)}};#_({box:e,held:t,wish:n},r){e.style.flex=`0 0 ${r}px`,n.foldsTo>0&&e.style.setProperty(`--panel-short`,`${Math.max(t-r,0)}px`);let{firstElementChild:i}=e;i instanceof HTMLElement&&(i.style[this.#e?`minWidth`:`minHeight`]=`${t}px`)}#v({box:e,wish:t},n){e.inert=n&&t.foldsTo===0}#y(e,t){if(e.box.toggleAttribute(`data-collapsed`,t),e.toldFolded===t)return;e.toldFolded=t;let{collapsed:n,onCollapsedChange:r}=e.options();n!==t&&r?.(t)}#b(e=this.#l(),t=this.#u(e)){for(let n of this.#r.keys()){let r=this.#p(n);r!==void 0&&(n.setAttribute(`aria-controls`,r[0].box.id),a(n,this.#x(r,e,t),this.#S(r,t)))}}#x(e,t=this.#l(),n=this.#u(t)){let[r,a]=e.map(e=>({...i(e.wish,t),foldsTo:e.options().collapsible===!0?e.wish.foldsTo:void 0})),o=(n.get(e[0])??0)+(n.get(e[1])??0);return r&&a?re(o,r,a):{least:0,most:o}}#S([e,t],n=this.#u()){let r=this.#d(e)?`before`:this.#d(t)?`after`:void 0;return{size:n.get(e)??0,folded:r}}#C(e,t,n){let r=Math.round(t);(n!==`onSizeChange`||r!==e.told)&&(n===`onSizeChange`&&(e.told=r),e.options()[n]?.(r))}#w(e,t,{size:n,folded:r},a,o){let{least:s}=i(e.wish,a);r===o?((e.held<=s||e.opening)&&(e.held=Math.max(e.held,t,s)),e.opening=!0):(e.opening&&=t<n-.5,e.held=e.opening?n:Math.min(s,n)),e.box.style.justifyContent=o===`before`&&e.wish.foldsTo===0?`flex-end`:`flex-start`,this.#_(e,t),this.#y(e,r===o),this.#C(e,n,`onSizeChange`)}#T(e){let t=0,n=0,r=()=>{let t=this.#p(e);if(t===void 0)throw Error(`A handle stands between panels`);return t},i=()=>{let e=r();return n=this.#l(),t=this.#f(e[0])+this.#f(e[1]),e};return{place:()=>this.#S(i()),limits:()=>this.#x(i()),normal:()=>{let e=i(),r=this.#c(),a=r.map(({wish:e,options:t})=>({...e,size:t().defaultSize,weight:1,folded:!1})),s=o(n,a),[c=0,l=0]=e.map(e=>s[r.indexOf(e)]),[u,d]=e.map(e=>e.options().defaultSize);return u===void 0?d===void 0?t*c/(c+l||1):t-l:c},opened:()=>{let[e,n]=i();return this.#d(e)?this.#s(e,e.wish):t-this.#s(n,n.wish)},show:(e,i)=>{let[a,o]=r(),s=Math.min(Math.max(e,0),t);this.#w(a,s,i,n,`before`),this.#w(o,t-s,{...i,size:t-i.size},n,`after`)},settle:({size:e,folded:i})=>{let a=r(),o=this.#c(),s=new Map([[o.indexOf(a[0]),i===`before`?`folded`:e],[o.indexOf(a[1]),i===`after`?`folded`:t-e]]),c=_(n,o.map(({wish:e})=>e),s);if(this.#x(a).stays===void 0)for(let[e,t]of o.entries())t.wish=c[e]??t.wish;this.#v(a[0],i===`before`),this.#v(a[1],i===`after`),this.#b(),this.#t!==void 0&&d(this.#t,JSON.stringify(o.map(({wish:{size:e,weight:t,folded:n}})=>({size:e,weight:t,folded:n})))),this.#C(a[0],e,`onSizeCommitted`),this.#C(a[1],t-e,`onSizeCommitted`)}}}},U=c(),fe={ja:{horizontal:`幅を変更`,vertical:`高さを変更`},zh:{horizontal:`调整宽度`,vertical:`调整高度`},"zh-Hant":{horizontal:`調整寬度`,vertical:`調整高度`},ko:{horizontal:`너비 조절`,vertical:`높이 조절`},en:{horizontal:`Change the width`,vertical:`Change the height`}},W=(0,R.createContext)(void 0);function G(){let e=(0,R.use)(W);if(e===void 0)throw Error(`A panel and its handle stand in a ResizablePanelGroup`);return e}function K(e,t){if(typeof e==`function`)return e(t);e&&(e.current=t)}function q({orientation:e=`horizontal`,storageKey:t,className:n,ref:r,...i}){let a=(0,R.useRef)(null),o=(0,R.useMemo)(()=>({group:new de(e,t),orientation:e}),[e,t]);return(0,R.useLayoutEffect)(()=>a.current===null?void 0:o.group.watch(a.current),[o]),(0,U.jsx)(W,{value:o,children:(0,U.jsx)(`div`,{ref:e=>(a.current=e,K(r,e)),"data-panels":e,className:l(`ui-resizable`,n),...i})})}function pe({collapsible:e,collapsed:t,collapsedSize:n=0,size:r,defaultSize:i}){let a=e&&t?n:r??i;return a===void 0?{flex:`1 1 0`}:{flex:`0 1 ${typeof a==`number`?`${a}px`:a}`}}function J({defaultSize:e,minSize:t=0,maxSize:n,collapsible:r=!1,collapsedSize:i=0,collapsed:a,onCollapsedChange:o,size:s,onSizeChange:c,onSizeCommitted:u,className:d,...f}){let{group:p,orientation:m}=G(),h=(0,R.useRef)(null),g=(0,R.useId)(),_={defaultSize:e,minSize:t,maxSize:n,collapsible:r,collapsedSize:i,collapsed:a,onCollapsedChange:o,size:s,onSizeChange:c,onSizeCommitted:u},v=(0,R.useRef)(_);(0,R.useLayoutEffect)(()=>{v.current=_}),(0,R.useLayoutEffect)(()=>h.current===null?void 0:p.addPanel(h.current,()=>v.current),[p]),(0,R.useLayoutEffect)(()=>{h.current!==null&&p.changePanel(h.current)},[p,s,t,n,r,i,a]);let[y]=(0,R.useState)(()=>pe(_)),b=r&&i>0&&m===`horizontal`;return(0,U.jsx)(`div`,{ref:h,id:g,className:`ui-resizable__panel`,"data-rail":b||void 0,style:b?{...y,"--panel-rail":`${i}px`}:y,children:(0,U.jsx)(`div`,{className:l(`ui-resizable__content`,d),...f})})}function me({action:e,className:t,children:n,...r}){return(0,U.jsxs)(`div`,{className:l(`ui-resizable__head`,t),...r,children:[(0,U.jsx)(`div`,{className:`ui-resizable__name`,children:(0,U.jsx)(`span`,{className:`ui-resizable__title`,children:n})}),e!==void 0&&(0,U.jsx)(`div`,{className:`ui-resizable__action`,children:e})]})}function Y({label:e,ref:t,onHeldChange:n,...i}){let{group:a,orientation:o}=G(),s=(0,R.useRef)(null),c=ee(fe,{[o]:e});return(0,R.useLayoutEffect)(()=>s.current===null?void 0:a.addLine(s.current),[a]),(0,U.jsx)(r,{ref:e=>(s.current=e,K(t,e)),hand:()=>s.current===null?void 0:a.handOf(s.current),onHeldChange:e=>{s.current!==null&&a.setHeld(s.current,e),n?.(e)},orientation:o,"aria-label":c[o],...i})}var he={title:{ja:`リサイズパネル`,zh:`可调面板`,en:`Resizable panels`},group:`layout`,order:17},X=v({ja:{beside:`左右に並べる`,besideNote:`境目をドラッグすると幅が変わります。ダブルクリックで最初の幅に戻ります。`,trip:`週末の箱根旅行`,tripNote:`10時の特急、宿は駅から歩いて5分`,tripText:`土曜は10時の特急で出発。お昼は湯本でそばを食べて、午後は美術館へ。宿の夕食は6時半から。日曜は晴れたら芦ノ湖まで足をのばし、雨なら温泉でのんびり。`,gift:`母の誕生日プレゼント`,giftNote:`軽い日傘か、前にほしがっていた急須`,books:`図書館に返す本`,booksNote:`3冊とも金曜まで`,rail:`アイコンだけに変わる`,railNote:`最小の幅よりずっと狭くするとアイコンだけになり、名前はツールチップで出ます。`,railFold:`メニューをたたむ`,railOpen:`メニューを広げる`,railPlaces:`メニュー`,railHome:`みなと工房`,settings:`設定`,inbox:`受信箱`,inboxNote:`未読が12件あります。いちばん新しいのは、伊藤さんからの納品日の相談です。`,calendar:`予定`,calendarNote:`今日は11時に打ち合わせ、15時に試作品の確認があります。`,voices:`お客様からの声`,voicesNote:`新しい声が3件届いています。取っ手が持ちやすくなった、とのことです。`,files:`資料`,filesNote:`春のカタログの下書きを、昨日の夕方に田中さんが直しました。`,railTeam:`チーム`,members:`メンバー`,membersNote:`7人のうち、今日は鈴木さんがお休みです。`,reports:`月次報告`,reportsNote:`11月分ができました。12月分は来週の金曜日にまとめます。`,three:`3つのパネル`,threeNote:`動かした境目の両側だけが変わります。`,above:`上下に並べる`,collapsing:`閉じられるパネル`,collapsingNote:`最小の幅よりずっと狭くすると閉じます。境目を戻すか、ボタンを押すと開きます。`,remembered:`幅を覚える`,rememberedNote:`storageKey を付けると、次に開いたときも同じ幅で表示されます。`,mail:`メールの一覧と本文`,advice:`使い方のヒント`,places:`場所`,details:`詳細`,page:`本文`,drawing:`図面`,log:`記録`,toggle:`一覧`,subject:`見学会の持ち物について`,greeting:`佐藤様`,p1:`いつもお世話になっております。来週の見学会について、当日の流れをお送りします。`,p2:`集合は10時、正面玄関の受付前です。歩きやすい靴でお越しください。雨の場合も予定どおり行います。`,p3:`昼食はこちらで用意します。食べられないものがありましたら、木曜日までにお知らせください。`,closing:`高橋 直人`,from1:`高橋 直人`,from2:`鈴木 彩`,from3:`田中 健`,from4:`伊藤 真理`,subject2:`請求書の宛名の変更`,subject3:`議事録を共有します`,subject4:`来月の勤務表`,doText:`一覧と本文のように、幅の好みが人によって違うところに使います。`,doRail:`数が少なく、アイコンだけで見分けられる場所は、アイコンの列にできます。`,dontRail:`アイコンがどれも同じ一覧は、たたむと区別がつきません。完全に閉じるようにします。`,dontText:`最小の幅を決めないと、中の文字が読めなくなるまで狭くできてしまいます。`},zh:{beside:`左右排列`,besideNote:`拖动分界线可以调整宽度，双击恢复最初的宽度。`,trip:`周末去杭州`,tripNote:`周六九点的高铁，酒店就在西湖边`,tripText:`周六九点的高铁，到了先把行李放酒店。中午吃片儿川，下午沿着西湖慢慢走，傍晚去断桥看日落。周日去龙井村喝茶，四点前到车站就行。要是下雨，就改去博物馆。`,gift:`给妈妈挑生日礼物`,giftNote:`轻一点的遮阳伞，或者她念叨过的那把茶壶`,books:`该还图书馆的书`,booksNote:`三本，周五到期`,rail:`收成一列图标`,railNote:`拖到远小于最小宽度时只留下图标，名称改由悬停提示显示。`,railFold:`收起菜单`,railOpen:`展开菜单`,railPlaces:`菜单`,railHome:`南山工作室`,settings:`设置`,inbox:`收件箱`,inboxNote:`有12封未读，最新一封是赵佳宁来问交货日期的。`,calendar:`日程`,calendarNote:`今天上午十一点开会，下午三点看样品。`,voices:`客户反馈与建议`,voicesNote:`新收到3条，都说这次的把手握着更顺手了。`,files:`文件`,filesNote:`春季画册的初稿，李明昨天傍晚改过一版。`,railTeam:`团队`,members:`成员`,membersNote:`一共七个人，王雨桐今天休假。`,reports:`月度报告`,reportsNote:`十一月的已经写好，十二月的下周五前整理出来。`,three:`三个面板`,threeNote:`只有被拖动的分界线两侧会变化。`,above:`上下排列`,collapsing:`可以收起的面板`,collapsingNote:`拖到远小于最小宽度时会收起。往回拖或点按钮即可展开。`,remembered:`记住宽度`,rememberedNote:`加上 storageKey，下次打开时宽度不变。`,mail:`邮件列表与正文`,advice:`使用建议`,places:`位置`,details:`详情`,page:`正文`,drawing:`图纸`,log:`记录`,toggle:`列表`,subject:`参观当天的注意事项`,greeting:`林女士：`,p1:`您好！下周参观活动的当天安排发给您。`,p2:`上午十点在正门前台集合，请穿方便走路的鞋。如遇下雨，活动照常进行。`,p3:`午餐由我们准备。如有忌口，请在周四之前告诉我们。`,closing:`陈 志远`,from1:`陈 志远`,from2:`王 雨桐`,from3:`李 明`,from4:`赵 佳宁`,subject2:`发票抬头变更`,subject3:`会议纪要已共享`,subject4:`下个月的排班表`,doText:`用在每个人习惯的宽度不同的地方，例如列表与正文。`,doRail:`常去的几个地方，图标又各不相同，就可以收成一列图标。`,dontRail:`图标都一样的列表收起后无法分辨，应该让面板完全收起。`,dontText:`不设最小宽度，面板就能窄到里面的文字无法阅读。`},en:{beside:`Side by side`,besideNote:`Drag the line to change the width. A double click brings the first width back.`,trip:`Weekend by the sea`,tripNote:`Train at nine, the inn is by the harbour`,tripText:`We take the nine o’clock train on Saturday and leave our bags at the inn. Fish and chips on the pier, then the long walk along the cliffs. On Sunday we sleep in and look for shells. If it rains, there is the little museum.`,gift:`A present for Mum`,giftNote:`A light umbrella, or the teapot she keeps talking about`,books:`Library books to return`,booksNote:`All three by Friday`,rail:`Folding to icons`,railNote:`Drawn far below its least width the panel keeps only its icons, and each name moves into a tooltip.`,railFold:`Collapse the menu`,railOpen:`Expand the menu`,railPlaces:`Menu`,railHome:`Harbour`,settings:`Settings`,inbox:`Inbox`,inboxNote:`Twelve unread. The latest is from Elena, who asks about the delivery date.`,calendar:`Calendar`,calendarNote:`A meeting at eleven today, and the samples at three.`,voices:`Client feedback`,voicesNote:`Three new ones, and all of them like the new handle.`,files:`Files`,filesNote:`Tom went over the draft of the spring catalogue last night.`,railTeam:`Team`,members:`People`,membersNote:`Seven of us. Priya is off today.`,reports:`Reports`,reportsNote:`November is done. December is due next Friday.`,three:`Three panels`,threeNote:`Only the two panels beside the line change.`,above:`Above each other`,collapsing:`One that collapses`,collapsingNote:`Drawn far below its least width it goes away. Draw the line back or press the button to open it.`,remembered:`Remembering the width`,rememberedNote:`With storageKey the width is the same on the next visit.`,mail:`A list and a letter`,advice:`Good to know`,places:`Places`,details:`Details`,page:`Page`,drawing:`Drawing`,log:`Log`,toggle:`List`,subject:`What to bring on Thursday`,greeting:`Dear Maya,`,p1:`Here is the plan for the site visit next week.`,p2:`We meet at ten at the front desk. Please wear shoes you can walk in. We go ahead in the rain as well.`,p3:`Lunch is on us. Let me know by Tuesday if there is anything you don’t eat.`,closing:`Daniel Reed`,from1:`Daniel Reed`,from2:`Priya Shah`,from3:`Tom Becker`,from4:`Elena Rossi`,subject2:`New address for invoices`,subject3:`Minutes from Monday`,subject4:`Shifts for next month`,doText:`Use it where people like different widths, such as a list and its letter.`,doRail:`A few places people know, each with an icon of its own, can fold to a rail.`,dontRail:`Rows that share one icon cannot be told apart in a rail. Let that panel go to nothing.`,dontText:`Without a least width the panel can be drawn until its words can no longer be read.`}});function Z(){let e=D(X);return(0,U.jsxs)(q,{style:{height:280},children:[(0,U.jsx)(J,{defaultSize:`28%`,minSize:128,maxSize:360,style:{padding:`var(--space-6)`},children:(0,U.jsxs)(T,{children:[(0,U.jsx)(w,{children:(0,U.jsx)(x,{selected:!0,children:(0,U.jsx)(E,{title:e.trip,description:e.tripNote})})}),(0,U.jsx)(w,{children:(0,U.jsx)(x,{children:(0,U.jsx)(E,{title:e.gift,description:e.giftNote})})}),(0,U.jsx)(w,{children:(0,U.jsx)(x,{children:(0,U.jsx)(E,{title:e.books,description:e.booksNote})})})]})}),(0,U.jsx)(Y,{}),(0,U.jsxs)(J,{minSize:160,style:{padding:`var(--space-8) var(--space-10)`},children:[(0,U.jsx)(`h3`,{style:{margin:`0 0 var(--space-4)`},children:e.trip}),(0,U.jsx)(`p`,{style:{margin:0},children:e.tripText})]})]})}function ge(){let t=D(X),[n,r]=(0,R.useState)(!1),[i,a]=(0,R.useState)(t.inbox),o=[{name:t.inbox,icon:M,count:12,note:t.inboxNote},{name:t.calendar,icon:e,note:t.calendarNote},{name:t.voices,icon:ce,count:3,note:t.voicesNote},{name:t.files,icon:I,note:t.filesNote}],s=[{name:t.members,icon:oe,note:t.membersNote},{name:t.reports,icon:se,note:t.reportsNote}],c=({name:e,icon:t,count:r})=>(0,U.jsx)(w,{children:(0,U.jsx)(A,{label:e,side:`inline-end`,disabled:!n,children:(0,U.jsxs)(x,{selected:e===i,onClick:()=>a(e),children:[(0,U.jsx)(m,{icon:t}),(0,U.jsx)(E,{title:e,count:r})]})})},e);return(0,U.jsxs)(q,{style:{height:420},children:[(0,U.jsxs)(J,{collapsible:!0,collapsedSize:56,defaultSize:232,minSize:176,maxSize:320,collapsed:n,onCollapsedChange:r,style:{display:`flex`,flexDirection:`column`},children:[(0,U.jsx)(me,{action:(0,U.jsx)(O,{label:n?t.railOpen:t.railFold,tone:`plain`,onClick:()=>r(!n),children:(0,U.jsx)(m,{icon:C})}),children:t.railHome}),(0,U.jsx)(`nav`,{"aria-label":t.railPlaces,style:{flex:1,padding:`0 var(--space-4)`},children:(0,U.jsxs)(T,{size:`compact`,following:!0,children:[o.map(c),(0,U.jsx)(w,{children:(0,U.jsx)(ie,{children:t.railTeam})}),s.map(c)]})}),(0,U.jsx)(`div`,{style:{padding:`var(--space-4)`},children:(0,U.jsx)(T,{size:`compact`,following:!0,children:(0,U.jsx)(w,{children:(0,U.jsx)(A,{label:t.settings,side:`inline-end`,disabled:!n,children:(0,U.jsxs)(x,{children:[(0,U.jsx)(m,{icon:N}),(0,U.jsx)(E,{title:t.settings})]})})})})})]}),(0,U.jsx)(Y,{}),(0,U.jsxs)(J,{minSize:140,style:{padding:`var(--space-8) var(--space-10)`},children:[(0,U.jsx)(`h3`,{style:{margin:`0 0 var(--space-4)`},children:i}),(0,U.jsx)(`p`,{style:{margin:0},children:[...o,...s].find(({name:e})=>e===i)?.note})]})]})}function _e(){let e=D(X);return(0,U.jsxs)(q,{style:{height:240},children:[(0,U.jsx)(J,{defaultSize:`25%`,minSize:120,style:{padding:`var(--space-8)`},children:e.places}),(0,U.jsx)(Y,{}),(0,U.jsx)(J,{minSize:160,style:{padding:`var(--space-8)`},children:e.page}),(0,U.jsx)(Y,{}),(0,U.jsx)(J,{defaultSize:`25%`,minSize:120,style:{padding:`var(--space-8)`},children:e.details})]})}function ve(){let e=D(X);return(0,U.jsxs)(q,{orientation:`vertical`,style:{height:320},children:[(0,U.jsx)(J,{minSize:80,style:{padding:`var(--space-8)`},children:e.drawing}),(0,U.jsx)(Y,{}),(0,U.jsx)(J,{defaultSize:`35%`,minSize:64,style:{padding:`var(--space-8)`},children:e.log})]})}function ye(){let e=D(X),[t,n]=(0,R.useState)(220);return(0,U.jsxs)(q,{style:{height:260},children:[(0,U.jsx)(J,{collapsible:!0,defaultSize:220,minSize:160,maxSize:360,size:t,onSizeCommitted:n,style:{padding:`var(--space-8)`},children:e.places}),(0,U.jsx)(Y,{}),(0,U.jsx)(J,{minSize:200,style:{padding:`var(--space-6)`},children:(0,U.jsx)(O,{label:e.toggle,tone:`plain`,"aria-expanded":t>0,onClick:()=>n(t>0?0:220),children:(0,U.jsx)(m,{icon:C,size:20})})})]})}function be(){let e=D(X);return(0,U.jsxs)(q,{storageKey:`notes-panels`,style:{height:200},children:[(0,U.jsx)(J,{defaultSize:`50%`,minSize:`25%`,style:{padding:`var(--space-8)`},children:e.page}),(0,U.jsx)(Y,{}),(0,U.jsx)(J,{minSize:`25%`,style:{padding:`var(--space-8)`},children:e.details})]})}function xe(){let e=D(X),t=[{from:e.from1,subject:e.subject},{from:e.from2,subject:e.subject2},{from:e.from3,subject:e.subject3},{from:e.from4,subject:e.subject4}],[n,r]=(0,R.useState)(e.subject);return(0,U.jsxs)(q,{style:{height:440},children:[(0,U.jsx)(J,{defaultSize:280,minSize:200,maxSize:420,children:(0,U.jsx)(p,{style:{height:`100%`},children:(0,U.jsx)(T,{style:{padding:`var(--space-6) 0 0 var(--space-6)`},children:t.map(({from:e,subject:t})=>(0,U.jsx)(w,{children:(0,U.jsxs)(x,{selected:t===n,onClick:()=>r(t),children:[(0,U.jsx)(g,{name:e}),(0,U.jsx)(E,{title:e,description:t})]})},t))})})}),(0,U.jsx)(Y,{}),(0,U.jsx)(J,{minSize:280,children:(0,U.jsx)(p,{style:{height:`100%`},children:(0,U.jsxs)(`article`,{style:{maxWidth:560,padding:`var(--space-10) var(--space-4) 0 var(--space-12)`},children:[(0,U.jsx)(`h3`,{style:{margin:`0 0 var(--space-8)`},children:n}),(0,U.jsx)(`p`,{children:e.greeting}),(0,U.jsx)(`p`,{children:e.p1}),(0,U.jsx)(`p`,{children:e.p2}),(0,U.jsx)(`p`,{children:e.p3}),(0,U.jsx)(`p`,{children:e.closing})]})})})]})}function Q({least:e}){let t=D(X);return(0,U.jsxs)(q,{style:{height:160},children:[(0,U.jsx)(J,{defaultSize:e===0?44:132,minSize:e,style:{padding:`var(--space-6)`},children:(0,U.jsxs)(T,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gap:`var(--space-4)`},children:[(0,U.jsx)(w,{children:(0,U.jsx)(E,{title:t.from1,description:t.subject})}),(0,U.jsx)(w,{children:(0,U.jsx)(E,{title:t.from2,description:t.subject2})})]})}),(0,U.jsx)(Y,{}),(0,U.jsx)(J,{minSize:e,style:{padding:`var(--space-6) var(--space-8)`},children:t.p1})]})}function $({icons:e}){let t=D(X),n=[t.inbox,t.calendar,t.files];return(0,U.jsxs)(q,{style:{height:160},children:[(0,U.jsx)(J,{collapsible:!0,collapsedSize:56,defaultSize:56,minSize:120,style:{padding:`var(--space-4)`},children:(0,U.jsx)(T,{size:`compact`,children:e.map((e,t)=>(0,U.jsx)(w,{children:(0,U.jsxs)(x,{children:[(0,U.jsx)(m,{icon:e}),(0,U.jsx)(E,{title:n[t]})]})},n[t]))})}),(0,U.jsx)(Y,{}),(0,U.jsx)(J,{minSize:80,style:{padding:`var(--space-6) var(--space-8)`},children:t.calendarNote})]})}function Se(){let t=D(X);return(0,U.jsxs)(te,{children:[(0,U.jsx)(S,{id:`side-by-side`,code:{ja:`import { List, ListItem, ListRow, ListText } from "./ui/list";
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
}`},needs:{parts:[`list`],packages:[]},title:t.beside,note:t.besideNote,flush:!0,of:Z}),(0,U.jsx)(S,{id:`folding-to-icons`,code:{ja:`import {
  CalendarDays,
  ChartNoAxesColumn,
  FolderClosed,
  Inbox,
  MessageSquareText,
  PanelLeft,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizablePanelHead,
} from "./ui/resizable";
import { Tooltip } from "./ui/tooltip";

export function FoldingToIcons() {
  const [folded, setFolded] = useState(false);
  const [place, setPlace] = useState("受信箱");
  const places = [
    {
      name: "受信箱",
      icon: Inbox,
      count: 12,
      note: "未読が12件あります。いちばん新しいのは、伊藤さんからの納品日の相談です。",
    },
    {
      name: "予定",
      icon: CalendarDays,
      note: "今日は11時に打ち合わせ、15時に試作品の確認があります。",
    },
    {
      name: "お客様からの声",
      icon: MessageSquareText,
      count: 3,
      note: "新しい声が3件届いています。取っ手が持ちやすくなった、とのことです。",
    },
    {
      name: "資料",
      icon: FolderClosed,
      note: "春のカタログの下書きを、昨日の夕方に田中さんが直しました。",
    },
  ];
  const team = [
    {
      name: "メンバー",
      icon: UsersRound,
      note: "7人のうち、今日は鈴木さんがお休みです。",
    },
    {
      name: "月次報告",
      icon: ChartNoAxesColumn,
      note: "11月分ができました。12月分は来週の金曜日にまとめます。",
    },
  ];
  const row = ({ name, icon, count }: (typeof places)[number]) => (
    <ListItem key={name}>
      <Tooltip label={name} side="inline-end" disabled={!folded}>
        <ListRow selected={name === place} onClick={() => setPlace(name)}>
          <Icon icon={icon} />
          <ListText title={name} count={count} />
        </ListRow>
      </Tooltip>
    </ListItem>
  );
  return (
    <ResizablePanelGroup style={{ height: 420 }}>
      <ResizablePanel
        collapsible
        // An icon of 16 px, 12 px beside it in the row and 8 px beside the row, on both sides.
        collapsedSize={56}
        defaultSize={232}
        minSize={176}
        maxSize={320}
        collapsed={folded}
        onCollapsedChange={setFolded}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <ResizablePanelHead
          action={
            <IconButton
              label={folded ? "メニューを広げる" : "メニューをたたむ"}
              tone="plain"
              onClick={() => setFolded(!folded)}
            >
              <Icon icon={PanelLeft} />
            </IconButton>
          }
        >
          みなと工房
        </ResizablePanelHead>
        <nav
          aria-label="メニュー"
          style={{ flex: 1, padding: "0 var(--space-4)" }}
        >
          <List size="compact" following>
            {places.map(row)}
            <ListItem>
              <ListLabel>チーム</ListLabel>
            </ListItem>
            {team.map(row)}
          </List>
        </nav>
        <div style={{ padding: "var(--space-4)" }}>
          <List size="compact" following>
            <ListItem>
              <Tooltip label="設定" side="inline-end" disabled={!folded}>
                <ListRow>
                  <Icon icon={Settings} />
                  <ListText title="設定" />
                </ListRow>
              </Tooltip>
            </ListItem>
          </List>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={140}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>{place}</h3>
        <p style={{ margin: 0 }}>
          {[...places, ...team].find(({ name }) => name === place)?.note}
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,zh:`import {
  CalendarDays,
  ChartNoAxesColumn,
  FolderClosed,
  Inbox,
  MessageSquareText,
  PanelLeft,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizablePanelHead,
} from "./ui/resizable";
import { Tooltip } from "./ui/tooltip";

export function FoldingToIcons() {
  const [folded, setFolded] = useState(false);
  const [place, setPlace] = useState("收件箱");
  const places = [
    {
      name: "收件箱",
      icon: Inbox,
      count: 12,
      note: "有12封未读，最新一封是赵佳宁来问交货日期的。",
    },
    {
      name: "日程",
      icon: CalendarDays,
      note: "今天上午十一点开会，下午三点看样品。",
    },
    {
      name: "客户反馈与建议",
      icon: MessageSquareText,
      count: 3,
      note: "新收到3条，都说这次的把手握着更顺手了。",
    },
    {
      name: "文件",
      icon: FolderClosed,
      note: "春季画册的初稿，李明昨天傍晚改过一版。",
    },
  ];
  const team = [
    { name: "成员", icon: UsersRound, note: "一共七个人，王雨桐今天休假。" },
    {
      name: "月度报告",
      icon: ChartNoAxesColumn,
      note: "十一月的已经写好，十二月的下周五前整理出来。",
    },
  ];
  const row = ({ name, icon, count }: (typeof places)[number]) => (
    <ListItem key={name}>
      <Tooltip label={name} side="inline-end" disabled={!folded}>
        <ListRow selected={name === place} onClick={() => setPlace(name)}>
          <Icon icon={icon} />
          <ListText title={name} count={count} />
        </ListRow>
      </Tooltip>
    </ListItem>
  );
  return (
    <ResizablePanelGroup style={{ height: 420 }}>
      <ResizablePanel
        collapsible
        // An icon of 16 px, 12 px beside it in the row and 8 px beside the row, on both sides.
        collapsedSize={56}
        defaultSize={232}
        minSize={176}
        maxSize={320}
        collapsed={folded}
        onCollapsedChange={setFolded}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <ResizablePanelHead
          action={
            <IconButton
              label={folded ? "展开菜单" : "收起菜单"}
              tone="plain"
              onClick={() => setFolded(!folded)}
            >
              <Icon icon={PanelLeft} />
            </IconButton>
          }
        >
          南山工作室
        </ResizablePanelHead>
        <nav aria-label="菜单" style={{ flex: 1, padding: "0 var(--space-4)" }}>
          <List size="compact" following>
            {places.map(row)}
            <ListItem>
              <ListLabel>团队</ListLabel>
            </ListItem>
            {team.map(row)}
          </List>
        </nav>
        <div style={{ padding: "var(--space-4)" }}>
          <List size="compact" following>
            <ListItem>
              <Tooltip label="设置" side="inline-end" disabled={!folded}>
                <ListRow>
                  <Icon icon={Settings} />
                  <ListText title="设置" />
                </ListRow>
              </Tooltip>
            </ListItem>
          </List>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={140}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>{place}</h3>
        <p style={{ margin: 0 }}>
          {[...places, ...team].find(({ name }) => name === place)?.note}
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,en:`import {
  CalendarDays,
  ChartNoAxesColumn,
  FolderClosed,
  Inbox,
  MessageSquareText,
  PanelLeft,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizablePanelHead,
} from "./ui/resizable";
import { Tooltip } from "./ui/tooltip";

export function FoldingToIcons() {
  const [folded, setFolded] = useState(false);
  const [place, setPlace] = useState("Inbox");
  const places = [
    {
      name: "Inbox",
      icon: Inbox,
      count: 12,
      note: "Twelve unread. The latest is from Elena, who asks about the delivery date.",
    },
    {
      name: "Calendar",
      icon: CalendarDays,
      note: "A meeting at eleven today, and the samples at three.",
    },
    {
      name: "Client feedback",
      icon: MessageSquareText,
      count: 3,
      note: "Three new ones, and all of them like the new handle.",
    },
    {
      name: "Files",
      icon: FolderClosed,
      note: "Tom went over the draft of the spring catalogue last night.",
    },
  ];
  const team = [
    {
      name: "People",
      icon: UsersRound,
      note: "Seven of us. Priya is off today.",
    },
    {
      name: "Reports",
      icon: ChartNoAxesColumn,
      note: "November is done. December is due next Friday.",
    },
  ];
  const row = ({ name, icon, count }: (typeof places)[number]) => (
    <ListItem key={name}>
      <Tooltip label={name} side="inline-end" disabled={!folded}>
        <ListRow selected={name === place} onClick={() => setPlace(name)}>
          <Icon icon={icon} />
          <ListText title={name} count={count} />
        </ListRow>
      </Tooltip>
    </ListItem>
  );
  return (
    <ResizablePanelGroup style={{ height: 420 }}>
      <ResizablePanel
        collapsible
        // An icon of 16 px, 12 px beside it in the row and 8 px beside the row, on both sides.
        collapsedSize={56}
        defaultSize={232}
        minSize={176}
        maxSize={320}
        collapsed={folded}
        onCollapsedChange={setFolded}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <ResizablePanelHead
          action={
            <IconButton
              label={folded ? "Expand the menu" : "Collapse the menu"}
              tone="plain"
              onClick={() => setFolded(!folded)}
            >
              <Icon icon={PanelLeft} />
            </IconButton>
          }
        >
          Harbour
        </ResizablePanelHead>
        <nav aria-label="Menu" style={{ flex: 1, padding: "0 var(--space-4)" }}>
          <List size="compact" following>
            {places.map(row)}
            <ListItem>
              <ListLabel>Team</ListLabel>
            </ListItem>
            {team.map(row)}
          </List>
        </nav>
        <div style={{ padding: "var(--space-4)" }}>
          <List size="compact" following>
            <ListItem>
              <Tooltip label="Settings" side="inline-end" disabled={!folded}>
                <ListRow>
                  <Icon icon={Settings} />
                  <ListText title="Settings" />
                </ListRow>
              </Tooltip>
            </ListItem>
          </List>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={140}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>{place}</h3>
        <p style={{ margin: 0 }}>
          {[...places, ...team].find(({ name }) => name === place)?.note}
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`},needs:{parts:[`button`,`icon`,`list`,`tooltip`],packages:[]},title:t.rail,note:t.railNote,flush:!0,of:ge}),(0,U.jsx)(S,{id:`three-panels`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:t.three,note:t.threeNote,flush:!0,of:_e}),(0,U.jsx)(S,{id:`one-above-the-other`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:t.above,flush:!0,of:ve}),(0,U.jsx)(S,{id:`collapsing`,code:{ja:`import { PanelLeft } from "lucide-react";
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
}`},needs:{parts:[`button`,`icon`],packages:[]},title:t.collapsing,note:t.collapsingNote,flush:!0,of:ye}),(0,U.jsx)(S,{id:`remembered`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:t.remembered,note:t.rememberedNote,flush:!0,of:be}),(0,U.jsx)(S,{id:`list-and-letter`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[`avatar`,`list`,`scroll-area`],packages:[]},title:t.mail,flush:!0,of:xe}),(0,U.jsxs)(ne,{title:t.advice,children:[(0,U.jsx)(y,{note:t.doText,children:(0,U.jsx)(Q,{least:120})}),(0,U.jsx)(k,{note:t.dontText,children:(0,U.jsx)(Q,{least:0})}),(0,U.jsx)(y,{note:t.doRail,children:(0,U.jsx)($,{icons:[M,e,I]})}),(0,U.jsx)(k,{note:t.dontRail,children:(0,U.jsx)($,{icons:[b,b,b]})})]})]})}export{Se as default,he as meta};