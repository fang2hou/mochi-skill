import{t as e}from"./plus-CpgvlM3S.js";import{$s as t,Aa as n,An as r,As as i,Bc as a,Bn as o,Bs as s,Ca as c,Ci as l,Co as u,Da as d,Di as f,Dn as p,Do as m,Ea as h,Ei as g,Fo as _,Fs as v,Ga as y,Gs as b,Hc as x,Hi as S,Ia as C,In as w,Io as T,Is as E,Ja as D,Js as ee,Ko as O,Ks as k,La as te,Lo as ne,Ls as re,Mn as A,Nc as ie,Nn as j,No as ae,Ns as oe,Oa as se,On as M,Oo as ce,Os as le,Pa as N,Po as P,Qi as ue,Qo as de,Qs as fe,Rn as pe,Ro as me,Sc as he,Si as ge,So as _e,Ta as ve,Ti as ye,To as be,Us as xe,Vc as Se,Vo as Ce,Ws as we,Xo as Te,Xs as Ee,Ya as De,Yo as Oe,Ys as ke,Zo as Ae,_c as je,_o as Me,_t as Ne,ao as Pe,as as F,at as Fe,ba as Ie,bi as Le,bo as Re,co as ze,cs as Be,ct as Ve,dc as He,do as Ue,dt as We,ec as Ge,es as Ke,fo as qe,ft as Je,gc as Ye,go as Xe,gt as Ze,hc as Qe,ho as $e,hs as I,ht as L,ic as et,ii as tt,io as nt,ja as rt,jn as it,js as at,ka as ot,kn as st,ko as ct,lo as lt,lt as ut,mc as dt,mr as ft,mt as pt,ni as mt,no as ht,ns as gt,o as _t,oc as vt,oo as yt,os as bt,ot as xt,pc as St,pt as Ct,qa as wt,qo as Tt,qs as Et,rc as Dt,ro as Ot,s as kt,sc as At,so as jt,st as Mt,tc as Nt,to as Pt,uc as R,uo as Ft,ut as It,vc as Lt,vo as Rt,wa as zt,wi as z,xa as Bt,xi as B,xo as Vt,yo as Ht,zc as Ut,zn as Wt}from"./index-DhEqkKWZ.js";var V={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};V.node;var Gt=Ut(V),H=new Map;function Kt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${ft(t)}|${JSON.stringify(r)}`,a=H.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=A(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=A(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=A(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return H.set(i,s),s}var U=x(Se(),1),qt=`⁠`;function W(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Jt(e=!0){let t=Be(),n=U.useRef(null);return U.useEffect(()=>{if(!e||Ee)return;let r=n.current;if(r==null)return;let i=W(r);if(i==null)return;let a=i.data,o=`${a}${qt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function Yt(e,t,n,r,i,a,o,s,c,l=2){let u=Ue(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return qe(n.current,u)?void 0:u}var Xt=U.createContext(void 0),Zt=U.createContext(void 0),Qt=U.createContext(!1),$t=U.createContext(``),en=U.createContext(!1);function G(){let e=U.useContext(Xt);if(!e)throw Error(fe(22));return e}function K(){let e=U.useContext(Zt);if(!e)throw Error(fe(24));return e}function q(){return U.useContext($t)}function tn(){return U.useContext(Qt)}function nn(){return U.useContext(en)}var rn={...Ve,items:e=>e.items,hasNullItemLabel:(e,t)=>t?M(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>ut(t,e,n)):ut(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>ct.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},an=class extends Mt{interactions=on(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function on(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function J(e){return e==null?void 0:`${e}-popup`}function sn(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function cn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var ln=Kt;function un(e,t,n){let r=e.get(t);if(r!==void 0||n===It)return r;for(let[r,i]of e)if(ut(r,t,n))return i}var Y=vt();function dn(e){let{id:n,onOpenChangeComplete:r,defaultSelectedValue:i=null,selectedValue:a,onSelectedValueChange:s,defaultInputValue:c,inputValue:l,open:u,defaultOpen:d=!1,selectionMode:f,name:g,form:_,disabled:v=!1,readOnly:y=!1,required:x=!1,inputRef:S,grid:C=!1,items:w,filteredItems:T,filter:E,filterQuery:D,openOnInputClick:ee=!0,autoHighlight:te=!1,keepHighlight:ne=!1,highlightItemOnHover:re=!0,loopFocus:ie=!0,itemToStringLabel:oe,itemToStringValue:se,isItemEqualToValue:M=It,virtualized:le=!1,inline:N=!1,fillInputOnItemPress:P=!0,modal:de=!1,limit:me=-1,autoComplete:he=`list`,formAutoComplete:ge,locale:_e,submitOnItemClick:ye=!1}=e,{clearErrors:be}=Ie(),{setDirty:Se,validityData:Ce,setFilled:Ee,name:De,disabled:ke,setTouched:Me,setFocused:Fe,validationMode:Le,validation:ze,setValidityData:Be}=rt(),Ve=Pe(),Ue=h({id:n}),qe=ln({locale:_e}),I=Array.isArray(w)?null:w;if(I&&typeof I.label!=`function`)throw Error(fe(100));let L=I?I.data:w,tt=I?.value,nt=tt?void 0:L,it=U.useMemo(()=>{if(!T||!tt)return;let e=p(T),t=e.map(tt),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return un(n,r,i)}}},[T,tt]),at=U.useMemo(()=>I?e=>I.label(e,M,e=>{let t=it?.findItem(e,M);return t==null?A(e,oe):I.itemLabel(t)}):oe,[I,oe,it,M]),ot=U.useMemo(()=>I?Object.assign(e=>I.itemLabel(e),{selected:e=>A(e,at)}):oe,[I,at,oe]);function ct(e){return A(e,at)}let[ft,mt]=U.useState(!1),[ht,_t]=U.useState(null),vt=U.useRef(ht),yt=U.useRef([]),wt=U.useRef([]),Et=U.useRef(null),Dt=U.useRef(null),Ot=U.useRef(null),kt=U.useRef(null),At=U.useRef(null),jt=U.useRef(null),Mt=U.useRef(!1),Pt=U.useRef(null),R=U.useRef(null),Lt=U.useRef(null),z=je(()=>({index:-1,query:null})).current,B=U.useRef(null),Ut=U.useRef([]),Wt=U.useRef(null),V=ke||v,Gt=De??g,H=f===`multiple`,Kt=f===`single`,qt=l!==void 0||c!==void 0,W=L!==void 0,Jt=T!==void 0,G=W||Jt,K;K=te===`always`?`always`:te?`input-change`:!1;let[q,tn]=zt({controlled:a,default:H?i??St:i,name:`Combobox`,state:`selectedValue`}),nn=U.useMemo(()=>E===null?()=>!0:E===void 0?sn(qe,ot):E,[E,qe,ot]),on=je(()=>qt?c??``:Kt?ct(q):``).current,[J,dn]=zt({controlled:l,default:on,name:`Combobox`,state:`inputValue`}),fn={id:Ue,selectedValue:q,items:nt,inline:N,selectionMode:f,name:Gt,form:_,disabled:V,readOnly:y,required:x,grid:C,virtualized:le,openOnInputClick:ee,itemToStringLabel:at,modal:de,autoHighlight:K,isItemEqualToValue:M,submitOnItemClick:ye,hasInputValue:qt},pn=je(()=>({target:Et,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=Vt({open:u,defaultOpen:d,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:r,actionsRef:e.actionsRef},(e,t)=>new an({...m(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:dt,id:Ue,selectionMode:f,disabled:V,readOnly:y,isItemEqualToValue:M},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:f===`none`,instantType:void 0,adaptiveOrigin:void 0},{...ce(),handleUnmount:Qe,setInputValue:Qe,setSelectedValue:Qe,setIndices:Qe,handleSelection:Qe,forceMount:Qe,requestSubmit:Qe,listRef:yt,labelsRef:wt,popupRef:Et,emptyRef:jt,inputRef:Dt,startDismissRef:kt,endDismissRef:At,chipsContainerRef:Pt,clearRef:R,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:Lt},rn),pn),hn=st(L),gn=!Z&&ht!==null?ht:String(J).trim(),_n=Kt?ct(q):``,vn=Kt&&!ft&&gn!==``&&cn(qe,_n,gn),yn=D??gn,bn=vn?``:yn,xn=W&&Jt&&vn&&(!I||I.hasValue(q,M)),Sn=U.useMemo(()=>L?p(L):St,[L]),Cn=U.useMemo(()=>{if(T&&!xn)return T;if(!L)return St;if(hn){let e=L,t=[],n=0;for(let r of e){if(me>-1&&n>=me)break;let e=me>-1?me-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;nn(t,bn,ot)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return me>-1?Sn.slice(0,me):Sn;let e=[];for(let t of Sn){if(me>-1&&e.length>=me)break;nn(t,bn,ot)&&e.push(t)}return e},[T,xn,L,hn,bn,me,nn,ot,Sn]),Q=U.useMemo(()=>{if(it&&Cn===T)return it.values;let e=p(Cn);return tt?e.map(e=>tt(e)):e},[Cn,T,it,tt]);Ne(()=>{N&&Z&&W&&f!==`none`&&X.set(`selectedIndex`,Je(Q,q,M,H))});let wn=f===`none`?J:q,Tn=U.useMemo(()=>f===`none`?wn:Array.isArray(q)?q.map(e=>j(e,se)):j(q,se),[wn,se,f,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!qt&&!Nn,In=Fn&&!ft,Ln=G&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&J===_n,zn=Rt(An),{openMethod:Bn,triggerProps:Vn}=lt(Z),Hn=Ge(()=>Tn);Bt(Nn?zn:Dt,Ue,wn,Hn,!V,g);let Un=Ge(()=>{L?wt.current=Q.map(ct):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===gt,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:Ke,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,bt(a,i,{index:n})),o?.(t)}let Gn=Ge(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=Ge((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Mt.current=n.reason===Tt,n.reason===`input-change`){Z&&ht!==null&&_t(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&mt(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=Et.current;for(let t of Nt(n.firstElementChild??n)){if(!et(t)||(e?!b(e,t):t.getAttribute(`role`)===`dialog`))break;if(ue(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=Ge(e=>{let t=!e&&Nn&&!$&&J!==``&&(String(J).trim()===ht||J===_n);!e&&(t||J===``||Rn)&&mt(!1),_t(null),t&&Kn(``,F(Tt))}),Jn=Ge((t,n)=>{if(n.reason===`escape-key`&&W&&Q.length===0&&!jt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&ht!==null&&qn(n.reason===O),!t&&ft&&(Kt?($||_t(gn),gn===``&&mt(!1)):H&&($||_t(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,F(Tt,n.event,void 0,{isItemPress:n.reason===Te})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Me(!0),Fe(!1),Le===`onBlur`))){let e=f===`none`?J:q;ze.commit(e)}}),Yn=Ge((e,t)=>{s?.(e,t),t.isCanceled||(tn(e),(f===`none`&&Et.current&&P||Kt&&!X.state.inputInsidePopup)&&Kn(ct(e),F(t.reason,t.event)))}),Xn=Ge((e,t)=>{let n=k(e),r=Lt.current??e;Lt.current=null;let i=F(Te,r),a=we(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(H){let e=Array.isArray(q)?q:[],n=Ze(e,t,M),r=n?pt(e,t,M):[...e,t];if(Yn(r,i),i.isCanceled||!(Dt.current&&Dt.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,F(Tt,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=Ge(()=>{let e=Ot.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=Ge(()=>{if(mt(!1),_t(null),Gn(f===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||H&&!Mt.current){let e=Kt&&!X.state.inputInsidePopup?ct(q):``;Dt.current&&Dt.current.value!==e&&Kn(e,F(e===``?Tt:Ke))}}),$n=U.useMemo(()=>$&&On?{current:we(On,`[role="dialog"]`)}:Et,[$,On]);t(()=>{pn.target=$n},[pn,$n]),t(function(){let e=vt.current!==null&&ht===null;if(vt.current=ht,Z&&(!e||!W)||(Z||(Wt.current=null),f===`none`))return;let t=W?Q:Ut.current;Gn({selectedIndex:Je(t,q,M,H)})},[Z,ht,q,f,H,W,Q,M,Gn]),t(()=>{L&&(Ut.current=Q,yt.current.length=Q.length)},[L,Q]),t(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=Ge(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=G?Q:Ut.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=Dt.current;!K||String(J).trim()===``||$&&K!==`always`&&(!t||xe(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!G)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(J).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||Dt.current&&Dt.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=G?Q:Ut.current,i=We(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?Je(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,Ke);return}let r=e[n],i=z.value,a=ut(r,i,M);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=We(Q,i,M);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,Ke),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,Ke)});t(er,[En,K,er,z,Ln,G,Q,$,Z,$n,X,J]),t(()=>{Ee(f===`none`?String(J)!==``:H?Array.isArray(q)&&q.length>0:q!=null)},[Ee,f,J,q,H]),U.useEffect(()=>{W&&K&&Q.length===0&&Gn({activeIndex:null})},[W,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(on)&&!Rn&&mt(!0)}function nr(){Z&&ht!==null&&qn(!1)}let rr=!1;function ir(){!rr&&J!==_n&&(rr=!0,Kn(_n,F(Ke)))}function ar(){f!==`none`&&(be(Gt),Se(Ct(q,Ce.initialValue,M)),ze.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){f===`none`&&(be(Gt),Se(J!==Ce.initialValue),ze.change(J))}Ft(gn,tr),Ft(Z,nr),Ft(q,ar),Ft(_n,or),Ft(L,or),Ft(J,sr);let cr=C?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=U.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=y?`none`:he),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,he,y]),pr=Ht(X.interactions,{enabled:!V&&ee,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:Oe}),mr=ae(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=k(e);return!b(An,t)&&!b(R.current,t)&&!b(Pt.current,t)&&!b(Mn,t)}}),hr=o(X.interactions,{enabled:!V,id:Ue,listRef:yt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:ie,allowEscape:ie&&!K,focusItemOnOpen:ft||f===`none`&&!K?!1:`auto`,focusItemOnHover:re,resetOnPointerLeave:!ne,orientation:C?`horizontal`:void 0,rtl:Ve===`rtl`,disabledIndices:St,grid:C?Yt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(H?!Ct(q,r,M):ut(q,r,M)))||Gn({activeIndex:e,type:n&&!t?Ae:pe(t),event:t?.nativeEvent})}}),gr=U.useMemo(()=>He(hr.reference,{onKeyDown(e){C&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,C,X]),_r=U.useMemo(()=>He(Re,mr.floating),[mr.floating]),vr=U.useMemo(()=>He(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=U.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:dt,id:Ue,selectionMode:f,disabled:V,readOnly:y,isItemEqualToValue:M}},[hr.item,Ue,f,V,y,M]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Ne(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};t(()=>{X.update({...xr,inputOwnsFormValue:f===`none`&&(N||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=Ye(S,ze.inputRef,Ot),Cr=U.useMemo(()=>({hasItems:W,filteredItems:Cn,flatFilteredValues:Q}),[W,Cn,Q]),wr=U.useMemo(()=>Array.isArray(wn)?``:j(wn,se),[wn,se]),Tr=H&&Array.isArray(q)&&q.length>0,Er=!H&&!(f===`none`&&Pn),Dr=Er?Gt:void 0,Or=U.useMemo(()=>!H||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=j(e,se);return(0,Y.jsx)(`input`,{type:`hidden`,form:_,name:Gt,value:t,disabled:V},t)}),[H,q,_,Gt,se,V]),kr=(0,Y.jsxs)(U.Fragment,{children:[e.children,(0,Y.jsx)(`input`,{...ze.getValidationProps(V,{onFocus(){Nn?An?.focus():(Dt.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||y)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=F(Ke,e.nativeEvent),i=()=>Ut.current.findIndex(e=>j(e,se).toLowerCase()===n||ct(e).toLowerCase()===n);function a(){if(f===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=wt.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),L&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:Ue&&Dr==null?`${Ue}-hidden-input`:void 0,form:_,name:Dr,type:xt(Be!==Qe,Gt,ge,x,S),autoComplete:ge,disabled:V,required:x&&!Tr,readOnly:y,value:wr,ref:Sr,style:Dr?$e:Xe,onInvalid:ve,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,Y.jsx)(Xt.Provider,{value:X,children:(0,Y.jsx)(Qt.Provider,{value:W,children:(0,Y.jsx)(Zt.Provider,{value:Cr,children:(0,Y.jsx)($t.Provider,{value:J,children:(0,Y.jsx)(en.Provider,{value:V,children:kr})})})})})}function fn(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,Y.jsx)(dn,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function pn(e){let{children:t,placeholder:n}=e,i=G(),a=i.useState(`itemToStringLabel`),o=i.useState(`selectedValue`),s=i.useState(`items`),c=i.useState(`selectionMode`)===`multiple`,l=i.useState(`hasSelectedValue`),u=!l&&n!=null&&t==null,d=i.useState(`hasNullItemLabel`,u),f=null;return f=typeof t==`function`?t(o):t??(!l&&n!=null&&!d?n:c&&Array.isArray(o)?r(o,s,a):it(o,s,a)),(0,Y.jsx)(U.Fragment,{children:f})}var X=`data-popup-side`,Z=`data-list-empty`,mn={...E,...te,popupSide:e=>e?{[X]:e}:null,listEmpty:e=>e?{[Z]:``}:null},hn=U.createContext(void 0);function gn(){return U.useContext(hn)}var _n=U.createContext(void 0);function vn(e){let t=U.useContext(_n);if(t===void 0&&!e)throw Error(fe(21));return t}var yn=U.forwardRef(function(e,t){let n=G(),{buttonRef:r,getButtonProps:i}=at({native:!1}),a=Ye(t,r);function o(e){n.setOpen(!1,F(me,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,Y.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:$e})});function bn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function xn(){return K().filteredItems.length===0}function Sn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function Cn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Q(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var wn=U.forwardRef(function(e,r){let{render:i,className:a,disabled:o=!1,id:s,style:c,...l}=e,{state:u,disabled:f,setTouched:p,validationMode:m,validation:h}=rt(),{labelId:g}=d(),_=gn(),v=!!vn(!0),y=G(),b=q(),x=Pe(),S=y.useState(`required`),w=nn(),T=y.useState(`readOnly`),E=y.useState(`name`),D=y.useState(`form`),k=y.useState(`selectionMode`),te=y.useState(`autoHighlight`),ne=y.useState(`inputProps`),re=y.useState(`triggerProps`,!0),A=y.useState(`open`),ie=y.useState(`mounted`),j=y.useState(`selectedValue`),ae=y.useState(`id`),oe=y.useState(`inline`),M=y.useState(`modal`),ce=!!te,le=bn(y),N=f||w||o,ue=xn(),de=se(N,y.context.inputRef),fe=v||oe,me=!fe||M,he=Me(s??(fe?void 0:ae)),ge=v?C:u,[_e,ve]=U.useState(null),ye=U.useRef(!1),be=U.useRef(null);t(()=>{A||(be.current=null)},[A]);let xe=k===`none`&&!v,Se=Ge(e=>{let t=v||y.state.inline;t&&!y.state.hasInputValue&&y.context.setInputValue(``,F(Ke)),y.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:xe})}),we=v?l:h.getValidationProps(N,l);function Te(e){y.context.setIndices({activeIndex:null,selectedIndex:null,type:pe(e),event:e})}let Ee={...ge,open:A,disabled:N,readOnly:T,popupSide:le,listEmpty:ue},De=R(`input`,e,{state:Ee,ref:[r,y.context.inputRef,Se],props:[ne,re,{value:_e??b,"aria-readonly":T||void 0,"aria-required":S||void 0,"aria-labelledby":g,disabled:N,readOnly:T,required:k===`none`?S:void 0,form:D,...xe&&E&&{name:E},id:he,onFocus(){if(de(!0),!oe)return;let e=be.current;be.current=null,e!=null&&Object.hasOwn(y.context.valuesRef.current,e)&&y.context.setIndices({activeIndex:e})},onBlur(){p(!0),de(!1);let e=y.state.activeIndex;if(oe&&e!==null&&te!==`always`&&(be.current=e,y.context.setIndices({activeIndex:null})),m===`onBlur`){let e=k===`none`?b:j;h.commit(e)}},onCompositionStart(e){ke||(ye.current=!0,ve(e.currentTarget.value))},onCompositionEnd(e){ye.current=!1;let t=e.currentTarget.value;ve(null),y.context.setInputValue(t,F(O,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=ye.current||!r;function a(e){!T&&!N&&e&&i&&(y.setOpen(!0,F(O,t)),ce||Te(t))}if(ye.current){let n=e.currentTarget.value;ve(n),n===``&&!y.state.openOnInputClick&&!y.state.inputInsidePopup&&y.setOpen(!1,F(Tt,t));let r=n.trim(),i=ce&&r!==``;a(r),A&&y.state.activeIndex!==null&&!i&&Te(t);return}let o=F(O,t);if(y.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=F(Tt,t);s&&!y.state.inputInsidePopup&&(k===`single`&&y.context.setSelectedValue(null,c),y.state.openOnInputClick||y.setOpen(!1,c)),a(e.currentTarget.value.trim()),A&&y.state.activeIndex!==null&&!ce&&Te(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(N||T){T&&e.key===`Enter`&&A&&y.state.activeIndex!==null&&P(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=x===`rtl`;if(e.key===`Home`){P(e);let n=ee&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){P(e);let i=ee&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!ie&&e.key===`Escape`){let t=k===`multiple`&&Array.isArray(j)?j.length===0:j===null,n=F(Ce,e.nativeEvent),r=k===`multiple`?[]:null;y.context.setInputValue(``,n),y.context.setSelectedValue(r,n),t||y.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(_&&e.key===`Backspace`&&t.value===``&&Array.isArray(j)&&j.length>0){let t=_.current.length,n=t>0?t-1:j.length-1,r=j.filter((e,t)=>t!==n);Te(e.nativeEvent),y.context.setSelectedValue(r,F(Ke,e.nativeEvent))}else if(_&&e.key===Sn(x)[0]&&(t.selectionStart??0)===0&&j.length>0&&(e.preventDefault(),_.current[_.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&A&&t.value===``)P(e),y.state.activeIndex!==null&&Q(y,y.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&A){let t=y.state.activeIndex,n=e.nativeEvent;if(t===null){if(oe)return;y.setOpen(!1,F(Ke,n));return}P(e),Q(y,t,n)}}}},we],stateAttributesMapping:mn}),Oe=v?(0,Y.jsx)(n.Provider,{value:ot,children:De}):De;return(0,Y.jsxs)(U.Fragment,{children:[A&&me&&(0,Y.jsx)(yn,{ref:y.context.startDismissRef}),Oe]})});function Tn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=k(e.nativeEvent),a=Dt(i)?i:null;a&&!b(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||oe(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,F(Oe,e.nativeEvent))))}var En=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=rt(),s=G(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=bn(s),m=l,h=xn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return R(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Tn(e,s,m,e=>b(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:mn})}),Dn=U.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:o,style:s,...c}=e,{state:l,disabled:u,setTouched:f,validationMode:p,validation:m}=rt(),{labelId:g}=d(),v=G(),y=v.useState(`selectionMode`),x=nn(),S=v.useState(`readOnly`),C=v.useState(`required`),T=v.useState(`positionerElement`),E=v.useState(`listElement`),D=v.useState(`popupElementId`),ee=v.useState(`triggerProps`,!0),O=v.useState(`inputInsidePopup`),te=v.useState(`id`),ne=v.useState(`labelId`),re=v.useState(`open`),A=v.useState(`selectedValue`),ie=v.useState(`activeIndex`),j=v.useState(`selectedIndex`),ae=v.useState(`hasSelectedValue`),oe=q(),M=Be(),ce=u||x||a,le=xn(),N=bn(v),ue=U.useRef(null),fe=se(ce,ue);h({id:O?o:void 0});let pe=O?o??te:o,me=Fe(g,ne),he;re&&O?he=D??J(te):re&&(he=E?.id);let ge=U.useRef(``);function _e(e){ge.current=e.pointerType}let{reference:ve}=Wt(v.interactions,{enabled:!re&&!S&&!x&&y===`single`,listRef:v.context.labelsRef,activeIndex:ie,selectedIndex:j,onMatch(e){let t=v.context.valuesRef.current[e];t!==void 0&&v.context.setSelectedValue(t,F(Ke))}}),{reference:ye}=Ht(v.interactions,{enabled:!x,event:`mousedown`,stickIfOpen:!1}),{buttonRef:be,getButtonProps:xe}=at({native:i,disabled:ce}),Se={...l,readOnly:S,open:re,disabled:ce,popupSide:N,listEmpty:le,placeholder:y!==`none`&&!ae},Ce=v.useStateSetter(`triggerElement`);return R(`button`,e,{ref:[t,be,ue,Ce],state:Se,props:[ee,ye,ve,{id:pe,tabIndex:O?0:-1,role:O?`combobox`:void 0,"aria-expanded":re,"aria-haspopup":O?`dialog`:`listbox`,"aria-controls":he,"aria-required":O&&C||void 0,"aria-readonly":O&&S||void 0,"aria-labelledby":me,onPointerDown:_e,onPointerEnter:_e,onFocus(){fe(!0),ce||M.start(0,v.context.forceMount)},onBlur(e){if(!b(T,e.relatedTarget)&&(f(!0),fe(!1),p===`onBlur`)){let e=y===`none`?oe:A;m.commit(e)}},onMouseDown(e){if(ce||(O||v.interactions.set(`anchorElement`,e.currentTarget),v.context.forceMount(),ge.current!==`touch`&&(v.context.inputRef.current?.focus(),O||e.preventDefault()),re))return;let t=Et(e.currentTarget);function n(e){let t=v.state.triggerElement;if(!t)return;let n=k(e),r=v.state.positionerElement,i=v.state.listElement;b(t,n)||b(r,n)||b(i,n)||w(e,t)||v.setOpen(!1,F(_,e))}O&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(P(e),v.setOpen(!0,F(de,e.nativeEvent)),v.context.inputRef.current?.focus())}},m.getValidationProps(ce,c),xe],stateAttributesMapping:mn})}),On=U.createContext(null);function kn(e){let{children:t}=e,{filteredItems:n}=K(),r=U.useContext(On)||n;return(0,Y.jsx)(U.Fragment,{children:r.map(t)})}var An=U.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,l=G(),u=!!vn(!0),{filteredItems:d,hasItems:f}=K(),p=l.useState(`selectionMode`),m=l.useState(`grid`),h=l.useState(`readOnly`),g=l.useState(`listProps`),_=l.useState(`virtualized`),v=l.useState(`forceMounted`),y=p===`multiple`,b=d.length===0,x=l.useStateSetter(`positionerElement`),S=l.useStateSetter(`listElement`),C=U.useMemo(()=>typeof o==`function`?n||=(0,Y.jsx)(kn,{children:o}):o,[o]),w={empty:b},T=l.useState(`defaultPopupId`),E=R(`div`,e,{state:w,ref:[t,S,u?null:x],props:[g,{children:C,tabIndex:-1,id:T,role:m?`grid`:`listbox`,"aria-multiselectable":y?`true`:void 0,"aria-readonly":!m&&h?!0:void 0,onKeyDown(e){if(!(l.state.disabled||l.state.readOnly)&&e.key===`Enter`){let t=l.state.activeIndex;if(t==null)return;P(e),Q(l,t,e.nativeEvent)}}},s]});if(_)return E;let D=f&&!v?void 0:l.context.labelsRef;return(0,Y.jsx)(c,{elementsRef:l.context.listRef,labelsRef:D,children:E})}),jn=U.createContext(void 0);function Mn(){let e=U.useContext(jn);if(e===void 0)throw Error(fe(20));return e}var $=U.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=G(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,Y.jsx)(jn.Provider,{value:n,children:(0,Y.jsx)(ze,{ref:t,...r})}):null}),Nn=U.forwardRef(function(e,n){let r=G(),i=Mn(),a=r.useState(`modal`),o=r.useState(`openMethod`),s=r.useState(`positionerElement`),c=r.useState(`triggerElement`),l=r.useState(`inputElement`),u=r.useState(`inputGroupElement`),d=r.useState(`inputInsidePopup`),f=xn(),{element:p,positioning:m,open:h,mounted:g}=Ot(r,e,{forwardedRef:n,keepMounted:i,positioning:{anchor:e.anchor??(d?c:u??l),collisionAvoidance:e.collisionAvoidance??be,lazyFlip:!0},state:{empty:f}});return ht(h&&a,o===`touch`,s,c),t(()=>{r.set(`popupSide`,m.side)},[r,m.side]),(0,Y.jsxs)(_n.Provider,{value:m,children:[g&&a&&(0,Y.jsx)(yt,{inert:jt(!h),cutout:u??l??c}),p]})}),Pn=U.forwardRef(function(e,n){let{render:r,className:i,style:a,initialFocus:o,finalFocus:s,...c}=e,l=G(),u=vn(),d=l.useState(`mounted`),f=l.useState(`open`),p=l.useState(`openMethod`),m=l.useState(`instantType`),h=l.useState(`popupProps`),g=l.useState(`transitionStatus`),_=l.useState(`inputInsidePopup`),y=l.useState(`inputElement`),x=l.useState(`modal`),S=l.useState(`id`),C=xn(),w=c.id??(_?J(S):void 0);t(()=>(l.set(`popupElementId`,l.context.popupRef.current?.id||w),()=>{l.set(`popupElementId`,void 0)}),[l,w]),_e({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}});let T={open:f,side:u.side,align:u.align,anchorHidden:u.anchorHidden,transitionStatus:g,empty:C,instant:m},E=R(`div`,e,{state:T,ref:[n,l.context.popupRef,l.useStateSetter(`popupElement`)],props:[h,{id:w,role:_?`dialog`:`presentation`,onFocus(e){let t=k(e.nativeEvent);p!==`touch`&&(b(l.state.listElement,t)||t===e.currentTarget)&&l.context.inputRef.current?.focus()}},nt(g),c],stateAttributesMapping:v}),D=o===void 0?_?e=>e===`touch`?l.context.popupRef.current:y:!1:o,ee=s??(_?void 0:!1),O=!_||x;return(0,Y.jsx)(Pt,{store:l.interactions,disabled:!d,modal:O,openInteractionType:p,initialFocus:D,returnFocus:ee,getInsideElements:()=>[l.context.startDismissRef.current,l.context.endDismissRef.current],children:(0,Y.jsxs)(U.Fragment,{children:[E,O&&(0,Y.jsx)(yn,{ref:l.context.endDismissRef})]})})}),Fn=U.createContext(void 0),In=U.createContext(!1);function Ln(){return U.useContext(In)}var Rn=x(a(),1);function zn(e){let{componentProps:n,forwardedRef:r,virtualized:i,indexFromFilter:a}=e,{render:o,className:s,style:c,value:l=null,index:u,disabled:d=!1,nativeButton:f=!1,...p}=n,m=N({guess:!0,index:u}),h=G(),g=Ln(),_=tn(),{props:v,id:y,selectionMode:b,disabled:x,readOnly:S,isItemEqualToValue:C}=h.useState(`itemRoot`),w=x||d,T=b!==`none`,E=u??a??m.index,D=E!==-1,ee=h.useState(`isActive`,E),O=h.useState(`isSelected`,l),k=U.useRef(null),te=y!=null&&D?`${y}-${E}`:void 0,ne=!!O&&T;t(()=>{if(!D||!i&&u==null)return;let e=h.context.listRef.current;return e[E]=k.current,()=>{delete e[E]}},[D,i,E,u,h]),t(()=>{if(!D||_)return;let e=h.context.valuesRef.current;return e[E]=l,()=>{delete e[E]}},[D,_,E,l,h]),t(()=>{if(!D||_)return;let e=h.state.selectedValue,t=h.state.selectedIndex;h.state.selectionMode===`multiple`&&Array.isArray(e)?t=L(E,l,h.context.valuesRef.current,e,C,t):ut(l,e,C)&&(t=E),h.set(`selectedIndex`,t)},[D,_,h,E,l,C]);let{getButtonProps:re,buttonRef:A}=at({disabled:w,focusableWhenDisabled:!0,native:f,composite:!0}),ie={disabled:w,selected:ne,highlighted:ee};function j(e){function t(){h.context.handleSelection(e,l)}h.state.submitOnItemClick?(Rn.flushSync(t),h.context.requestSubmit()):t()}let ae={id:te,role:g?`gridcell`:`option`,"aria-selected":T?ne:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(h.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){w||S||j(e.nativeEvent)},onMouseUp(e){let t=h.context.pointerDownItemRef.current===e.currentTarget;h.context.pointerDownItemRef.current=null,w||S||e.button!==0||t||!ee||j(e.nativeEvent)}},oe=R(`div`,n,{ref:[A,r,m.ref,k],state:ie,props:[v,ae,p,re]});return(0,Y.jsx)(Fn.Provider,{value:ne,children:oe})}function Bn(e){let{componentProps:t,forwardedRef:n}=e,r=G().useState(`isItemEqualToValue`),{flatFilteredValues:i}=K(),a=t.value??null,o=We(i,a,r);return(0,Y.jsx)(zn,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Vn=U.memo(U.forwardRef(function(e,t){let n=G().useState(`virtualized`);return n&&e.index==null?(0,Y.jsx)(Bn,{componentProps:e,forwardedRef:t}):(0,Y.jsx)(zn,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Hn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=o.useState(`hasSelectionChips`),l=U.useRef([]),u=R(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:dt,{onMouseDown(e){Tn(e,o,o.state.disabled)}},a]});return(0,Y.jsx)(hn.Provider,{value:l,children:(0,Y.jsx)(c,{elementsRef:l,children:u})})}),Un=U.createContext(void 0);function Wn(){let e=U.useContext(Un);if(e===void 0)throw Error(fe(17));return e}var Gn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=gn(),c=Pe(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=N();function m(e){let t=p,[n,r]=Sn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=Cn(p,d.length),P(e),Rn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Ae,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),F(Ke,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(P(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(P(e),Rn.flushSync(()=>{o.setOpen(!0,F(de,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=R(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,Y.jsx)(Un.Provider,{value:p,children:h})}),Kn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=G(),l=Wn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=at({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function v(e){let t=e.nativeEvent,n=F(T,t),r=c.state.activeIndex;if(r!=null){let e=We(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:pe(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return R(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){v(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||v(e).isPropagationAllowed||P(e)}},s,g]})}),qn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=K(),c=G(),l=Jt(),u=s.length===0?a:null;return R(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Jn={...s,...re},Yn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=rt(),d=G(),f=d.useState(`selectionMode`),p=d.useState(`disabled`),m=d.useState(`readOnly`),h=d.useState(`open`),g=d.useState(`selectedValue`),_=d.useState(`hasSelectionChips`),v=q(),y=!1;y=f===`none`?v!==``:f===`single`?g!=null:_;let b=l||p||i,{buttonRef:x,getButtonProps:S}=at({native:a,disabled:b}),{mounted:C,transitionStatus:w,setMounted:T}=u(y),E={disabled:b,visible:y,open:h,transitionStatus:w};_e({open:y,ref:d.context.clearRef,onComplete(){y||T(!1)}});let D=R(`button`,e,{state:E,ref:[t,x,d.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||m)return;let t=pe(e);d.context.setInputValue(``,F(ne,e.nativeEvent)),f===`none`?d.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(d.context.setSelectedValue(Array.isArray(g)?[]:null,F(ne,e.nativeEvent)),d.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),d.context.inputRef.current?.focus()}},c,S],stateAttributesMapping:Jn});return o||C?D:null}),Xn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Zn({autoHighlight:e=!0,...t}){return(0,Y.jsx)(y,{children:(0,Y.jsx)(fn,{autoHighlight:e,...t})})}var Qn=pn;function $n({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:a,className:o,style:s,ref:c,...l}){let u=S(Xn,{clear:r,open:a});return(0,Y.jsx)(En,{className:At(`ui-combobox`,o),style:s,render:(0,Y.jsx)(Le,{size:e,leading:t,trailing:(0,Y.jsxs)(Y.Fragment,{children:[n&&(0,Y.jsx)(Yn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,Y.jsx)(I,{icon:Lt,size:B[e]})}),(0,Y.jsx)(Dn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${i}`,"aria-label":u.open,children:(0,Y.jsx)(I,{icon:ie,size:B[e]})})]})}),children:(0,Y.jsx)(wn,{ref:De(c),className:`ui-field-box__control`,...l})})}function er({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=De(i);return(0,Y.jsx)(En,{className:At(`ui-combobox-chips`,n),style:r,render:(0,Y.jsx)(Le,{size:`large`}),children:(0,Y.jsx)(Hn,{className:`ui-combobox-chips__row`,children:(0,Y.jsx)(pn,{children:n=>(0,Y.jsxs)(Y.Fragment,{children:[e(n),(0,Y.jsx)(wn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function tr({removeLabel:e,className:t,children:n,...r}){let a=S(Xn,{remove:e});return(0,Y.jsxs)(Gn,{className:At(`ui-combobox-chip ui-holder`,t),...r,children:[(0,Y.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,Y.jsx)(Kn,{className:`ui-combobox-chip__remove ui-hover-fade ${i}`,"aria-label":a.remove,children:(0,Y.jsx)(I,{icon:Lt,size:12})})]})}function nr({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,Y.jsxs)(Dn,{ref:De(i),className:ge(e,n),...a,children:[t,(0,Y.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,Y.jsx)(I,{icon:ie,className:`ui-field-trigger__icon`})]})}function rr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:s,children:c,...l}){let u=S(Xn),[d,f]=wt();return(0,Y.jsx)($,{container:D(o),children:(0,Y.jsx)(Nn,{ref:f,className:At(`ui-option-positioner`,d),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,Y.jsxs)(Pn,{className:g(s),...l,children:[r!==void 0&&(0,Y.jsx)(Le,{className:`ui-combobox-search`,leading:(0,Y.jsx)(I,{icon:he}),children:(0,Y.jsx)(wn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,Y.jsx)(qn,{className:`ui-combobox-empty`,children:i??u.empty}),(0,Y.jsx)(z,{children:(0,Y.jsx)(An,{className:`ui-option-list`,children:c})}),a!==void 0&&(0,Y.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function ir({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,Y.jsx)(Vn,{className:ye(r),...a,children:(0,Y.jsx)(l,{icon:e,tag:t,description:n,text:f(i),label:i})})}var ar={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},or=mt({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,empty:`空`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,empty:`空`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,empty:`Empty`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function sr(){let t=tt(or),n=t.cities,r=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}],[i,a]=(0,U.useState)(r.slice(0,2));return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(kt,{title:t.typing,note:t.typingNote,code:{ja:`import {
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
</Combobox>`},children:[(0,Y.jsx)(_t,{label:t.empty,children:(0,Y.jsxs)(Zn,{items:n,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city,placeholder:t.enterCity}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(_t,{label:t.chosen,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[4],children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(_t,{label:t.disabled,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[9],disabled:!0,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})})]}),(0,Y.jsx)(kt,{title:t.inside,note:t.insideNote,code:{ja:`import { Plus, User } from "lucide-react";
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
</Combobox>`},children:(0,Y.jsxs)(Zn,{items:r,defaultValue:r[2],children:[(0,Y.jsx)(nr,{className:`pv-combobox`,"aria-label":t.owner,children:(0,Y.jsx)(Qn,{placeholder:t.chooseOwner})}),(0,Y.jsx)(rr,{search:t.byName,empty:t.none,foot:(0,Y.jsx)(le,{tone:`plain`,size:`small`,leading:(0,Y.jsx)(I,{icon:e}),className:`pv-combobox__add`,children:t.invite}),children:e=>(0,Y.jsx)(ir,{value:e,icon:Gt,description:e.team,children:e.label},e.value)})]})}),(0,Y.jsx)(kt,{title:t.scene,note:t.sceneNote,code:{ja:`import { User } from "lucide-react";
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
</div>`},children:(0,Y.jsxs)(`div`,{className:`pv-combobox-scene`,children:[(0,Y.jsxs)(Zn,{multiple:!0,items:r,value:i,onValueChange:a,children:[(0,Y.jsx)(er,{"aria-label":t.guests,placeholder:t.addGuest,children:e=>e.map(e=>(0,Y.jsx)(tr,{children:e.label},e.value))}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,icon:Gt,description:e.team,children:e.label},e.value)})]}),(0,Y.jsx)(`p`,{children:t.sendTo(i.length)})]})})]})}export{sr as default,ar as meta};