import{t as e}from"./plus-CEqDw0Yi.js";import{t}from"./user-CrEBhW22.js";import{$ as n,$a as r,$o as i,$s as a,Aa as o,Ai as s,Ba as c,Bo as l,Bs as u,Cn as d,Co as f,Da as p,Di as m,Do as h,Ec as g,Ei as _,Eo as v,Fa as ee,Fs as y,Gc as te,Go as b,Ho as x,Js as ne,Kc as S,Ki as C,Lc as w,Lo as T,Ls as re,Ma as ie,Mo as ae,Ms as E,Na as oe,No as D,Oa as se,Oi as O,Pa as ce,Ps as k,Q as le,Qa as ue,Qs as de,Ra as fe,Ro as A,Sc as j,Sn as pe,So as me,Ta as he,Ti as ge,To as _e,Va as ve,Vo as ye,Vs as be,Wc as xe,Ws as Se,Xo as Ce,Xs as we,Ya as Te,Ys as M,Z as Ee,Za as De,Zn as Oe,Zo as ke,Zs as Ae,_c as je,ac as Me,ao as Ne,at as Pe,bc as Fe,bo as Ie,cc as Le,ci as Re,co as ze,ct as Be,dc as Ve,dn as He,do as Ue,dr as N,ec as P,es as We,et as Ge,fn as Ke,fo as qe,fr as Je,fs as Ye,gn as Xe,go as Ze,hc as Qe,hn as $e,ho as et,ic as F,is as I,it as tt,ja as nt,ji as rt,jo as it,ka as at,ki as ot,ko as st,lo as ct,ls as L,lt,mc as R,mn as ut,mo as dt,na as ft,nc as pt,ns as mt,nt as ht,oi as gt,oo as _t,os as vt,ot as yt,pn as bt,po as xt,qs as St,rc as z,rt as Ct,sc as wt,so as Tt,st as Et,ts as Dt,tt as Ot,uc as kt,un as At,uo as jt,us as Mt,vc as Nt,wa as Pt,wi as Ft,wo as It,xc as Lt,xn as Rt,xo as zt,yc as Bt,yn as B,yo as Vt,ys as V,zo as Ht,zs as Ut}from"./index-B9DE45x2.js";var H=new Map;function Wt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${Oe(t)}|${JSON.stringify(r)}`,a=H.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=$e(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=$e(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=$e(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return H.set(i,s),s}var U=S(te(),1),W=`⁠`;function Gt(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=Ye(),n=U.useRef(null);return U.useEffect(()=>{if(!e||P)return;let r=n.current;if(r==null)return;let i=Gt(r);if(i==null)return;let a=i.data,o=`${a}${W}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=et(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return Ze(n.current,u)?void 0:u}var Jt=U.createContext(void 0),Yt=U.createContext(void 0),Xt=U.createContext(!1),Zt=U.createContext(``),Qt=U.createContext(!1);function G(){let e=U.useContext(Jt);if(!e)throw Error(pt(22));return e}function $t(){let e=U.useContext(Yt);if(!e)throw Error(pt(24));return e}function en(){return U.useContext(Zt)}function K(){return U.useContext(Xt)}function q(){return U.useContext(Qt)}var tn={...Ge,items:e=>e.items,hasNullItemLabel:(e,t)=>t?He(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ot(t,e,n)):Ot(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>D.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends n{interactions=rn(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function rn(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function an(e){return e==null?void 0:`${e}-popup`}function on(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function sn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var cn=Wt;function ln(e,t,n){let r=e.get(t);if(r!==void 0||n===ht)return r;for(let[r,i]of e)if(Ot(r,t,n))return i}var J=kt();function un(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:r=null,selectedValue:a,onSelectedValueChange:s,defaultInputValue:c,inputValue:l,open:u,defaultOpen:p=!1,selectionMode:m,name:h,form:g,disabled:_=!1,readOnly:v=!1,required:y=!1,inputRef:te,grid:b=!1,items:x,filteredItems:S,filter:C,filterQuery:w,openOnInputClick:re=!0,autoHighlight:ie=!1,keepHighlight:E=!1,highlightItemOnHover:oe=!0,loopFocus:D=!0,itemToStringLabel:O,itemToStringValue:ce,isItemEqualToValue:k=ht,virtualized:ue=!1,inline:de=!1,fillInputOnItemPress:fe=!0,modal:A=!1,limit:j=-1,autoComplete:pe=`list`,formAutoComplete:ge,locale:ve,submitOnItemClick:ye=!1}=e,{clearErrors:be}=Pt(),{setDirty:xe,validityData:Se,setFilled:Te,name:Ee,disabled:De,setTouched:Oe,setFocused:Ae,validationMode:Ne,validation:Re,setValidityData:ze}=ee(),Ve=ct(),He=o({id:t}),Ue=cn({locale:ve}),N=Array.isArray(x)?null:x;if(N&&typeof N.label!=`function`)throw Error(pt(100));let P=N?N.data:x,Ge=N?.value,qe=Ge?void 0:P,Je=U.useMemo(()=>{if(!S||!Ge)return;let e=At(S),t=e.map(Ge),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return ln(n,r,i)}}},[S,Ge]),Ye=U.useMemo(()=>N?e=>N.label(e,k,e=>{let t=Je?.findItem(e,k);return t==null?$e(e,O):N.itemLabel(t)}):O,[N,O,Je,k]),Ze=U.useMemo(()=>N?Object.assign(e=>N.itemLabel(e),{selected:e=>$e(e,Ye)}):O,[N,Ye,O]);function et(e){return $e(e,Ye)}let[nt,rt]=U.useState(!1),[ot,st]=U.useState(null),R=U.useRef(ot),ut=U.useRef([]),mt=U.useRef([]),gt=U.useRef(null),_t=U.useRef(null),bt=U.useRef(null),wt=U.useRef(null),Tt=U.useRef(null),Et=U.useRef(null),kt=U.useRef(!1),jt=U.useRef(null),Ft=U.useRef(null),zt=U.useRef(null),B=Lt(()=>({index:-1,query:null})).current,V=U.useRef(null),Ht=U.useRef([]),Ut=U.useRef(null),H=De||_,Wt=Ee??h,W=m===`multiple`,Gt=m===`single`,Kt=l!==void 0||c!==void 0,G=P!==void 0,$t=S!==void 0,en=G||$t,K;K=ie===`always`?`always`:ie?`input-change`:!1;let[q,rn]=se({controlled:a,default:W?r??je:r,name:`Combobox`,state:`selectedValue`}),an=U.useMemo(()=>C===null?()=>!0:C===void 0?on(Ue,Ze):C,[C,Ue,Ze]),un=Lt(()=>Kt?c??``:Gt?et(q):``).current,[Y,dn]=se({controlled:l,default:un,name:`Combobox`,state:`inputValue`}),fn={id:He,selectedValue:q,items:qe,inline:de,selectionMode:m,name:Wt,form:g,disabled:H,readOnly:v,required:y,grid:b,virtualized:ue,openOnInputClick:re,itemToStringLabel:Ye,modal:A,autoHighlight:K,isItemEqualToValue:k,submitOnItemClick:ye,hasInputValue:Kt},pn=Lt(()=>({target:gt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=_e({open:u,defaultOpen:p,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new nn({...it(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Nt,id:He,selectionMode:m,disabled:H,readOnly:v,isItemEqualToValue:k},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:m===`none`,instantType:void 0,adaptiveOrigin:void 0},{...ae(),handleUnmount:Bt,setInputValue:Bt,setSelectedValue:Bt,setIndices:Bt,handleSelection:Bt,forceMount:Bt,requestSubmit:Bt,listRef:ut,labelsRef:mt,popupRef:gt,emptyRef:Et,inputRef:_t,startDismissRef:wt,endDismissRef:Tt,chipsContainerRef:jt,clearRef:Ft,valuesRef:Ht,pointerDownItemRef:Ut,selectionEventRef:zt},tn),pn),hn=Ke(P),gn=!Z&&ot!==null?ot:String(Y).trim(),_n=Gt?et(q):``,vn=Gt&&!nt&&gn!==``&&sn(Ue,_n,gn),yn=w??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!N||N.hasValue(q,k)),Sn=U.useMemo(()=>P?At(P):je,[P]),Cn=U.useMemo(()=>{if(S&&!xn)return S;if(!P)return je;if(hn){let e=P,t=[],n=0;for(let r of e){if(j>-1&&n>=j)break;let e=j>-1?j-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;an(t,bn,Ze)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return j>-1?Sn.slice(0,j):Sn;let e=[];for(let t of Sn){if(j>-1&&e.length>=j)break;an(t,bn,Ze)&&e.push(t)}return e},[S,xn,P,hn,bn,j,an,Ze,Sn]),Q=U.useMemo(()=>{if(Je&&Cn===S)return Je.values;let e=At(Cn);return Ge?e.map(e=>Ge(e)):e},[Cn,S,Je,Ge]);lt(()=>{de&&Z&&G&&m!==`none`&&X.set(`selectedIndex`,tt(Q,q,k,W))});let wn=m===`none`?Y:q,Tn=U.useMemo(()=>m===`none`?wn:Array.isArray(q)?q.map(e=>Xe(e,ce)):Xe(q,ce),[wn,ce,m,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Gt&&!Kt&&!Nn,In=Fn&&!nt,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Gt&&!Nn&&Y===_n,zn=me(An),{openMethod:Bn,triggerProps:Vn}=xt(Z),Hn=F(()=>Tn);he(Nn?zn:_t,He,wn,Hn,!H,h);let Un=F(()=>{P?mt.current=Q.map(et):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&B.index===-1)return;B.value=t,B.index=n,r!==void 0&&(B.pointer=r===vt,B.query=n===-1||r===`none`?null:Ln,B.selection=q);let a=i&&r?r:I,o=B.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,Mt(a,i,{index:n})),o?.(t)}let Gn=F(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ht.current[n],n??-1,e.type||`none`,e.event)}),Kn=F((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(kt.current=n.reason===ke,n.reason===`input-change`){Z&&ot!==null&&st(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&rt(!0),V.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=gt.current;for(let t of Me(n.firstElementChild??n)){if(!Le(t)||(e?!M(e,t):t.getAttribute(`role`)===`dialog`))break;if(ft(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(V.current={hasQuery:!1,selection:!0});dn(t)}}),qn=F(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===ot||Y===_n);!e&&(t||Y===``||Rn)&&rt(!1),st(null),t&&Kn(``,L(ke))}),Jn=F((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Et.current&&n.allowPropagation(),e.onOpenChange?.(t,n),V.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(V.current=null),!n.isCanceled&&(B.openedByKey=t&&n.reason===`list-navigation`,t&&ot!==null&&qn(n.reason===Ce),!t&&nt&&(Gt?($||st(gn),gn===``&&rt(!1)):W&&($||st(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,L(ke,n.event,void 0,{isItemPress:n.reason===We})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Oe(!0),Ae(!1),Ne===`onBlur`))){let e=m===`none`?Y:q;Re.commit(e)}}),Yn=F((e,t)=>{s?.(e,t),t.isCanceled||(rn(e),(m===`none`&&gt.current&&fe||Gt&&!X.state.inputInsidePopup)&&Kn(et(e),L(t.reason,t.event)))}),Xn=F((e,t)=>{let n=we(e),r=zt.current??e;zt.current=null;let i=L(We,r),a=ne(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(W){let e=Array.isArray(q)?q:[],n=Be(e,t,k),r=n?yt(e,t,k):[...e,t];if(Yn(r,i),i.isCanceled||!(_t.current&&_t.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,L(ke,i.event,void 0,{isItemPress:!0}));let e=V.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=F(()=>{let e=bt.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=F(()=>{if(rt(!1),st(null),Gn(m===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Gt||W&&!kt.current){let e=Gt&&!X.state.inputInsidePopup?et(q):``;_t.current&&_t.current.value!==e&&Kn(e,L(e===``?ke:I))}}),$n=U.useMemo(()=>$&&On?{current:ne(On,`[role="dialog"]`)}:gt,[$,On]);z(()=>{pn.target=$n},[pn,$n]),z(function(){let e=R.current!==null&&ot===null;if(R.current=ot,Z&&(!e||!G)||(Z||(Ut.current=null),m===`none`))return;let t=G?Q:Ht.current;Gn({selectedIndex:tt(t,q,k,W)})},[Z,ot,q,m,W,G,Q,k,Gn]),z(()=>{P&&(Ht.current=Q,ut.current.length=Q.length)},[P,Q]),z(()=>{!Z&&V.current?.hasQuery&&(V.current=null)},[Z]);let er=F(()=>{if((B.query!==Ln||V.current)&&(B.query=null),!Z&&$&&$n.current){B.query=null,V.current=null;return}let e=en?Q:Ht.current,t=V.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=_t.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||St(t.ownerDocument)!==t)?V.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),V.current=null)}else if(String(Y).trim()===``&&(V.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||_t.current&&_t.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ht.current,i=Ct(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?tt(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,I);return}let r=e[n],i=B.value,a=Ot(r,i,k);if(B.query!==null&&i!==void 0&&B.index===n&&!a){let e=Ct(Q,i,k);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,I),X.set(`activeIndex`,null)):B.index===n&&a||Wn(r,n,I)});z(er,[En,K,er,B,Ln,en,Q,$,Z,$n,X,Y]),z(()=>{Te(m===`none`?String(Y)!==``:W?Array.isArray(q)&&q.length>0:q!=null)},[Te,m,Y,q,W]),U.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&rt(!0)}function nr(){Z&&ot!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,L(I)))}function ar(){m!==`none`&&(be(Wt),xe(Pe(q,Se.initialValue,k)),Re.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){m===`none`&&(be(Wt),xe(Y!==Se.initialValue),Re.change(Y))}dt(gn,tr),dt(Z,nr),dt(q,ar),dt(_n,or),dt(P,or),dt(Y,sr);let cr=b?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=U.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=v?`none`:pe),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,pe,v]),pr=f(X.interactions,{enabled:!H&&re,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:i}),mr=T(X.interactions,{enabled:!H&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=we(e);return!M(An,t)&&!M(Ft.current,t)&&!M(jt.current,t)&&!M(Mn,t)}}),hr=d(X.interactions,{enabled:!H,id:He,listRef:ut,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:D,allowEscape:D&&!K,focusItemOnOpen:nt||m===`none`&&!K?!1:`auto`,focusItemOnHover:oe,resetOnPointerLeave:!E,orientation:b?`horizontal`:void 0,rtl:Ve===`rtl`,disabledIndices:je,grid:b?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=B.openedByKey;B.openedByKey=!1;let r=B.selection;!t&&e!==null&&B.query!==null&&(Object.is(r,q)||(W?!Pe(q,r,k):Ot(q,r,k)))||Gn({activeIndex:e,type:n&&!t?Dt:Rt(t),event:t?.nativeEvent})}}),gr=U.useMemo(()=>Qe(hr.reference,{onKeyDown(e){b&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,b,X]),_r=U.useMemo(()=>Qe(It,mr.floating),[mr.floating]),vr=U.useMemo(()=>Qe(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=U.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Nt,id:He,selectionMode:m,disabled:H,readOnly:v,isItemEqualToValue:k}},[hr.item,He,m,H,v,k]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};lt(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};z(()=>{X.update({...xr,inputOwnsFormValue:m===`none`&&(de||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=Fe(te,Re.inputRef,bt),Cr=U.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=U.useMemo(()=>Array.isArray(wn)?``:Xe(wn,ce),[wn,ce]),Tr=W&&Array.isArray(q)&&q.length>0,Er=!W&&!(m===`none`&&Pn),Dr=Er?Wt:void 0,Or=U.useMemo(()=>!W||!Array.isArray(q)||!Wt?null:q.map(e=>{let t=Xe(e,ce);return(0,J.jsx)(`input`,{type:`hidden`,form:g,name:Wt,value:t,disabled:H},t)}),[W,q,g,Wt,ce,H]),kr=(0,J.jsxs)(U.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...Re.getValidationProps(H,{onFocus(){Nn?An?.focus():(_t.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||H||v)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=L(I,e.nativeEvent),i=()=>Ht.current.findIndex(e=>Xe(e,ce).toLowerCase()===n||et(e).toLowerCase()===n);function a(){if(m===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ht.current.findIndex((e,t)=>{let r=mt.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ht.current[e];a!=null&&Yn(a,r)}Gt&&(Un(),P&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:He&&Dr==null?`${He}-hidden-input`:void 0,form:g,name:Dr,type:le(ze!==Bt,Wt,ge,y,te),autoComplete:ge,disabled:H,required:y&&!Tr,readOnly:v,value:wr,ref:Sr,style:Dr?Vt:Ie,onInvalid:at,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:H,children:kr})})})})})}function Y(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(un,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function dn(e){let{children:t,placeholder:n}=e,r=G(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?bt(a,o,i):ut(a,o,i)),(0,J.jsx)(U.Fragment,{children:d})}var fn=`data-popup-side`,pn=`data-list-empty`,X={...u,...ve,popupSide:e=>e?{[fn]:e}:null,listEmpty:e=>e?{[pn]:``}:null},Z=U.createContext(void 0);function mn(){return U.useContext(Z)}var hn=U.createContext(void 0);function gn(e){let t=U.useContext(hn);if(t===void 0&&!e)throw Error(pt(21));return t}var _n=U.forwardRef(function(e,t){let n=G(),{buttonRef:r,getButtonProps:i}=y({native:!1}),a=Fe(t,r);function o(e){n.setOpen(!1,L(x,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:Vt})});function vn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function yn(){return $t().filteredItems.length===0}function bn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function xn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Sn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Cn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:o,style:s,...l}=e,{state:u,disabled:d,setTouched:f,validationMode:p,validation:m}=ee(),{labelId:h}=nt(),g=mn(),_=!!gn(!0),v=G(),y=en(),te=ct(),x=v.useState(`required`),ne=q(),S=v.useState(`readOnly`),C=v.useState(`name`),w=v.useState(`form`),T=v.useState(`selectionMode`),re=v.useState(`autoHighlight`),ae=v.useState(`inputProps`),E=v.useState(`triggerProps`,!0),D=v.useState(`open`),se=v.useState(`mounted`),O=v.useState(`selectedValue`),k=v.useState(`id`),le=v.useState(`inline`),ue=v.useState(`modal`),fe=!!re,j=vn(v),pe=d||ne||i,me=yn(),he=ie(pe,v.context.inputRef),ge=_||le,_e=!ge||ue,ve=zt(o??(ge?void 0:k)),ye=_?c:u,[be,xe]=U.useState(null),Se=U.useRef(!1),we=U.useRef(null);z(()=>{D||(we.current=null)},[D]);let Te=T===`none`&&!_,M=F(e=>{let t=_||v.state.inline;t&&!v.state.hasInputValue&&v.context.setInputValue(``,L(I)),v.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Te})}),Ee=_?l:m.getValidationProps(pe,l);function De(e){v.context.setIndices({activeIndex:null,selectedIndex:null,type:Rt(e),event:e})}let Oe={...ye,open:D,disabled:pe,readOnly:S,popupSide:j,listEmpty:me},Ae=R(`input`,e,{state:Oe,ref:[t,v.context.inputRef,M],props:[ae,E,{value:be??y,"aria-readonly":S||void 0,"aria-required":x||void 0,"aria-labelledby":h,disabled:pe,readOnly:S,required:T===`none`?x:void 0,form:w,...Te&&C&&{name:C},id:ve,onFocus(){if(he(!0),!le)return;let e=we.current;we.current=null,e!=null&&Object.hasOwn(v.context.valuesRef.current,e)&&v.context.setIndices({activeIndex:e})},onBlur(){f(!0),he(!1);let e=v.state.activeIndex;if(le&&e!==null&&re!==`always`&&(we.current=e,v.context.setIndices({activeIndex:null})),p===`onBlur`){let e=T===`none`?y:O;m.commit(e)}},onCompositionStart(e){a||(Se.current=!0,xe(e.currentTarget.value))},onCompositionEnd(e){Se.current=!1;let t=e.currentTarget.value;xe(null),v.context.setInputValue(t,L(Ce,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=Se.current||!r;function a(e){!S&&!pe&&e&&i&&(v.setOpen(!0,L(Ce,t)),fe||De(t))}if(Se.current){let n=e.currentTarget.value;xe(n),n===``&&!v.state.openOnInputClick&&!v.state.inputInsidePopup&&v.setOpen(!1,L(ke,t));let r=n.trim(),i=fe&&r!==``;a(r),D&&v.state.activeIndex!==null&&!i&&De(t);return}let o=L(Ce,t);if(v.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=L(ke,t);s&&!v.state.inputInsidePopup&&(T===`single`&&v.context.setSelectedValue(null,c),v.state.openOnInputClick||v.setOpen(!1,c)),a(e.currentTarget.value.trim()),D&&v.state.activeIndex!==null&&!fe&&De(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(pe||S){S&&e.key===`Enter`&&D&&v.state.activeIndex!==null&&A(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=te===`rtl`;if(e.key===`Home`){A(e);let n=de&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){A(e);let i=de&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!se&&e.key===`Escape`){let t=T===`multiple`&&Array.isArray(O)?O.length===0:O===null,n=L(b,e.nativeEvent),r=T===`multiple`?[]:null;v.context.setInputValue(``,n),v.context.setSelectedValue(r,n),t||v.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(O)&&O.length>0){let t=g.current.length,n=t>0?t-1:O.length-1,r=O.filter((e,t)=>t!==n);De(e.nativeEvent),v.context.setSelectedValue(r,L(I,e.nativeEvent))}else if(g&&e.key===bn(te)[0]&&(t.selectionStart??0)===0&&O.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&D&&t.value===``)A(e),v.state.activeIndex!==null&&Sn(v,v.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&D){let t=v.state.activeIndex,n=e.nativeEvent;if(t===null){if(le)return;v.setOpen(!1,L(I,n));return}A(e),Sn(v,t,n)}}}},Ee],stateAttributesMapping:X}),je=_?(0,J.jsx)(ce.Provider,{value:oe,children:Ae}):Ae;return(0,J.jsxs)(U.Fragment,{children:[D&&_e&&(0,J.jsx)(_n,{ref:v.context.startDismissRef}),je]})});function Q(e,t,n,r){if(e.baseUIHandlerPrevented)return;let a=we(e.nativeEvent),o=wt(a)?a:null;o&&!M(e.currentTarget,o)||o!==e.currentTarget&&(r?.(o)||re(o,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,L(i,e.nativeEvent))))}var wn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=ee(),s=G(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=vn(s),m=l,h=yn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return R(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Q(e,s,m,e=>M(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:X})}),Tn=U.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:s,style:c,...l}=e,{state:u,disabled:d,setTouched:p,validationMode:m,validation:h}=ee(),{labelId:g}=nt(),_=G(),v=_.useState(`selectionMode`),te=q(),b=_.useState(`readOnly`),x=_.useState(`required`),ne=_.useState(`positionerElement`),S=_.useState(`listElement`),C=_.useState(`popupElementId`),w=_.useState(`triggerProps`,!0),T=_.useState(`inputInsidePopup`),re=_.useState(`id`),ae=_.useState(`labelId`),E=_.useState(`open`),oe=_.useState(`selectedValue`),D=_.useState(`activeIndex`),se=_.useState(`selectedIndex`),O=_.useState(`hasSelectedValue`),ce=en(),k=Ye(),le=d||te||a,ue=yn(),de=vn(_),fe=U.useRef(null),j=ie(le,fe);o({id:T?s:void 0});let me=T?s??re:s,he=Ee(g,ae),ge;E&&T?ge=C??an(re):E&&(ge=S?.id);let _e=U.useRef(``);function ve(e){_e.current=e.pointerType}let{reference:ye}=pe(_.interactions,{enabled:!E&&!b&&!te&&v===`single`,listRef:_.context.labelsRef,activeIndex:D,selectedIndex:se,onMatch(e){let t=_.context.valuesRef.current[e];t!==void 0&&_.context.setSelectedValue(t,L(I))}}),{reference:be}=f(_.interactions,{enabled:!te,event:`mousedown`,stickIfOpen:!1}),{buttonRef:xe,getButtonProps:Se}=y({native:i,disabled:le}),Ce={...u,readOnly:b,open:E,disabled:le,popupSide:de,listEmpty:ue,placeholder:v!==`none`&&!O},Te=_.useStateSetter(`triggerElement`);return R(`button`,e,{ref:[t,xe,fe,Te],state:Ce,props:[w,be,ye,{id:me,tabIndex:T?0:-1,role:T?`combobox`:void 0,"aria-expanded":E,"aria-haspopup":T?`dialog`:`listbox`,"aria-controls":ge,"aria-required":T&&x||void 0,"aria-readonly":T&&b||void 0,"aria-labelledby":he,onPointerDown:ve,onPointerEnter:ve,onFocus(){j(!0),le||k.start(0,_.context.forceMount)},onBlur(e){if(!M(ne,e.relatedTarget)&&(p(!0),j(!1),m===`onBlur`)){let e=v===`none`?ce:oe;h.commit(e)}},onMouseDown(e){if(le||(T||_.interactions.set(`anchorElement`,e.currentTarget),_.context.forceMount(),_e.current!==`touch`&&(_.context.inputRef.current?.focus(),T||e.preventDefault()),E))return;let t=Ae(e.currentTarget);function n(e){let t=_.state.triggerElement;if(!t)return;let n=we(e),r=_.state.positionerElement,i=_.state.listElement;M(t,n)||M(r,n)||M(i,n)||B(e,t)||_.setOpen(!1,L(Ht,e))}T&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(A(e),_.setOpen(!0,L(mt,e.nativeEvent)),_.context.inputRef.current?.focus())}},h.getValidationProps(le,l),Se],stateAttributesMapping:X})}),En=U.createContext(null);function Dn(e){let{children:t}=e,{filteredItems:n}=$t(),r=U.useContext(En)||n;return(0,J.jsx)(U.Fragment,{children:r.map(t)})}var On=U.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=G(),l=!!gn(!0),{filteredItems:u,hasItems:d}=$t(),f=c.useState(`selectionMode`),m=c.useState(`grid`),h=c.useState(`readOnly`),g=c.useState(`listProps`),_=c.useState(`virtualized`),v=c.useState(`forceMounted`),ee=f===`multiple`,y=u.length===0,te=c.useStateSetter(`positionerElement`),b=c.useStateSetter(`listElement`),x=U.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(Dn,{children:o}):o,[o]),ne={empty:y},S=c.useState(`defaultPopupId`),C=R(`div`,e,{state:ne,ref:[t,b,l?null:te],props:[g,{children:x,tabIndex:-1,id:S,role:m?`grid`:`listbox`,"aria-multiselectable":ee?`true`:void 0,"aria-readonly":!m&&h?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;A(e),Sn(c,t,e.nativeEvent)}}},s]});if(_)return C;let w=d&&!v?void 0:c.context.labelsRef;return(0,J.jsx)(p,{elementsRef:c.context.listRef,labelsRef:w,children:C})}),kn=U.createContext(void 0);function An(){let e=U.useContext(kn);if(e===void 0)throw Error(pt(20));return e}var jn=U.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=G(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(kn.Provider,{value:n,children:(0,J.jsx)(qe,{ref:t,...r})}):null}),Mn=U.forwardRef(function(e,t){let n=G(),r=An(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=yn(),{element:f,positioning:p,open:m,mounted:h}=Tt(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??st,lazyFlip:!0},state:{empty:d}});return _t(m&&i,a===`touch`,o,s),z(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(hn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(jt,{inert:Ue(!m),cutout:l??c??s}),f]})}),$=U.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=G(),l=gn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),g=c.useState(`inputInsidePopup`),_=c.useState(`inputElement`),ee=c.useState(`modal`),y=c.useState(`id`),te=yn(),b=s.id??(g?an(y):void 0);z(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||b),()=>{c.set(`popupElementId`,void 0)}),[c,b]),v({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let x={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:te,instant:p},ne=R(`div`,e,{state:x,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:b,role:g?`dialog`:`presentation`,onFocus(e){let t=we(e.nativeEvent);f!==`touch`&&(M(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},ze(h),s],stateAttributesMapping:Ut}),S=a===void 0?g?e=>e===`touch`?c.context.popupRef.current:_:!1:a,C=o??(g?void 0:!1),w=!g||ee;return(0,J.jsx)(Ne,{store:c.interactions,disabled:!u,modal:w,openInteractionType:f,initialFocus:S,returnFocus:C,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(U.Fragment,{children:[ne,w&&(0,J.jsx)(_n,{ref:c.context.endDismissRef})]})})}),Nn=U.createContext(void 0),Pn=U.createContext(!1);function Fn(){return U.useContext(Pn)}var In=S(xe(),1);function Ln(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=fe({guess:!0,index:l}),m=G(),h=Fn(),g=K(),{props:_,id:v,selectionMode:ee,disabled:te,readOnly:b,isItemEqualToValue:x}=m.useState(`itemRoot`),ne=te||u,S=ee!==`none`,C=l??i??p.index,w=C!==-1,T=m.useState(`isActive`,C),re=m.useState(`isSelected`,c),ie=U.useRef(null),ae=v!=null&&w?`${v}-${C}`:void 0,E=!!re&&S;z(()=>{if(!w||!r&&l==null)return;let e=m.context.listRef.current;return e[C]=ie.current,()=>{delete e[C]}},[w,r,C,l,m]),z(()=>{if(!w||g)return;let e=m.context.valuesRef.current;return e[C]=c,()=>{delete e[C]}},[w,g,C,c,m]),z(()=>{if(!w||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Et(C,c,m.context.valuesRef.current,e,x,t):Ot(c,e,x)&&(t=C),m.set(`selectedIndex`,t)},[w,g,m,C,c,x]);let{getButtonProps:oe,buttonRef:D}=y({disabled:ne,focusableWhenDisabled:!0,native:d,composite:!0}),se={disabled:ne,selected:E,highlighted:T};function O(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(In.flushSync(t),m.context.requestSubmit()):t()}let ce={id:ae,role:h?`gridcell`:`option`,"aria-selected":S?E:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){ne||b||O(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,ne||b||e.button!==0||t||!T||O(e.nativeEvent)}},k=R(`div`,t,{ref:[D,n,p.ref,ie],state:se,props:[_,ce,f,oe]});return(0,J.jsx)(Nn.Provider,{value:E,children:k})}function Rn(e){let{componentProps:t,forwardedRef:n}=e,r=G().useState(`isItemEqualToValue`),{flatFilteredValues:i}=$t(),a=t.value??null,o=Ct(i,a,r);return(0,J.jsx)(Ln,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var zn=U.memo(U.forwardRef(function(e,t){let n=G().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Rn,{componentProps:e,forwardedRef:t}):(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Bn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=o.useState(`hasSelectionChips`),c=U.useRef([]),l=R(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Nt,{onMouseDown(e){Q(e,o,o.state.disabled)}},a]});return(0,J.jsx)(Z.Provider,{value:c,children:(0,J.jsx)(p,{elementsRef:c,children:l})})}),Vn=U.createContext(void 0);function Hn(){let e=U.useContext(Vn);if(e===void 0)throw Error(pt(17));return e}var Un=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=mn(),c=ct(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=fe();function m(e){let t=p,[n,r]=bn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=xn(p,d.length),A(e),In.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Dt,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),L(I,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(A(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(A(e),In.flushSync(()=>{o.setOpen(!0,L(mt,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=R(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Vn.Provider,{value:p,children:h})}),Wn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=G(),u=Hn(),d=c.useState(`disabled`),f=c.useState(`readOnly`),p=c.useState(`selectedValue`),m=c.useState(`isItemEqualToValue`),h=d||i,{buttonRef:g,getButtonProps:_}=y({native:a,disabled:h||f,focusableWhenDisabled:!0}),v={disabled:h};function ee(e){let t=e.nativeEvent,n=L(l,t),r=c.state.activeIndex;if(r!=null){let e=Ct(c.context.valuesRef.current,p[u],m);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:Rt(t),event:t})}return c.context.setSelectedValue(p.filter((e,t)=>t!==u),n),c.context.inputRef.current?.focus(),n}return R(`button`,e,{ref:[t,g],state:v,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){ee(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||ee(e).isPropagationAllowed||A(e)}},s,_]})}),Gn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=$t(),c=G(),l=Kt(),u=s.length===0?a:null;return R(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Kn={...Se,...be},qn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=ee(),u=G(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),g=u.useState(`selectedValue`),_=u.useState(`hasSelectionChips`),te=en(),b=!1;b=d===`none`?te!==``:d===`single`?g!=null:_;let x=l||f||i,{buttonRef:ne,getButtonProps:S}=y({native:a,disabled:x}),{mounted:C,transitionStatus:w,setMounted:T}=h(b),re={disabled:x,visible:b,open:m,transitionStatus:w};v({open:b,ref:u.context.clearRef,onComplete(){b||T(!1)}});let ie=R(`button`,e,{state:re,ref:[t,ne,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(x||p)return;let t=Rt(e);u.context.setInputValue(``,L(ye,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(g)?[]:null,L(ye,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,S],stateAttributesMapping:Kn});return o||C?ie:null}),Jn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Yn({autoHighlight:e=!0,...t}){return(0,J.jsx)(Te,{children:(0,J.jsx)(Y,{autoHighlight:e,...t})})}var Xn=dn;function Zn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:i,openLabel:a,className:o,style:s,ref:c,...l}){let u=C(Jn,{clear:i,open:a});return(0,J.jsx)(wn,{className:Ve(`ui-combobox`,o),style:s,render:(0,J.jsx)(Ft,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(qn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,J.jsx)(V,{icon:j,size:ge[e]})}),(0,J.jsx)(Tn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${k}`,"aria-label":u.open,children:(0,J.jsx)(V,{icon:w,size:ge[e]})})]})}),children:(0,J.jsx)(Cn,{ref:r(c),className:`ui-field-box__control`,...l})})}function Qn({children:e,placeholder:t,className:n,style:i,ref:a,...o}){let s=r(a);return(0,J.jsx)(wn,{className:Ve(`ui-combobox-chips`,n),style:i,render:(0,J.jsx)(Ft,{size:`large`}),children:(0,J.jsx)(Bn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(dn,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Cn,{ref:s,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...o})]})})})})}function $n({removeLabel:e,className:t,children:n,...r}){let i=C(Jn,{remove:e});return(0,J.jsxs)(Un,{className:Ve(`ui-combobox-chip ui-holder`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Wn,{className:`ui-combobox-chip__remove ui-hover-fade ${k}`,"aria-label":i.remove,children:(0,J.jsx)(V,{icon:j,size:12})})]})}function er({size:e=`regular`,leading:t,className:n,children:i,ref:a,...o}){return(0,J.jsxs)(Tn,{ref:r(a),className:_(e,n),...o,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:i}),(0,J.jsx)(V,{icon:w,className:`ui-field-trigger__icon`})]})}function tr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:c,children:l,...u}){let d=C(Jn),[f,p]=De();return(0,J.jsx)(jn,{container:ue(o),children:(0,J.jsx)(Mn,{ref:p,className:Ve(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)($,{className:s(c),...u,children:[r!==void 0&&(0,J.jsx)(Ft,{className:`ui-combobox-search`,leading:(0,J.jsx)(V,{icon:g}),children:(0,J.jsx)(Cn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Gn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,J.jsx)(O,{children:(0,J.jsx)(On,{className:`ui-option-list`,children:l})}),a!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function nr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(zn,{className:ot(r),...a,children:(0,J.jsx)(m,{icon:e,tag:t,description:n,text:rt(i),label:i})})}var rr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},ir=gt({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,empty:`空`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,empty:`空`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,empty:`Empty`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ar(){let n=Re(ir),r=n.cities,i=[{value:`sato`,label:n.sato,team:n.sales},{value:`suzuki`,label:n.suzuki,team:n.dev},{value:`takahashi`,label:n.takahashi,team:n.design},{value:`tanaka`,label:n.tanaka,team:n.dev},{value:`ito`,label:n.ito,team:n.hr},{value:`watanabe`,label:n.watanabe,team:n.sales}],[a,o]=(0,U.useState)(i.slice(0,2));return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(Je,{title:n.typing,note:n.typingNote,code:{ja:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

  const cities = [
  "札幌市",
  "仙台市",
  "さいたま市",
  "千葉市",
  "横浜市",
  "川崎市",
  "新潟市",
  "静岡市",
  "名古屋市",
  "京都市",
  "大阪市",
  "神戸市",
  "岡山市",
  "広島市",
  "福岡市",
  "熊本市",
];

<Combobox items={cities}>
  <ComboboxInput
    aria-label="市"
    placeholder="市を入力"
  />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>

<Combobox items={cities} defaultValue="横浜市">
  <ComboboxInput aria-label="市" />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>

<Combobox items={cities} defaultValue="京都市" disabled>
  <ComboboxInput aria-label="市" />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>`,zh:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

  const cities = [
  "北京市",
  "上海市",
  "天津市",
  "重庆市",
  "杭州市",
  "南京市",
  "苏州市",
  "成都市",
  "武汉市",
  "西安市",
  "广州市",
  "深圳市",
  "厦门市",
  "青岛市",
  "长沙市",
  "昆明市",
];

<Combobox items={cities}>
  <ComboboxInput
    aria-label="城市"
    placeholder="输入城市"
  />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>

<Combobox items={cities} defaultValue="杭州市">
  <ComboboxInput aria-label="城市" />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>

<Combobox items={cities} defaultValue="西安市" disabled>
  <ComboboxInput aria-label="城市" />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>`,en:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

  const cities = [
  "Boston",
  "Chicago",
  "Dallas",
  "Denver",
  "Edinburgh",
  "Glasgow",
  "Leeds",
  "Liverpool",
  "London",
  "Manchester",
  "New York",
  "Oxford",
  "Portland",
  "San Diego",
  "Seattle",
  "Toronto",
];

<Combobox items={cities}>
  <ComboboxInput
    aria-label="City"
    placeholder="Enter a city"
  />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>

<Combobox items={cities} defaultValue="Edinburgh">
  <ComboboxInput aria-label="City" />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>

<Combobox items={cities} defaultValue="Manchester" disabled>
  <ComboboxInput aria-label="City" />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>`},children:[(0,J.jsx)(N,{label:n.empty,children:(0,J.jsxs)(Yn,{items:r,children:[(0,J.jsx)(Zn,{className:`pv-combobox`,"aria-label":n.city,placeholder:n.enterCity}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}),(0,J.jsx)(N,{label:n.chosen,children:(0,J.jsxs)(Yn,{items:r,defaultValue:n.cities[4],children:[(0,J.jsx)(Zn,{className:`pv-combobox`,"aria-label":n.city}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}),(0,J.jsx)(N,{label:n.disabled,children:(0,J.jsxs)(Yn,{items:r,defaultValue:n.cities[9],disabled:!0,children:[(0,J.jsx)(Zn,{className:`pv-combobox`,"aria-label":n.city}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})})]}),(0,J.jsx)(Je,{title:n.inside,note:n.insideNote,code:{ja:`import { Plus, User } from "lucide-react";
import { Button } from "./ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "./ui/combobox";
import { Icon } from "./ui/icon";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team: string;
};

const people: readonly Person[] = [
  { value: "sato", label: "佐藤 美咲", team: "営業部" },
  { value: "suzuki", label: "鈴木 健一", team: "開発部" },
  { value: "takahashi", label: "高橋 由美", team: "デザイン室" },
  { value: "tanaka", label: "田中 翔太", team: "開発部" },
  { value: "ito", label: "伊藤 さくら", team: "人事部" },
  { value: "watanabe", label: "渡辺 直樹", team: "営業部" },
];

<Combobox items={people} defaultValue={people[2]}>
  <ComboboxTrigger aria-label="担当者">
    <ComboboxValue placeholder="担当者を選択" />
  </ComboboxTrigger>
  <ComboboxContent
    search="名前で検索"
    empty="該当するメンバーはいません"
    foot={
      <Button
        tone="plain"
        size="small"
        leading={<Icon icon={Plus} />}
      >
        メンバーを招待
      </Button>
    }
  >
    {(person: Person) => (
      <ComboboxItem
        key={person.value}
        value={person}
        icon={User}
        description={person.team}
      >
        {person.label}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>`,zh:`import { Plus, User } from "lucide-react";
import { Button } from "./ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "./ui/combobox";
import { Icon } from "./ui/icon";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team: string;
};

const people: readonly Person[] = [
  { value: "sato", label: "林 晓雯", team: "销售部" },
  { value: "suzuki", label: "陈 宇", team: "研发部" },
  { value: "takahashi", label: "赵 一帆", team: "设计部" },
  { value: "tanaka", label: "王 思远", team: "研发部" },
  { value: "ito", label: "周 可欣", team: "人事部" },
  { value: "watanabe", label: "吴 磊", team: "销售部" },
];

<Combobox items={people} defaultValue={people[2]}>
  <ComboboxTrigger aria-label="负责人">
    <ComboboxValue placeholder="选择负责人" />
  </ComboboxTrigger>
  <ComboboxContent
    search="按姓名搜索"
    empty="没有符合的成员"
    foot={
      <Button
        tone="plain"
        size="small"
        leading={<Icon icon={Plus} />}
      >
        邀请成员
      </Button>
    }
  >
    {(person: Person) => (
      <ComboboxItem
        key={person.value}
        value={person}
        icon={User}
        description={person.team}
      >
        {person.label}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>`,en:`import { Plus, User } from "lucide-react";
import { Button } from "./ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "./ui/combobox";
import { Icon } from "./ui/icon";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team: string;
};

const people: readonly Person[] = [
  { value: "sato", label: "Maya Reed", team: "Sales" },
  { value: "suzuki", label: "Owen Clarke", team: "Engineering" },
  { value: "takahashi", label: "Ines Duarte", team: "Design" },
  { value: "tanaka", label: "Theo Lang", team: "Engineering" },
  { value: "ito", label: "Ruth Okoye", team: "People" },
  { value: "watanabe", label: "Sam Weber", team: "Sales" },
];

<Combobox items={people} defaultValue={people[2]}>
  <ComboboxTrigger aria-label="Owner">
    <ComboboxValue placeholder="Choose an owner" />
  </ComboboxTrigger>
  <ComboboxContent
    search="Search by name"
    empty="No such member"
    foot={
      <Button
        tone="plain"
        size="small"
        leading={<Icon icon={Plus} />}
      >
        Invite a member
      </Button>
    }
  >
    {(person: Person) => (
      <ComboboxItem
        key={person.value}
        value={person}
        icon={User}
        description={person.team}
      >
        {person.label}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>`},children:(0,J.jsxs)(Yn,{items:i,defaultValue:i[2],children:[(0,J.jsx)(er,{className:`pv-combobox`,"aria-label":n.owner,children:(0,J.jsx)(Xn,{placeholder:n.chooseOwner})}),(0,J.jsx)(tr,{search:n.byName,empty:n.none,foot:(0,J.jsx)(E,{tone:`plain`,size:`small`,leading:(0,J.jsx)(V,{icon:e}),className:`pv-combobox__add`,children:n.invite}),children:e=>(0,J.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]})}),(0,J.jsx)(Je,{title:n.scene,note:n.sceneNote,code:{ja:`import { User } from "lucide-react";
import { useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team: string;
};

const people: readonly Person[] = [
  { value: "sato", label: "佐藤 美咲", team: "営業部" },
  { value: "suzuki", label: "鈴木 健一", team: "開発部" },
  { value: "takahashi", label: "高橋 由美", team: "デザイン室" },
  { value: "tanaka", label: "田中 翔太", team: "開発部" },
  { value: "ito", label: "伊藤 さくら", team: "人事部" },
  { value: "watanabe", label: "渡辺 直樹", team: "営業部" },
];
const [members, setMembers] = useState<Person[]>(people.slice(0, 2));

<div>
  <Combobox
    multiple
    items={people}
    value={members}
    onValueChange={setMembers}
  >
    <ComboboxChips<Person>
      aria-label="参加者"
      placeholder="参加者を追加"
    >
      {(chosen) =>
        chosen.map((person) => (
          <ComboboxChip key={person.value}>{person.label}</ComboboxChip>
        ))
      }
    </ComboboxChips>
    <ComboboxContent>
      {(person: Person) => (
        <ComboboxItem
          key={person.value}
          value={person}
          icon={User}
          description={person.team}
        >
          {person.label}
        </ComboboxItem>
      )}
    </ComboboxContent>
  </Combobox>
  <p>{(count) => \`\${count}\\u540D\\u306B\\u6848\\u5185\\u3092\\u9001\\u308A\\u307E\\u3059\`(members.length)}</p>
</div>`,zh:`import { User } from "lucide-react";
import { useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team: string;
};

const people: readonly Person[] = [
  { value: "sato", label: "林 晓雯", team: "销售部" },
  { value: "suzuki", label: "陈 宇", team: "研发部" },
  { value: "takahashi", label: "赵 一帆", team: "设计部" },
  { value: "tanaka", label: "王 思远", team: "研发部" },
  { value: "ito", label: "周 可欣", team: "人事部" },
  { value: "watanabe", label: "吴 磊", team: "销售部" },
];
const [members, setMembers] = useState<Person[]>(people.slice(0, 2));

<div>
  <Combobox
    multiple
    items={people}
    value={members}
    onValueChange={setMembers}
  >
    <ComboboxChips<Person>
      aria-label="参会人"
      placeholder="添加参会人"
    >
      {(chosen) =>
        chosen.map((person) => (
          <ComboboxChip key={person.value}>{person.label}</ComboboxChip>
        ))
      }
    </ComboboxChips>
    <ComboboxContent>
      {(person: Person) => (
        <ComboboxItem
          key={person.value}
          value={person}
          icon={User}
          description={person.team}
        >
          {person.label}
        </ComboboxItem>
      )}
    </ComboboxContent>
  </Combobox>
  <p>{(count) => \`\\u5C06\\u5411 \${count} \\u4EBA\\u53D1\\u9001\\u901A\\u77E5\`(members.length)}</p>
</div>`,en:`import { User } from "lucide-react";
import { useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team: string;
};

const people: readonly Person[] = [
  { value: "sato", label: "Maya Reed", team: "Sales" },
  { value: "suzuki", label: "Owen Clarke", team: "Engineering" },
  { value: "takahashi", label: "Ines Duarte", team: "Design" },
  { value: "tanaka", label: "Theo Lang", team: "Engineering" },
  { value: "ito", label: "Ruth Okoye", team: "People" },
  { value: "watanabe", label: "Sam Weber", team: "Sales" },
];
const [members, setMembers] = useState<Person[]>(people.slice(0, 2));

<div>
  <Combobox
    multiple
    items={people}
    value={members}
    onValueChange={setMembers}
  >
    <ComboboxChips<Person>
      aria-label="Guests"
      placeholder="Add a guest"
    >
      {(chosen) =>
        chosen.map((person) => (
          <ComboboxChip key={person.value}>{person.label}</ComboboxChip>
        ))
      }
    </ComboboxChips>
    <ComboboxContent>
      {(person: Person) => (
        <ComboboxItem
          key={person.value}
          value={person}
          icon={User}
          description={person.team}
        >
          {person.label}
        </ComboboxItem>
      )}
    </ComboboxContent>
  </Combobox>
  <p>{(count) => \`\${count} people will be invited\`(members.length)}</p>
</div>`},children:(0,J.jsxs)(`div`,{className:`pv-combobox-scene`,children:[(0,J.jsxs)(Yn,{multiple:!0,items:i,value:a,onValueChange:o,children:[(0,J.jsx)(Qn,{"aria-label":n.guests,placeholder:n.addGuest,children:e=>e.map(e=>(0,J.jsx)($n,{children:e.label},e.value))}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{children:n.sendTo(a.length)})]})})]})}export{ar as default,rr as meta};