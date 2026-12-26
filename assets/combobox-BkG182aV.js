import{t as e}from"./plus-BBDa1Crs.js";import{t}from"./user-XSuCzk3P.js";import{$ as n,$a as r,$o as i,$s as a,Aa as o,Ai as s,Ba as c,Bo as l,Bs as u,Cn as d,Co as f,Da as p,Di as m,Do as h,Ec as g,Ei as _,Eo as v,Fa as ee,Fs as te,Gc as ne,Go as y,Ho as b,Js as re,Kc as x,Ki as S,Lc as C,Lo as w,Ls as ie,Ma as ae,Mo as oe,Ms as T,Na as se,No as E,Oa as ce,Oi as D,Pa as le,Ps as O,Q as ue,Qa as de,Qs as fe,Ra as pe,Ro as k,Sc as A,Sn as me,So as he,Ta as ge,Ti as _e,To as ve,Va as ye,Vo as be,Vs as xe,Wc as Se,Ws as Ce,Xo as we,Xs as Te,Ya as Ee,Ys as j,Z as De,Za as Oe,Zn as ke,Zo as Ae,Zs as je,_c as Me,ac as Ne,ao as Pe,at as Fe,bc as Ie,bo as Le,cc as Re,ci as ze,co as Be,cr as Ve,ct as He,dc as M,dn as Ue,do as N,ec as P,es as We,et as Ge,fn as Ke,fo as qe,fs as Je,gn as Ye,go as Xe,hc as Ze,hn as Qe,ho as $e,ic as F,is as I,it as et,ja as tt,ji as nt,jo as rt,ka as it,ki as at,ko as ot,lo as st,ls as L,lt as ct,mc as R,mn as lt,mo as ut,na as dt,nc as ft,ns as pt,nt as mt,oi as ht,oo as gt,os as _t,ot as vt,pn as yt,po as bt,qs as xt,rc as z,rt as St,sc as Ct,so as wt,sr as Tt,st as Et,ts as Dt,tt as Ot,uc as kt,un as At,uo as jt,us as Mt,vc as Nt,wa as Pt,wi as Ft,wo as It,xc as Lt,xn as Rt,xo as zt,yc as Bt,yn as B,yo as Vt,ys as V,zo as Ht,zs as Ut}from"./index-Bj-FjBIv.js";var H=new Map;function Wt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${ke(t)}|${JSON.stringify(r)}`,a=H.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=Qe(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=Qe(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=Qe(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return H.set(i,s),s}var U=x(ne(),1),W=`⁠`;function Gt(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=Je(),n=U.useRef(null);return U.useEffect(()=>{if(!e||P)return;let r=n.current;if(r==null)return;let i=Gt(r);if(i==null)return;let a=i.data,o=`${a}${W}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=$e(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return Xe(n.current,u)?void 0:u}var Jt=U.createContext(void 0),Yt=U.createContext(void 0),Xt=U.createContext(!1),Zt=U.createContext(``),Qt=U.createContext(!1);function G(){let e=U.useContext(Jt);if(!e)throw Error(ft(22));return e}function $t(){let e=U.useContext(Yt);if(!e)throw Error(ft(24));return e}function en(){return U.useContext(Zt)}function K(){return U.useContext(Xt)}function q(){return U.useContext(Qt)}var tn={...Ge,items:e=>e.items,hasNullItemLabel:(e,t)=>t?Ue(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ot(t,e,n)):Ot(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>E.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends n{interactions=rn(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function rn(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function an(e){return e==null?void 0:`${e}-popup`}function on(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function sn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var cn=Wt;function ln(e,t,n){let r=e.get(t);if(r!==void 0||n===mt)return r;for(let[r,i]of e)if(Ot(r,t,n))return i}var J=kt();function un(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:r=null,selectedValue:a,onSelectedValueChange:s,defaultInputValue:c,inputValue:l,open:u,defaultOpen:p=!1,selectionMode:m,name:h,form:g,disabled:_=!1,readOnly:v=!1,required:te=!1,inputRef:ne,grid:y=!1,items:b,filteredItems:x,filter:S,filterQuery:C,openOnInputClick:ie=!0,autoHighlight:ae=!1,keepHighlight:T=!1,highlightItemOnHover:se=!0,loopFocus:E=!0,itemToStringLabel:D,itemToStringValue:le,isItemEqualToValue:O=mt,virtualized:de=!1,inline:fe=!1,fillInputOnItemPress:pe=!0,modal:k=!1,limit:A=-1,autoComplete:me=`list`,formAutoComplete:_e,locale:ye,submitOnItemClick:be=!1}=e,{clearErrors:xe}=Pt(),{setDirty:Se,validityData:Ce,setFilled:Ee,name:De,disabled:Oe,setTouched:ke,setFocused:je,validationMode:Pe,validation:ze,setValidityData:Be}=ee(),Ve=st(),M=o({id:t}),Ue=cn({locale:ye}),N=Array.isArray(b)?null:b;if(N&&typeof N.label!=`function`)throw Error(ft(100));let P=N?N.data:b,Ge=N?.value,qe=Ge?void 0:P,Je=U.useMemo(()=>{if(!x||!Ge)return;let e=At(x),t=e.map(Ge),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return ln(n,r,i)}}},[x,Ge]),Xe=U.useMemo(()=>N?e=>N.label(e,O,e=>{let t=Je?.findItem(e,O);return t==null?Qe(e,D):N.itemLabel(t)}):D,[N,D,Je,O]),$e=U.useMemo(()=>N?Object.assign(e=>N.itemLabel(e),{selected:e=>Qe(e,Xe)}):D,[N,Xe,D]);function tt(e){return Qe(e,Xe)}let[nt,at]=U.useState(!1),[ot,R]=U.useState(null),lt=U.useRef(ot),pt=U.useRef([]),ht=U.useRef([]),gt=U.useRef(null),yt=U.useRef(null),Ct=U.useRef(null),wt=U.useRef(null),Tt=U.useRef(null),Et=U.useRef(null),kt=U.useRef(!1),jt=U.useRef(null),Ft=U.useRef(null),zt=U.useRef(null),B=Lt(()=>({index:-1,query:null})).current,V=U.useRef(null),Ht=U.useRef([]),Ut=U.useRef(null),H=Oe||_,Wt=De??h,W=m===`multiple`,Gt=m===`single`,Kt=l!==void 0||c!==void 0,G=P!==void 0,$t=x!==void 0,en=G||$t,K;K=ae===`always`?`always`:ae?`input-change`:!1;let[q,rn]=ce({controlled:a,default:W?r??Me:r,name:`Combobox`,state:`selectedValue`}),an=U.useMemo(()=>S===null?()=>!0:S===void 0?on(Ue,$e):S,[S,Ue,$e]),un=Lt(()=>Kt?c??``:Gt?tt(q):``).current,[Y,dn]=ce({controlled:l,default:un,name:`Combobox`,state:`inputValue`}),fn={id:M,selectedValue:q,items:qe,inline:fe,selectionMode:m,name:Wt,form:g,disabled:H,readOnly:v,required:te,grid:y,virtualized:de,openOnInputClick:ie,itemToStringLabel:Xe,modal:k,autoHighlight:K,isItemEqualToValue:O,submitOnItemClick:be,hasInputValue:Kt},pn=Lt(()=>({target:gt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=ve({open:u,defaultOpen:p,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new nn({...rt(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Nt,id:M,selectionMode:m,disabled:H,readOnly:v,isItemEqualToValue:O},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:m===`none`,instantType:void 0,adaptiveOrigin:void 0},{...oe(),handleUnmount:Bt,setInputValue:Bt,setSelectedValue:Bt,setIndices:Bt,handleSelection:Bt,forceMount:Bt,requestSubmit:Bt,listRef:pt,labelsRef:ht,popupRef:gt,emptyRef:Et,inputRef:yt,startDismissRef:wt,endDismissRef:Tt,chipsContainerRef:jt,clearRef:Ft,valuesRef:Ht,pointerDownItemRef:Ut,selectionEventRef:zt},tn),pn),hn=Ke(P),gn=!Z&&ot!==null?ot:String(Y).trim(),_n=Gt?tt(q):``,vn=Gt&&!nt&&gn!==``&&sn(Ue,_n,gn),yn=C??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!N||N.hasValue(q,O)),Sn=U.useMemo(()=>P?At(P):Me,[P]),Cn=U.useMemo(()=>{if(x&&!xn)return x;if(!P)return Me;if(hn){let e=P,t=[],n=0;for(let r of e){if(A>-1&&n>=A)break;let e=A>-1?A-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;an(t,bn,$e)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return A>-1?Sn.slice(0,A):Sn;let e=[];for(let t of Sn){if(A>-1&&e.length>=A)break;an(t,bn,$e)&&e.push(t)}return e},[x,xn,P,hn,bn,A,an,$e,Sn]),Q=U.useMemo(()=>{if(Je&&Cn===x)return Je.values;let e=At(Cn);return Ge?e.map(e=>Ge(e)):e},[Cn,x,Je,Ge]);ct(()=>{fe&&Z&&G&&m!==`none`&&X.set(`selectedIndex`,et(Q,q,O,W))});let wn=m===`none`?Y:q,Tn=U.useMemo(()=>m===`none`?wn:Array.isArray(q)?q.map(e=>Ye(e,le)):Ye(q,le),[wn,le,m,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Gt&&!Kt&&!Nn,In=Fn&&!nt,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Gt&&!Nn&&Y===_n,zn=he(An),{openMethod:Bn,triggerProps:Vn}=bt(Z),Hn=F(()=>Tn);ge(Nn?zn:yt,M,wn,Hn,!H,h);let Un=F(()=>{P?ht.current=Q.map(tt):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&B.index===-1)return;B.value=t,B.index=n,r!==void 0&&(B.pointer=r===_t,B.query=n===-1||r===`none`?null:Ln,B.selection=q);let a=i&&r?r:I,o=B.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,Mt(a,i,{index:n})),o?.(t)}let Gn=F(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ht.current[n],n??-1,e.type||`none`,e.event)}),Kn=F((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(kt.current=n.reason===Ae,n.reason===`input-change`){Z&&ot!==null&&R(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&at(!0),V.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=gt.current;for(let t of Ne(n.firstElementChild??n)){if(!Re(t)||(e?!j(e,t):t.getAttribute(`role`)===`dialog`))break;if(dt(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(V.current={hasQuery:!1,selection:!0});dn(t)}}),qn=F(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===ot||Y===_n);!e&&(t||Y===``||Rn)&&at(!1),R(null),t&&Kn(``,L(Ae))}),Jn=F((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Et.current&&n.allowPropagation(),e.onOpenChange?.(t,n),V.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(V.current=null),!n.isCanceled&&(B.openedByKey=t&&n.reason===`list-navigation`,t&&ot!==null&&qn(n.reason===we),!t&&nt&&(Gt?($||R(gn),gn===``&&at(!1)):W&&($||R(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,L(Ae,n.event,void 0,{isItemPress:n.reason===We})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(ke(!0),je(!1),Pe===`onBlur`))){let e=m===`none`?Y:q;ze.commit(e)}}),Yn=F((e,t)=>{s?.(e,t),t.isCanceled||(rn(e),(m===`none`&&gt.current&&pe||Gt&&!X.state.inputInsidePopup)&&Kn(tt(e),L(t.reason,t.event)))}),Xn=F((e,t)=>{let n=Te(e),r=zt.current??e;zt.current=null;let i=L(We,r),a=re(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(W){let e=Array.isArray(q)?q:[],n=He(e,t,O),r=n?vt(e,t,O):[...e,t];if(Yn(r,i),i.isCanceled||!(yt.current&&yt.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,L(Ae,i.event,void 0,{isItemPress:!0}));let e=V.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=F(()=>{let e=Ct.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=F(()=>{if(at(!1),R(null),Gn(m===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Gt||W&&!kt.current){let e=Gt&&!X.state.inputInsidePopup?tt(q):``;yt.current&&yt.current.value!==e&&Kn(e,L(e===``?Ae:I))}}),$n=U.useMemo(()=>$&&On?{current:re(On,`[role="dialog"]`)}:gt,[$,On]);z(()=>{pn.target=$n},[pn,$n]),z(function(){let e=lt.current!==null&&ot===null;if(lt.current=ot,Z&&(!e||!G)||(Z||(Ut.current=null),m===`none`))return;let t=G?Q:Ht.current;Gn({selectedIndex:et(t,q,O,W)})},[Z,ot,q,m,W,G,Q,O,Gn]),z(()=>{P&&(Ht.current=Q,pt.current.length=Q.length)},[P,Q]),z(()=>{!Z&&V.current?.hasQuery&&(V.current=null)},[Z]);let er=F(()=>{if((B.query!==Ln||V.current)&&(B.query=null),!Z&&$&&$n.current){B.query=null,V.current=null;return}let e=en?Q:Ht.current,t=V.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=yt.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||xt(t.ownerDocument)!==t)?V.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),V.current=null)}else if(String(Y).trim()===``&&(V.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||yt.current&&yt.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ht.current,i=St(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?et(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,I);return}let r=e[n],i=B.value,a=Ot(r,i,O);if(B.query!==null&&i!==void 0&&B.index===n&&!a){let e=St(Q,i,O);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,I),X.set(`activeIndex`,null)):B.index===n&&a||Wn(r,n,I)});z(er,[En,K,er,B,Ln,en,Q,$,Z,$n,X,Y]),z(()=>{Ee(m===`none`?String(Y)!==``:W?Array.isArray(q)&&q.length>0:q!=null)},[Ee,m,Y,q,W]),U.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&at(!0)}function nr(){Z&&ot!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,L(I)))}function ar(){m!==`none`&&(xe(Wt),Se(Fe(q,Ce.initialValue,O)),ze.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){m===`none`&&(xe(Wt),Se(Y!==Ce.initialValue),ze.change(Y))}ut(gn,tr),ut(Z,nr),ut(q,ar),ut(_n,or),ut(P,or),ut(Y,sr);let cr=y?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=U.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=v?`none`:me),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,me,v]),pr=f(X.interactions,{enabled:!H&&ie,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:i}),mr=w(X.interactions,{enabled:!H&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Te(e);return!j(An,t)&&!j(Ft.current,t)&&!j(jt.current,t)&&!j(Mn,t)}}),hr=d(X.interactions,{enabled:!H,id:M,listRef:pt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:E,allowEscape:E&&!K,focusItemOnOpen:nt||m===`none`&&!K?!1:`auto`,focusItemOnHover:se,resetOnPointerLeave:!T,orientation:y?`horizontal`:void 0,rtl:Ve===`rtl`,disabledIndices:Me,grid:y?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=B.openedByKey;B.openedByKey=!1;let r=B.selection;!t&&e!==null&&B.query!==null&&(Object.is(r,q)||(W?!Fe(q,r,O):Ot(q,r,O)))||Gn({activeIndex:e,type:n&&!t?Dt:Rt(t),event:t?.nativeEvent})}}),gr=U.useMemo(()=>Ze(hr.reference,{onKeyDown(e){y&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,y,X]),_r=U.useMemo(()=>Ze(It,mr.floating),[mr.floating]),vr=U.useMemo(()=>Ze(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=U.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Nt,id:M,selectionMode:m,disabled:H,readOnly:v,isItemEqualToValue:O}},[hr.item,M,m,H,v,O]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};ct(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};z(()=>{X.update({...xr,inputOwnsFormValue:m===`none`&&(fe||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=Ie(ne,ze.inputRef,Ct),Cr=U.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=U.useMemo(()=>Array.isArray(wn)?``:Ye(wn,le),[wn,le]),Tr=W&&Array.isArray(q)&&q.length>0,Er=!W&&!(m===`none`&&Pn),Dr=Er?Wt:void 0,Or=U.useMemo(()=>!W||!Array.isArray(q)||!Wt?null:q.map(e=>{let t=Ye(e,le);return(0,J.jsx)(`input`,{type:`hidden`,form:g,name:Wt,value:t,disabled:H},t)}),[W,q,g,Wt,le,H]),kr=(0,J.jsxs)(U.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...ze.getValidationProps(H,{onFocus(){Nn?An?.focus():(yt.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||H||v)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=L(I,e.nativeEvent),i=()=>Ht.current.findIndex(e=>Ye(e,le).toLowerCase()===n||tt(e).toLowerCase()===n);function a(){if(m===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ht.current.findIndex((e,t)=>{let r=ht.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ht.current[e];a!=null&&Yn(a,r)}Gt&&(Un(),P&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:M&&Dr==null?`${M}-hidden-input`:void 0,form:g,name:Dr,type:ue(Be!==Bt,Wt,_e,te,ne),autoComplete:_e,disabled:H,required:te&&!Tr,readOnly:v,value:wr,ref:Sr,style:Dr?Vt:Le,onInvalid:it,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:H,children:kr})})})})})}function Y(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(un,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function dn(e){let{children:t,placeholder:n}=e,r=G(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?yt(a,o,i):lt(a,o,i)),(0,J.jsx)(U.Fragment,{children:d})}var fn=`data-popup-side`,pn=`data-list-empty`,X={...u,...ye,popupSide:e=>e?{[fn]:e}:null,listEmpty:e=>e?{[pn]:``}:null},Z=U.createContext(void 0);function mn(){return U.useContext(Z)}var hn=U.createContext(void 0);function gn(e){let t=U.useContext(hn);if(t===void 0&&!e)throw Error(ft(21));return t}var _n=U.forwardRef(function(e,t){let n=G(),{buttonRef:r,getButtonProps:i}=te({native:!1}),a=Ie(t,r);function o(e){n.setOpen(!1,L(b,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:Vt})});function vn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function yn(){return $t().filteredItems.length===0}function bn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function xn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Sn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Cn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:o,style:s,...l}=e,{state:u,disabled:d,setTouched:f,validationMode:p,validation:m}=ee(),{labelId:h}=tt(),g=mn(),_=!!gn(!0),v=G(),te=en(),ne=st(),b=v.useState(`required`),re=q(),x=v.useState(`readOnly`),S=v.useState(`name`),C=v.useState(`form`),w=v.useState(`selectionMode`),ie=v.useState(`autoHighlight`),oe=v.useState(`inputProps`),T=v.useState(`triggerProps`,!0),E=v.useState(`open`),ce=v.useState(`mounted`),D=v.useState(`selectedValue`),O=v.useState(`id`),ue=v.useState(`inline`),de=v.useState(`modal`),pe=!!ie,A=vn(v),me=d||re||i,he=yn(),ge=ae(me,v.context.inputRef),_e=_||ue,ve=!_e||de,ye=zt(o??(_e?void 0:O)),be=_?c:u,[xe,Se]=U.useState(null),Ce=U.useRef(!1),Te=U.useRef(null);z(()=>{E||(Te.current=null)},[E]);let Ee=w===`none`&&!_,j=F(e=>{let t=_||v.state.inline;t&&!v.state.hasInputValue&&v.context.setInputValue(``,L(I)),v.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Ee})}),De=_?l:m.getValidationProps(me,l);function Oe(e){v.context.setIndices({activeIndex:null,selectedIndex:null,type:Rt(e),event:e})}let ke={...be,open:E,disabled:me,readOnly:x,popupSide:A,listEmpty:he},je=R(`input`,e,{state:ke,ref:[t,v.context.inputRef,j],props:[oe,T,{value:xe??te,"aria-readonly":x||void 0,"aria-required":b||void 0,"aria-labelledby":h,disabled:me,readOnly:x,required:w===`none`?b:void 0,form:C,...Ee&&S&&{name:S},id:ye,onFocus(){if(ge(!0),!ue)return;let e=Te.current;Te.current=null,e!=null&&Object.hasOwn(v.context.valuesRef.current,e)&&v.context.setIndices({activeIndex:e})},onBlur(){f(!0),ge(!1);let e=v.state.activeIndex;if(ue&&e!==null&&ie!==`always`&&(Te.current=e,v.context.setIndices({activeIndex:null})),p===`onBlur`){let e=w===`none`?te:D;m.commit(e)}},onCompositionStart(e){a||(Ce.current=!0,Se(e.currentTarget.value))},onCompositionEnd(e){Ce.current=!1;let t=e.currentTarget.value;Se(null),v.context.setInputValue(t,L(we,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=Ce.current||!r;function a(e){!x&&!me&&e&&i&&(v.setOpen(!0,L(we,t)),pe||Oe(t))}if(Ce.current){let n=e.currentTarget.value;Se(n),n===``&&!v.state.openOnInputClick&&!v.state.inputInsidePopup&&v.setOpen(!1,L(Ae,t));let r=n.trim(),i=pe&&r!==``;a(r),E&&v.state.activeIndex!==null&&!i&&Oe(t);return}let o=L(we,t);if(v.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=L(Ae,t);s&&!v.state.inputInsidePopup&&(w===`single`&&v.context.setSelectedValue(null,c),v.state.openOnInputClick||v.setOpen(!1,c)),a(e.currentTarget.value.trim()),E&&v.state.activeIndex!==null&&!pe&&Oe(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(me||x){x&&e.key===`Enter`&&E&&v.state.activeIndex!==null&&k(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=ne===`rtl`;if(e.key===`Home`){k(e);let n=fe&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){k(e);let i=fe&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!ce&&e.key===`Escape`){let t=w===`multiple`&&Array.isArray(D)?D.length===0:D===null,n=L(y,e.nativeEvent),r=w===`multiple`?[]:null;v.context.setInputValue(``,n),v.context.setSelectedValue(r,n),t||v.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(D)&&D.length>0){let t=g.current.length,n=t>0?t-1:D.length-1,r=D.filter((e,t)=>t!==n);Oe(e.nativeEvent),v.context.setSelectedValue(r,L(I,e.nativeEvent))}else if(g&&e.key===bn(ne)[0]&&(t.selectionStart??0)===0&&D.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&E&&t.value===``)k(e),v.state.activeIndex!==null&&Sn(v,v.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&E){let t=v.state.activeIndex,n=e.nativeEvent;if(t===null){if(ue)return;v.setOpen(!1,L(I,n));return}k(e),Sn(v,t,n)}}}},De],stateAttributesMapping:X}),Me=_?(0,J.jsx)(le.Provider,{value:se,children:je}):je;return(0,J.jsxs)(U.Fragment,{children:[E&&ve&&(0,J.jsx)(_n,{ref:v.context.startDismissRef}),Me]})});function Q(e,t,n,r){if(e.baseUIHandlerPrevented)return;let a=Te(e.nativeEvent),o=Ct(a)?a:null;o&&!j(e.currentTarget,o)||o!==e.currentTarget&&(r?.(o)||ie(o,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,L(i,e.nativeEvent))))}var wn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=ee(),s=G(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=vn(s),m=l,h=yn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return R(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Q(e,s,m,e=>j(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:X})}),Tn=U.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:s,style:c,...l}=e,{state:u,disabled:d,setTouched:p,validationMode:m,validation:h}=ee(),{labelId:g}=tt(),_=G(),v=_.useState(`selectionMode`),ne=q(),y=_.useState(`readOnly`),b=_.useState(`required`),re=_.useState(`positionerElement`),x=_.useState(`listElement`),S=_.useState(`popupElementId`),C=_.useState(`triggerProps`,!0),w=_.useState(`inputInsidePopup`),ie=_.useState(`id`),oe=_.useState(`labelId`),T=_.useState(`open`),se=_.useState(`selectedValue`),E=_.useState(`activeIndex`),ce=_.useState(`selectedIndex`),D=_.useState(`hasSelectedValue`),le=en(),O=Je(),ue=d||ne||a,de=yn(),fe=vn(_),pe=U.useRef(null),A=ae(ue,pe);o({id:w?s:void 0});let he=w?s??ie:s,ge=De(g,oe),_e;T&&w?_e=S??an(ie):T&&(_e=x?.id);let ve=U.useRef(``);function ye(e){ve.current=e.pointerType}let{reference:be}=me(_.interactions,{enabled:!T&&!y&&!ne&&v===`single`,listRef:_.context.labelsRef,activeIndex:E,selectedIndex:ce,onMatch(e){let t=_.context.valuesRef.current[e];t!==void 0&&_.context.setSelectedValue(t,L(I))}}),{reference:xe}=f(_.interactions,{enabled:!ne,event:`mousedown`,stickIfOpen:!1}),{buttonRef:Se,getButtonProps:Ce}=te({native:i,disabled:ue}),we={...u,readOnly:y,open:T,disabled:ue,popupSide:fe,listEmpty:de,placeholder:v!==`none`&&!D},Ee=_.useStateSetter(`triggerElement`);return R(`button`,e,{ref:[t,Se,pe,Ee],state:we,props:[C,xe,be,{id:he,tabIndex:w?0:-1,role:w?`combobox`:void 0,"aria-expanded":T,"aria-haspopup":w?`dialog`:`listbox`,"aria-controls":_e,"aria-required":w&&b||void 0,"aria-readonly":w&&y||void 0,"aria-labelledby":ge,onPointerDown:ye,onPointerEnter:ye,onFocus(){A(!0),ue||O.start(0,_.context.forceMount)},onBlur(e){if(!j(re,e.relatedTarget)&&(p(!0),A(!1),m===`onBlur`)){let e=v===`none`?le:se;h.commit(e)}},onMouseDown(e){if(ue||(w||_.interactions.set(`anchorElement`,e.currentTarget),_.context.forceMount(),ve.current!==`touch`&&(_.context.inputRef.current?.focus(),w||e.preventDefault()),T))return;let t=je(e.currentTarget);function n(e){let t=_.state.triggerElement;if(!t)return;let n=Te(e),r=_.state.positionerElement,i=_.state.listElement;j(t,n)||j(r,n)||j(i,n)||B(e,t)||_.setOpen(!1,L(Ht,e))}w&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(k(e),_.setOpen(!0,L(pt,e.nativeEvent)),_.context.inputRef.current?.focus())}},h.getValidationProps(ue,l),Ce],stateAttributesMapping:X})}),En=U.createContext(null);function Dn(e){let{children:t}=e,{filteredItems:n}=$t(),r=U.useContext(En)||n;return(0,J.jsx)(U.Fragment,{children:r.map(t)})}var On=U.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=G(),l=!!gn(!0),{filteredItems:u,hasItems:d}=$t(),f=c.useState(`selectionMode`),m=c.useState(`grid`),h=c.useState(`readOnly`),g=c.useState(`listProps`),_=c.useState(`virtualized`),v=c.useState(`forceMounted`),ee=f===`multiple`,te=u.length===0,ne=c.useStateSetter(`positionerElement`),y=c.useStateSetter(`listElement`),b=U.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(Dn,{children:o}):o,[o]),re={empty:te},x=c.useState(`defaultPopupId`),S=R(`div`,e,{state:re,ref:[t,y,l?null:ne],props:[g,{children:b,tabIndex:-1,id:x,role:m?`grid`:`listbox`,"aria-multiselectable":ee?`true`:void 0,"aria-readonly":!m&&h?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;k(e),Sn(c,t,e.nativeEvent)}}},s]});if(_)return S;let C=d&&!v?void 0:c.context.labelsRef;return(0,J.jsx)(p,{elementsRef:c.context.listRef,labelsRef:C,children:S})}),kn=U.createContext(void 0);function An(){let e=U.useContext(kn);if(e===void 0)throw Error(ft(20));return e}var jn=U.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=G(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(kn.Provider,{value:n,children:(0,J.jsx)(qe,{ref:t,...r})}):null}),Mn=U.forwardRef(function(e,t){let n=G(),r=An(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=yn(),{element:f,positioning:p,open:m,mounted:h}=wt(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??ot,lazyFlip:!0},state:{empty:d}});return gt(m&&i,a===`touch`,o,s),z(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(hn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(jt,{inert:N(!m),cutout:l??c??s}),f]})}),$=U.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=G(),l=gn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),g=c.useState(`inputInsidePopup`),_=c.useState(`inputElement`),ee=c.useState(`modal`),te=c.useState(`id`),ne=yn(),y=s.id??(g?an(te):void 0);z(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||y),()=>{c.set(`popupElementId`,void 0)}),[c,y]),v({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let b={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:ne,instant:p},re=R(`div`,e,{state:b,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:y,role:g?`dialog`:`presentation`,onFocus(e){let t=Te(e.nativeEvent);f!==`touch`&&(j(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},Be(h),s],stateAttributesMapping:Ut}),x=a===void 0?g?e=>e===`touch`?c.context.popupRef.current:_:!1:a,S=o??(g?void 0:!1),C=!g||ee;return(0,J.jsx)(Pe,{store:c.interactions,disabled:!u,modal:C,openInteractionType:f,initialFocus:x,returnFocus:S,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(U.Fragment,{children:[re,C&&(0,J.jsx)(_n,{ref:c.context.endDismissRef})]})})}),Nn=U.createContext(void 0),Pn=U.createContext(!1);function Fn(){return U.useContext(Pn)}var In=x(Se(),1);function Ln(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=pe({guess:!0,index:l}),m=G(),h=Fn(),g=K(),{props:_,id:v,selectionMode:ee,disabled:ne,readOnly:y,isItemEqualToValue:b}=m.useState(`itemRoot`),re=ne||u,x=ee!==`none`,S=l??i??p.index,C=S!==-1,w=m.useState(`isActive`,S),ie=m.useState(`isSelected`,c),ae=U.useRef(null),oe=v!=null&&C?`${v}-${S}`:void 0,T=!!ie&&x;z(()=>{if(!C||!r&&l==null)return;let e=m.context.listRef.current;return e[S]=ae.current,()=>{delete e[S]}},[C,r,S,l,m]),z(()=>{if(!C||g)return;let e=m.context.valuesRef.current;return e[S]=c,()=>{delete e[S]}},[C,g,S,c,m]),z(()=>{if(!C||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Et(S,c,m.context.valuesRef.current,e,b,t):Ot(c,e,b)&&(t=S),m.set(`selectedIndex`,t)},[C,g,m,S,c,b]);let{getButtonProps:se,buttonRef:E}=te({disabled:re,focusableWhenDisabled:!0,native:d,composite:!0}),ce={disabled:re,selected:T,highlighted:w};function D(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(In.flushSync(t),m.context.requestSubmit()):t()}let le={id:oe,role:h?`gridcell`:`option`,"aria-selected":x?T:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){re||y||D(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,re||y||e.button!==0||t||!w||D(e.nativeEvent)}},O=R(`div`,t,{ref:[E,n,p.ref,ae],state:ce,props:[_,le,f,se]});return(0,J.jsx)(Nn.Provider,{value:T,children:O})}function Rn(e){let{componentProps:t,forwardedRef:n}=e,r=G().useState(`isItemEqualToValue`),{flatFilteredValues:i}=$t(),a=t.value??null,o=St(i,a,r);return(0,J.jsx)(Ln,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var zn=U.memo(U.forwardRef(function(e,t){let n=G().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Rn,{componentProps:e,forwardedRef:t}):(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Bn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=o.useState(`hasSelectionChips`),c=U.useRef([]),l=R(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Nt,{onMouseDown(e){Q(e,o,o.state.disabled)}},a]});return(0,J.jsx)(Z.Provider,{value:c,children:(0,J.jsx)(p,{elementsRef:c,children:l})})}),Vn=U.createContext(void 0);function Hn(){let e=U.useContext(Vn);if(e===void 0)throw Error(ft(17));return e}var Un=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=mn(),c=st(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=pe();function m(e){let t=p,[n,r]=bn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=xn(p,d.length),k(e),In.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Dt,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),L(I,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(k(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(k(e),In.flushSync(()=>{o.setOpen(!0,L(pt,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=R(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Vn.Provider,{value:p,children:h})}),Wn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=G(),u=Hn(),d=c.useState(`disabled`),f=c.useState(`readOnly`),p=c.useState(`selectedValue`),m=c.useState(`isItemEqualToValue`),h=d||i,{buttonRef:g,getButtonProps:_}=te({native:a,disabled:h||f,focusableWhenDisabled:!0}),v={disabled:h};function ee(e){let t=e.nativeEvent,n=L(l,t),r=c.state.activeIndex;if(r!=null){let e=St(c.context.valuesRef.current,p[u],m);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:Rt(t),event:t})}return c.context.setSelectedValue(p.filter((e,t)=>t!==u),n),c.context.inputRef.current?.focus(),n}return R(`button`,e,{ref:[t,g],state:v,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){ee(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||ee(e).isPropagationAllowed||k(e)}},s,_]})}),Gn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=$t(),c=G(),l=Kt(),u=s.length===0?a:null;return R(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Kn={...Ce,...xe},qn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=ee(),u=G(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),g=u.useState(`selectedValue`),_=u.useState(`hasSelectionChips`),ne=en(),y=!1;y=d===`none`?ne!==``:d===`single`?g!=null:_;let b=l||f||i,{buttonRef:re,getButtonProps:x}=te({native:a,disabled:b}),{mounted:S,transitionStatus:C,setMounted:w}=h(y),ie={disabled:b,visible:y,open:m,transitionStatus:C};v({open:y,ref:u.context.clearRef,onComplete(){y||w(!1)}});let ae=R(`button`,e,{state:ie,ref:[t,re,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||p)return;let t=Rt(e);u.context.setInputValue(``,L(be,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(g)?[]:null,L(be,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,x],stateAttributesMapping:Kn});return o||S?ae:null}),Jn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Yn({autoHighlight:e=!0,...t}){return(0,J.jsx)(Ee,{children:(0,J.jsx)(Y,{autoHighlight:e,...t})})}var Xn=dn;function Zn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:i,openLabel:a,className:o,style:s,ref:c,...l}){let u=S(Jn,{clear:i,open:a});return(0,J.jsx)(wn,{className:M(`ui-combobox`,o),style:s,render:(0,J.jsx)(Ft,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(qn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,J.jsx)(V,{icon:A,size:_e[e]})}),(0,J.jsx)(Tn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${O}`,"aria-label":u.open,children:(0,J.jsx)(V,{icon:C,size:_e[e]})})]})}),children:(0,J.jsx)(Cn,{ref:r(c),className:`ui-field-box__control`,...l})})}function Qn({children:e,placeholder:t,className:n,style:i,ref:a,...o}){let s=r(a);return(0,J.jsx)(wn,{className:M(`ui-combobox-chips`,n),style:i,render:(0,J.jsx)(Ft,{size:`large`}),children:(0,J.jsx)(Bn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(dn,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Cn,{ref:s,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...o})]})})})})}function $n({removeLabel:e,className:t,children:n,...r}){let i=S(Jn,{remove:e});return(0,J.jsxs)(Un,{className:M(`ui-combobox-chip ui-holder`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Wn,{className:`ui-combobox-chip__remove ui-hover-fade ${O}`,"aria-label":i.remove,children:(0,J.jsx)(V,{icon:A,size:12})})]})}function er({size:e=`regular`,leading:t,className:n,children:i,ref:a,...o}){return(0,J.jsxs)(Tn,{ref:r(a),className:_(e,n),...o,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:i}),(0,J.jsx)(V,{icon:C,className:`ui-field-trigger__icon`})]})}function tr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:c,children:l,...u}){let d=S(Jn),[f,p]=Oe();return(0,J.jsx)(jn,{container:de(o),children:(0,J.jsx)(Mn,{ref:p,className:M(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)($,{className:s(c),...u,children:[r!==void 0&&(0,J.jsx)(Ft,{className:`ui-combobox-search`,leading:(0,J.jsx)(V,{icon:g}),children:(0,J.jsx)(Cn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Gn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,J.jsx)(D,{children:(0,J.jsx)(On,{className:`ui-option-list`,children:l})}),a!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function nr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(zn,{className:at(r),...a,children:(0,J.jsx)(m,{icon:e,tag:t,description:n,text:nt(i),label:i})})}var rr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},ir=ht({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ar(){let e=ze(ir);return(0,J.jsxs)(Yn,{items:e.cities,children:[(0,J.jsx)(Zn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}function or(){let e=ze(ir);return(0,J.jsxs)(Yn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Zn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}function sr(){let e=ze(ir);return(0,J.jsxs)(Yn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Zn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}function cr(){let n=ze(ir),r=[{value:`sato`,label:n.sato,team:n.sales},{value:`suzuki`,label:n.suzuki,team:n.dev},{value:`takahashi`,label:n.takahashi,team:n.design},{value:`tanaka`,label:n.tanaka,team:n.dev},{value:`ito`,label:n.ito,team:n.hr},{value:`watanabe`,label:n.watanabe,team:n.sales}];return(0,J.jsxs)(Yn,{items:r,defaultValue:r[2],children:[(0,J.jsx)(er,{"aria-label":n.owner,style:{width:260},children:(0,J.jsx)(Xn,{placeholder:n.chooseOwner})}),(0,J.jsx)(tr,{search:n.byName,empty:n.none,foot:(0,J.jsx)(T,{tone:`plain`,size:`small`,leading:(0,J.jsx)(V,{icon:e}),style:{width:`100%`},children:n.invite}),children:e=>(0,J.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]})}function lr(){let e=ze(ir),n=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[r,i]=(0,U.useState)(n.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Yn,{multiple:!0,items:n,value:r,onValueChange:i,children:[(0,J.jsx)(Qn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)($n,{children:e.label},e.value))}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(r.length)})]})}function ur(){let e=ze(ir);return(0,J.jsxs)(Ve,{children:[(0,J.jsx)(Tt,{id:`basic`,code:{ja:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Basic() {
  return (
    <Combobox
      items={[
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
      ]}
    >
      <ComboboxInput
        placeholder="市を入力"
        aria-label="市"
        style={{ width: 260 }}
      />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,zh:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Basic() {
  return (
    <Combobox
      items={[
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
      ]}
    >
      <ComboboxInput
        placeholder="输入城市"
        aria-label="城市"
        style={{ width: 260 }}
      />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,en:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Basic() {
  return (
    <Combobox
      items={[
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
      ]}
    >
      <ComboboxInput
        placeholder="Enter a city"
        aria-label="City"
        style={{ width: 260 }}
      />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`},needs:[],title:e.typing,note:e.typingNote,of:ar}),(0,J.jsx)(Tt,{id:`chosen`,code:{ja:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Chosen() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="横浜市"
    >
      <ComboboxInput aria-label="市" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,zh:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Chosen() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="杭州市"
    >
      <ComboboxInput aria-label="城市" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,en:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Chosen() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="Edinburgh"
    >
      <ComboboxInput aria-label="City" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`},needs:[],title:e.chosen,of:or}),(0,J.jsx)(Tt,{id:`disabled`,code:{ja:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Disabled() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="京都市"
      disabled
    >
      <ComboboxInput aria-label="市" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,zh:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Disabled() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="西安市"
      disabled
    >
      <ComboboxInput aria-label="城市" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,en:`import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./ui/combobox";

export function Disabled() {
  return (
    <Combobox
      items={[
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
      ]}
      defaultValue="Manchester"
      disabled
    >
      <ComboboxInput aria-label="City" style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`},needs:[],title:e.disabled,of:sr}),(0,J.jsx)(Tt,{id:`owner`,code:{ja:`import { Plus, User } from "lucide-react";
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

export function Owner() {
  const people: readonly Person[] = [
    { value: "sato", label: "佐藤 美咲", team: "営業部" },
    { value: "suzuki", label: "鈴木 健一", team: "開発部" },
    { value: "takahashi", label: "高橋 由美", team: "デザイン室" },
    { value: "tanaka", label: "田中 翔太", team: "開発部" },
    { value: "ito", label: "伊藤 さくら", team: "人事部" },
    { value: "watanabe", label: "渡辺 直樹", team: "営業部" },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label="担当者" style={{ width: 260 }}>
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
            style={{ width: "100%" }}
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
    </Combobox>
  );
}`,zh:`import { Plus, User } from "lucide-react";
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

export function Owner() {
  const people: readonly Person[] = [
    { value: "sato", label: "林 晓雯", team: "销售部" },
    { value: "suzuki", label: "陈 宇", team: "研发部" },
    { value: "takahashi", label: "赵 一帆", team: "设计部" },
    { value: "tanaka", label: "王 思远", team: "研发部" },
    { value: "ito", label: "周 可欣", team: "人事部" },
    { value: "watanabe", label: "吴 磊", team: "销售部" },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label="负责人" style={{ width: 260 }}>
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
            style={{ width: "100%" }}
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
    </Combobox>
  );
}`,en:`import { Plus, User } from "lucide-react";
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

export function Owner() {
  const people: readonly Person[] = [
    { value: "sato", label: "Maya Reed", team: "Sales" },
    { value: "suzuki", label: "Owen Clarke", team: "Engineering" },
    { value: "takahashi", label: "Ines Duarte", team: "Design" },
    { value: "tanaka", label: "Theo Lang", team: "Engineering" },
    { value: "ito", label: "Ruth Okoye", team: "People" },
    { value: "watanabe", label: "Sam Weber", team: "Sales" },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label="Owner" style={{ width: 260 }}>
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
            style={{ width: "100%" }}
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
    </Combobox>
  );
}`},needs:[`button`],title:e.inside,note:e.insideNote,of:cr}),(0,J.jsx)(Tt,{id:`guests`,code:{ja:`import { User } from "lucide-react";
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

export function Guests() {
  const people: readonly Person[] = [
    { value: "sato", label: "佐藤 美咲", team: "営業部" },
    { value: "suzuki", label: "鈴木 健一", team: "開発部" },
    { value: "takahashi", label: "高橋 由美", team: "デザイン室" },
    { value: "tanaka", label: "田中 翔太", team: "開発部" },
    { value: "ito", label: "伊藤 さくら", team: "人事部" },
    { value: "watanabe", label: "渡辺 直樹", team: "営業部" },
  ];
  const [guests, setGuests] = useState<Person[]>(people.slice(0, 2));
  return (
    <div style={{ width: 440 }}>
      <Combobox
        multiple
        items={people}
        value={guests}
        onValueChange={setGuests}
      >
        <ComboboxChips<Person> aria-label="参加者" placeholder="参加者を追加">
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
      <p
        style={{
          margin: "var(--space-4) var(--space-6) 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      >
        {\`\${guests.length}\\u540D\\u306B\\u6848\\u5185\\u3092\\u9001\\u308A\\u307E\\u3059\`}
      </p>
    </div>
  );
}`,zh:`import { User } from "lucide-react";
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

export function Guests() {
  const people: readonly Person[] = [
    { value: "sato", label: "林 晓雯", team: "销售部" },
    { value: "suzuki", label: "陈 宇", team: "研发部" },
    { value: "takahashi", label: "赵 一帆", team: "设计部" },
    { value: "tanaka", label: "王 思远", team: "研发部" },
    { value: "ito", label: "周 可欣", team: "人事部" },
    { value: "watanabe", label: "吴 磊", team: "销售部" },
  ];
  const [guests, setGuests] = useState<Person[]>(people.slice(0, 2));
  return (
    <div style={{ width: 440 }}>
      <Combobox
        multiple
        items={people}
        value={guests}
        onValueChange={setGuests}
      >
        <ComboboxChips<Person> aria-label="参会人" placeholder="添加参会人">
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
      <p
        style={{
          margin: "var(--space-4) var(--space-6) 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      >
        {\`\\u5C06\\u5411 \${guests.length} \\u4EBA\\u53D1\\u9001\\u901A\\u77E5\`}
      </p>
    </div>
  );
}`,en:`import { User } from "lucide-react";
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

export function Guests() {
  const people: readonly Person[] = [
    { value: "sato", label: "Maya Reed", team: "Sales" },
    { value: "suzuki", label: "Owen Clarke", team: "Engineering" },
    { value: "takahashi", label: "Ines Duarte", team: "Design" },
    { value: "tanaka", label: "Theo Lang", team: "Engineering" },
    { value: "ito", label: "Ruth Okoye", team: "People" },
    { value: "watanabe", label: "Sam Weber", team: "Sales" },
  ];
  const [guests, setGuests] = useState<Person[]>(people.slice(0, 2));
  return (
    <div style={{ width: 440 }}>
      <Combobox
        multiple
        items={people}
        value={guests}
        onValueChange={setGuests}
      >
        <ComboboxChips<Person> aria-label="Guests" placeholder="Add a guest">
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
      <p
        style={{
          margin: "var(--space-4) var(--space-6) 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      >
        {\`\${guests.length} people will be invited\`}
      </p>
    </div>
  );
}`},needs:[],title:e.scene,note:e.sceneNote,of:lr})]})}export{ur as default,rr as meta};