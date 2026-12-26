import{t as e}from"./plus-BAcIxRZb.js";import{$a as t,$o as n,$s as r,Aa as i,Ac as a,An as o,Ao as s,As as c,Ba as l,Bo as u,Bs as d,Ca as f,Cs as p,Da as m,Dn as h,Do as g,Ec as _,En as v,Eo as y,Es as b,Fi as x,Fn as ee,Gi as te,Go as S,Gs as C,Ha as w,Ho as T,Hs as E,In as ne,Is as re,Ja as ie,Js as ae,Ks as D,Ln as oe,Ls as se,Mc as O,Nc as ce,Nn as le,Ns as ue,On as de,Oo as fe,Os as k,Po as A,Qa as pe,Qo as j,Ra as me,Rs as M,Sa as he,So as ge,Tn as _e,Uo as ve,Us as ye,Va as be,Vs as xe,Wo as Se,Xa as Ce,Xs as we,Ya as Te,Yo as Ee,Yr as De,Za as Oe,Zr as ke,Zs as Ae,_a as je,_i as Me,_t as Ne,ao as Pe,at as Fe,ba as Ie,bi as Le,bo as Re,cc as ze,co as Be,cs as Ve,ct as He,dc as Ue,do as We,dt as Ge,ec as N,eo as Ke,fo as qe,ft as Je,ga as P,gi as F,go as Ye,gt as Xe,hc as Ze,hi as Qe,ho as $e,ht as et,ic as tt,io as nt,jc as rt,jo as it,ka as at,kn as ot,ko as st,ks as ct,lc as lt,lo as ut,lt as dt,ma as ft,mi as pt,mo as mt,mt as ht,no as gt,o as _t,oc as vt,ot as yt,pa as bt,pi as xt,po as St,pt as Ct,qo as I,qs as L,rc as R,ro as wt,s as Tt,sc as Et,st as Dt,to as Ot,ts as kt,uc as At,uo as jt,ur as Mt,ut as Nt,va as Pt,vi as Ft,vo as It,wa as Lt,wn as Rt,ws as z,xa as B,xo as zt,xs as Bt,ya as Vt,yi as Ht,zo as Ut,zs as Wt}from"./index-CqoUvLsX.js";var V={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};V.node;var Gt=a(V),H=new Map;function Kt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${Mt(t)}|${JSON.stringify(r)}`,a=H.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=ot(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=ot(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=ot(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return H.set(i,s),s}var U=ce(O(),1),qt=`⁠`;function W(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Jt(e=!0){let t=kt(),n=U.useRef(null);return U.useEffect(()=>{if(!e||ye)return;let r=n.current;if(r==null)return;let i=W(r);if(i==null)return;let a=i.data,o=`${a}${qt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function Yt(e,t,n,r,i,a,o,s,c,l=2){let u=nt(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return Pe(n.current,u)?void 0:u}var Xt=U.createContext(void 0),Zt=U.createContext(void 0),Qt=U.createContext(!1),$t=U.createContext(``),en=U.createContext(!1);function G(){let e=U.useContext(Xt);if(!e)throw Error(C(22));return e}function K(){let e=U.useContext(Zt);if(!e)throw Error(C(24));return e}function q(){return U.useContext($t)}function tn(){return U.useContext(Qt)}function nn(){return U.useContext(en)}var rn={...He,items:e=>e.items,hasNullItemLabel:(e,t)=>t?_e(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>dt(t,e,n)):dt(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>ge.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},an=class extends Dt{interactions=on(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function on(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function J(e){return e==null?void 0:`${e}-popup`}function sn(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function cn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var ln=Kt;function un(e,t,n){let r=e.get(t);if(r!==void 0||n===Nt)return r;for(let[r,i]of e)if(dt(r,t,n))return i}var Y=r();function dn(e){let{id:t,onOpenChangeComplete:r,defaultSelectedValue:i=null,selectedValue:a,onSelectedValueChange:s,defaultInputValue:c,inputValue:l,open:d,defaultOpen:f=!1,selectionMode:p,name:m,form:h,disabled:g=!1,readOnly:_=!1,required:b=!1,inputRef:x,grid:S=!1,items:w,filteredItems:E,filter:ne,filterQuery:ie,openOnInputClick:O=!0,autoHighlight:ce=!1,keepHighlight:le=!1,highlightItemOnHover:ue=!0,loopFocus:de=!0,itemToStringLabel:fe,itemToStringValue:k,isItemEqualToValue:A=Nt,virtualized:me=!1,inline:he=!1,fillInputOnItemPress:ge=!0,modal:_e=!1,limit:ye=-1,autoComplete:be=`list`,formAutoComplete:xe,locale:Ce,submitOnItemClick:we=!1}=e,{clearErrors:Te}=bt(),{setDirty:De,validityData:Oe,setFilled:ke,name:Me,disabled:Pe,setTouched:Fe,setFocused:Ie,validationMode:Le,validation:Ve,setValidityData:He}=Lt(),Ue=pe(),N=Vt({id:t}),Ke=ln({locale:Ce}),P=Array.isArray(w)?null:w;if(P&&typeof P.label!=`function`)throw Error(C(100));let F=P?P.data:w,Ye=P?.value,Ze=Ye?void 0:F,Qe=U.useMemo(()=>{if(!E||!Ye)return;let e=Rt(E),t=e.map(Ye),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return un(n,r,i)}}},[E,Ye]),$e=U.useMemo(()=>P?e=>P.label(e,A,e=>{let t=Qe?.findItem(e,A);return t==null?ot(e,fe):P.itemLabel(t)}):fe,[P,fe,Qe,A]),et=U.useMemo(()=>P?Object.assign(e=>P.itemLabel(e),{selected:e=>ot(e,$e)}):fe,[P,$e,fe]);function nt(e){return ot(e,$e)}let[rt,it]=U.useState(!1),[at,st]=U.useState(null),ct=U.useRef(at),pt=U.useRef([]),_t=U.useRef([]),xt=U.useRef(null),R=U.useRef(null),Tt=U.useRef(null),Dt=U.useRef(null),Ot=U.useRef(null),kt=U.useRef(null),jt=U.useRef(!1),Mt=U.useRef(null),Ft=U.useRef(null),It=U.useRef(null),z=At(()=>({index:-1,query:null})).current,B=U.useRef(null),Bt=U.useRef([]),Ht=U.useRef(null),V=Pe||g,Gt=Me??m,H=p===`multiple`,Kt=p===`single`,qt=l!==void 0||c!==void 0,W=F!==void 0,Jt=E!==void 0,G=W||Jt,K;K=ce===`always`?`always`:ce?`input-change`:!1;let[q,tn]=je({controlled:a,default:H?i??vt:i,name:`Combobox`,state:`selectedValue`}),nn=U.useMemo(()=>ne===null?()=>!0:ne===void 0?sn(Ke,et):ne,[ne,Ke,et]),on=At(()=>qt?c??``:Kt?nt(q):``).current,[J,dn]=je({controlled:l,default:on,name:`Combobox`,state:`inputValue`}),fn={id:N,selectedValue:q,items:Ze,inline:he,selectionMode:p,name:Gt,form:h,disabled:V,readOnly:_,required:b,grid:S,virtualized:me,openOnInputClick:O,itemToStringLabel:$e,modal:_e,autoHighlight:K,isItemEqualToValue:A,submitOnItemClick:we,hasInputValue:qt},pn=At(()=>({target:xt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=mt({open:d,defaultOpen:f,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:r,actionsRef:e.actionsRef},(e,t)=>new an({...Re(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Et,id:N,selectionMode:p,disabled:V,readOnly:_,isItemEqualToValue:A},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:p===`none`,instantType:void 0,adaptiveOrigin:void 0},{...zt(),handleUnmount:ze,setInputValue:ze,setSelectedValue:ze,setIndices:ze,handleSelection:ze,forceMount:ze,requestSubmit:ze,listRef:pt,labelsRef:_t,popupRef:xt,emptyRef:kt,inputRef:R,startDismissRef:Dt,endDismissRef:Ot,chipsContainerRef:Mt,clearRef:Ft,valuesRef:Bt,pointerDownItemRef:Ht,selectionEventRef:It},rn),pn),hn=v(F),gn=!Z&&at!==null?at:String(J).trim(),_n=Kt?nt(q):``,vn=Kt&&!rt&&gn!==``&&cn(Ke,_n,gn),yn=ie??gn,bn=vn?``:yn,xn=W&&Jt&&vn&&(!P||P.hasValue(q,A)),Sn=U.useMemo(()=>F?Rt(F):vt,[F]),Cn=U.useMemo(()=>{if(E&&!xn)return E;if(!F)return vt;if(hn){let e=F,t=[],n=0;for(let r of e){if(ye>-1&&n>=ye)break;let e=ye>-1?ye-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;nn(t,bn,et)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return ye>-1?Sn.slice(0,ye):Sn;let e=[];for(let t of Sn){if(ye>-1&&e.length>=ye)break;nn(t,bn,et)&&e.push(t)}return e},[E,xn,F,hn,bn,ye,nn,et,Sn]),Q=U.useMemo(()=>{if(Qe&&Cn===E)return Qe.values;let e=Rt(Cn);return Ye?e.map(e=>Ye(e)):e},[Cn,E,Qe,Ye]);Ne(()=>{he&&Z&&W&&p!==`none`&&X.set(`selectedIndex`,Je(Q,q,A,H))});let wn=p===`none`?J:q,Tn=U.useMemo(()=>p===`none`?wn:Array.isArray(q)?q.map(e=>o(e,k)):o(q,k),[wn,k,p,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!qt&&!Nn,In=Fn&&!rt,Ln=G&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&J===_n,zn=We(An),{openMethod:Bn,triggerProps:Vn}=gt(Z),Hn=L(()=>Tn);ft(Nn?zn:R,N,wn,Hn,!V,m);let Un=L(()=>{F?_t.current=Q.map(nt):X.set(`forceMounted`,!0)});function Wn(t,r,i,a){if(r===-1&&z.index===-1)return;z.value=t,z.index=r,i!==void 0&&(z.pointer=i===Ee,z.query=r===-1||i===`none`?null:Ln,z.selection=q);let o=a&&i?i:I,s=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,n(o,a,{index:r})),s?.(t)}let Gn=L(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Bt.current[n],n??-1,e.type||`none`,e.event)}),Kn=L((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(jt.current=n.reason===u,n.reason===`input-change`){Z&&at!==null&&st(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&it(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=xt.current;for(let t of ae(n.firstElementChild??n)){if(!Ae(t)||(e?!M(e,t):t.getAttribute(`role`)===`dialog`))break;if(te(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=L(e=>{let t=!e&&Nn&&!$&&J!==``&&(String(J).trim()===at||J===_n);!e&&(t||J===``||Rn)&&it(!1),st(null),t&&Kn(``,j(u))}),Jn=L((t,n)=>{if(n.reason===`escape-key`&&W&&Q.length===0&&!kt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&at!==null&&qn(n.reason===Ut),!t&&rt&&(Kt?($||st(gn),gn===``&&it(!1)):H&&($||st(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,j(u,n.event,void 0,{isItemPress:n.reason===ve})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Fe(!0),Ie(!1),Le===`onBlur`))){let e=p===`none`?J:q;Ve.commit(e)}}),Yn=L((e,t)=>{s?.(e,t),t.isCanceled||(tn(e),(p===`none`&&xt.current&&ge||Kt&&!X.state.inputInsidePopup)&&Kn(nt(e),j(t.reason,t.event)))}),Xn=L((e,t)=>{let n=Wt(e),r=It.current??e;It.current=null;let i=j(ve,r),a=se(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(H){let e=Array.isArray(q)?q:[],n=Xe(e,t,A),r=n?ht(e,t,A):[...e,t];if(Yn(r,i),i.isCanceled||!(R.current&&R.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,j(u,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=L(()=>{let e=Tt.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=L(()=>{if(it(!1),st(null),Gn(p===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||H&&!jt.current){let e=Kt&&!X.state.inputInsidePopup?nt(q):``;R.current&&R.current.value!==e&&Kn(e,j(e===``?u:I))}}),$n=U.useMemo(()=>$&&On?{current:se(On,`[role="dialog"]`)}:xt,[$,On]);D(()=>{pn.target=$n},[pn,$n]),D(function(){let e=ct.current!==null&&at===null;if(ct.current=at,Z&&(!e||!W)||(Z||(Ht.current=null),p===`none`))return;let t=W?Q:Bt.current;Gn({selectedIndex:Je(t,q,A,H)})},[Z,at,q,p,H,W,Q,A,Gn]),D(()=>{F&&(Bt.current=Q,pt.current.length=Q.length)},[F,Q]),D(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=L(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=G?Q:Bt.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=R.current;!K||String(J).trim()===``||$&&K!==`always`&&(!t||re(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!G)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(J).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||R.current&&R.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=G?Q:Bt.current,i=Ge(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?Je(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,I);return}let r=e[n],i=z.value,a=dt(r,i,A);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=Ge(Q,i,A);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,I),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,I)});D(er,[En,K,er,z,Ln,G,Q,$,Z,$n,X,J]),D(()=>{ke(p===`none`?String(J)!==``:H?Array.isArray(q)&&q.length>0:q!=null)},[ke,p,J,q,H]),U.useEffect(()=>{W&&K&&Q.length===0&&Gn({activeIndex:null})},[W,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(on)&&!Rn&&it(!0)}function nr(){Z&&at!==null&&qn(!1)}let rr=!1;function ir(){!rr&&J!==_n&&(rr=!0,Kn(_n,j(I)))}function ar(){p!==`none`&&(Te(Gt),De(Ct(q,Oe.initialValue,A)),Ve.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){p===`none`&&(Te(Gt),De(J!==Oe.initialValue),Ve.change(J))}wt(gn,tr),wt(Z,nr),wt(q,ar),wt(_n,or),wt(F,or),wt(J,sr);let cr=S?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=U.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=_?`none`:be),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,be,_]),pr=qe(X.interactions,{enabled:!V&&O,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:T}),mr=y(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Wt(e);return!M(An,t)&&!M(Ft.current,t)&&!M(Mt.current,t)&&!M(Mn,t)}}),hr=oe(X.interactions,{enabled:!V,id:N,listRef:pt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:de,allowEscape:de&&!K,focusItemOnOpen:rt||p===`none`&&!K?!1:`auto`,focusItemOnHover:ue,resetOnPointerLeave:!le,orientation:S?`horizontal`:void 0,rtl:Ue===`rtl`,disabledIndices:vt,grid:S?Yt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(H?!Ct(q,r,A):dt(q,r,A)))||Gn({activeIndex:e,type:n&&!t?Se:ee(t),event:t?.nativeEvent})}}),gr=U.useMemo(()=>tt(hr.reference,{onKeyDown(e){S&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,S,X]),_r=U.useMemo(()=>tt(St,mr.floating),[mr.floating]),vr=U.useMemo(()=>tt(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=U.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Et,id:N,selectionMode:p,disabled:V,readOnly:_,isItemEqualToValue:A}},[hr.item,N,p,V,_,A]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Ne(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};D(()=>{X.update({...xr,inputOwnsFormValue:p===`none`&&(he||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=lt(x,Ve.inputRef,Tt),Cr=U.useMemo(()=>({hasItems:W,filteredItems:Cn,flatFilteredValues:Q}),[W,Cn,Q]),wr=U.useMemo(()=>Array.isArray(wn)?``:o(wn,k),[wn,k]),Tr=H&&Array.isArray(q)&&q.length>0,Er=!H&&!(p===`none`&&Pn),Dr=Er?Gt:void 0,Or=U.useMemo(()=>!H||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=o(e,k);return(0,Y.jsx)(`input`,{type:`hidden`,form:h,name:Gt,value:t,disabled:V},t)}),[H,q,h,Gt,k,V]),kr=(0,Y.jsxs)(U.Fragment,{children:[e.children,(0,Y.jsx)(`input`,{...Ve.getValidationProps(V,{onFocus(){Nn?An?.focus():(R.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||_)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=j(I,e.nativeEvent),i=()=>Bt.current.findIndex(e=>o(e,k).toLowerCase()===n||nt(e).toLowerCase()===n);function a(){if(p===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Bt.current.findIndex((e,t)=>{let r=_t.current[t];return r!=null&&r.toLowerCase()===n}));let a=Bt.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),F&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:N&&Dr==null?`${N}-hidden-input`:void 0,form:h,name:Dr,type:yt(He!==ze,Gt,xe,b,x),autoComplete:xe,disabled:V,required:b&&!Tr,readOnly:_,value:wr,ref:Sr,style:Dr?Be:ut,onInvalid:Pt,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,Y.jsx)(Xt.Provider,{value:X,children:(0,Y.jsx)(Qt.Provider,{value:W,children:(0,Y.jsx)(Zt.Provider,{value:Cr,children:(0,Y.jsx)($t.Provider,{value:J,children:(0,Y.jsx)(en.Provider,{value:V,children:kr})})})})})}function fn(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,Y.jsx)(dn,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function pn(e){let{children:t,placeholder:n}=e,r=G(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?h(a,o,i):de(a,o,i)),(0,Y.jsx)(U.Fragment,{children:d})}var X=`data-popup-side`,Z=`data-list-empty`,mn={...ct,...i,popupSide:e=>e?{[X]:e}:null,listEmpty:e=>e?{[Z]:``}:null},hn=U.createContext(void 0);function gn(){return U.useContext(hn)}var _n=U.createContext(void 0);function vn(e){let t=U.useContext(_n);if(t===void 0&&!e)throw Error(C(21));return t}var yn=U.forwardRef(function(e,t){let n=G(),{buttonRef:r,getButtonProps:i}=z({native:!1}),a=lt(t,r);function o(e){n.setOpen(!1,j(it,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,Y.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:Be})});function bn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function xn(){return K().filteredItems.length===0}function Sn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function Cn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Q(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var wn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:a,style:o,...s}=e,{state:c,disabled:l,setTouched:d,validationMode:p,validation:m}=Lt(),{labelId:h}=Ie(),_=gn(),v=!!vn(!0),y=G(),b=q(),x=pe(),te=y.useState(`required`),S=nn(),C=y.useState(`readOnly`),w=y.useState(`name`),T=y.useState(`form`),ne=y.useState(`selectionMode`),re=y.useState(`autoHighlight`),ie=y.useState(`inputProps`),ae=y.useState(`triggerProps`,!0),oe=y.useState(`open`),se=y.useState(`mounted`),O=y.useState(`selectedValue`),ce=y.useState(`id`),le=y.useState(`inline`),ue=y.useState(`modal`),de=!!re,fe=bn(y),k=l||S||i,me=xn(),M=B(k,y.context.inputRef),ge=v||le,_e=!ge||ue,ve=jt(a??(ge?void 0:ce)),ye=v?at:c,[be,Se]=U.useState(null),Ce=U.useRef(!1),we=U.useRef(null);D(()=>{oe||(we.current=null)},[oe]);let Te=ne===`none`&&!v,Ee=L(e=>{let t=v||y.state.inline;t&&!y.state.hasInputValue&&y.context.setInputValue(``,j(I)),y.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Te})}),De=v?s:m.getValidationProps(k,s);function Oe(e){y.context.setIndices({activeIndex:null,selectedIndex:null,type:ee(e),event:e})}let ke={...ye,open:oe,disabled:k,readOnly:C,popupSide:fe,listEmpty:me},Ae=R(`input`,e,{state:ke,ref:[t,y.context.inputRef,Ee],props:[ie,ae,{value:be??b,"aria-readonly":C||void 0,"aria-required":te||void 0,"aria-labelledby":h,disabled:k,readOnly:C,required:ne===`none`?te:void 0,form:T,...Te&&w&&{name:w},id:ve,onFocus(){if(M(!0),!le)return;let e=we.current;we.current=null,e!=null&&Object.hasOwn(y.context.valuesRef.current,e)&&y.context.setIndices({activeIndex:e})},onBlur(){d(!0),M(!1);let e=y.state.activeIndex;if(le&&e!==null&&re!==`always`&&(we.current=e,y.context.setIndices({activeIndex:null})),p===`onBlur`){let e=ne===`none`?b:O;m.commit(e)}},onCompositionStart(e){E||(Ce.current=!0,Se(e.currentTarget.value))},onCompositionEnd(e){Ce.current=!1;let t=e.currentTarget.value;Se(null),y.context.setInputValue(t,j(Ut,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=Ce.current||!r;function a(e){!C&&!k&&e&&i&&(y.setOpen(!0,j(Ut,t)),de||Oe(t))}if(Ce.current){let n=e.currentTarget.value;Se(n),n===``&&!y.state.openOnInputClick&&!y.state.inputInsidePopup&&y.setOpen(!1,j(u,t));let r=n.trim(),i=de&&r!==``;a(r),oe&&y.state.activeIndex!==null&&!i&&Oe(t);return}let o=j(Ut,t);if(y.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=j(u,t);s&&!y.state.inputInsidePopup&&(ne===`single`&&y.context.setSelectedValue(null,c),y.state.openOnInputClick||y.setOpen(!1,c)),a(e.currentTarget.value.trim()),oe&&y.state.activeIndex!==null&&!de&&Oe(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(k||C){C&&e.key===`Enter`&&oe&&y.state.activeIndex!==null&&g(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=x===`rtl`;if(e.key===`Home`){g(e);let n=xe&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){g(e);let i=xe&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!se&&e.key===`Escape`){let t=ne===`multiple`&&Array.isArray(O)?O.length===0:O===null,n=j(A,e.nativeEvent),r=ne===`multiple`?[]:null;y.context.setInputValue(``,n),y.context.setSelectedValue(r,n),t||y.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(_&&e.key===`Backspace`&&t.value===``&&Array.isArray(O)&&O.length>0){let t=_.current.length,n=t>0?t-1:O.length-1,r=O.filter((e,t)=>t!==n);Oe(e.nativeEvent),y.context.setSelectedValue(r,j(I,e.nativeEvent))}else if(_&&e.key===Sn(x)[0]&&(t.selectionStart??0)===0&&O.length>0&&(e.preventDefault(),_.current[_.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&oe&&t.value===``)g(e),y.state.activeIndex!==null&&Q(y,y.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&oe){let t=y.state.activeIndex,n=e.nativeEvent;if(t===null){if(le)return;y.setOpen(!1,j(I,n));return}g(e),Q(y,t,n)}}}},De],stateAttributesMapping:mn}),je=v?(0,Y.jsx)(f.Provider,{value:he,children:Ae}):Ae;return(0,Y.jsxs)(U.Fragment,{children:[oe&&_e&&(0,Y.jsx)(yn,{ref:y.context.startDismissRef}),je]})});function Tn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=Wt(e.nativeEvent),a=we(i)?i:null;a&&!M(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||b(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,j(T,e.nativeEvent))))}var En=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=Lt(),s=G(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=bn(s),m=l,h=xn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return R(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Tn(e,s,m,e=>M(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:mn})}),Dn=U.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:o,style:s,...c}=e,{state:l,disabled:u,setTouched:f,validationMode:p,validation:m}=Lt(),{labelId:h}=Ie(),_=G(),v=_.useState(`selectionMode`),y=nn(),b=_.useState(`readOnly`),x=_.useState(`required`),ee=_.useState(`positionerElement`),te=_.useState(`listElement`),C=_.useState(`popupElementId`),w=_.useState(`triggerProps`,!0),T=_.useState(`inputInsidePopup`),E=_.useState(`id`),re=_.useState(`labelId`),ie=_.useState(`open`),ae=_.useState(`selectedValue`),D=_.useState(`activeIndex`),oe=_.useState(`selectedIndex`),se=_.useState(`hasSelectedValue`),O=q(),ce=kt(),ue=u||y||a,de=xn(),k=bn(_),A=U.useRef(null),pe=B(ue,A);Vt({id:T?o:void 0});let me=T?o??E:o,he=Fe(h,re),ge;ie&&T?ge=C??J(E):ie&&(ge=te?.id);let _e=U.useRef(``);function ve(e){_e.current=e.pointerType}let{reference:ye}=ne(_.interactions,{enabled:!ie&&!b&&!y&&v===`single`,listRef:_.context.labelsRef,activeIndex:D,selectedIndex:oe,onMatch(e){let t=_.context.valuesRef.current[e];t!==void 0&&_.context.setSelectedValue(t,j(I))}}),{reference:be}=qe(_.interactions,{enabled:!y,event:`mousedown`,stickIfOpen:!1}),{buttonRef:xe,getButtonProps:Se}=z({native:i,disabled:ue}),Ce={...l,readOnly:b,open:ie,disabled:ue,popupSide:k,listEmpty:de,placeholder:v!==`none`&&!se},we=_.useStateSetter(`triggerElement`);return R(`button`,e,{ref:[t,xe,A,we],state:Ce,props:[w,be,ye,{id:me,tabIndex:T?0:-1,role:T?`combobox`:void 0,"aria-expanded":ie,"aria-haspopup":T?`dialog`:`listbox`,"aria-controls":ge,"aria-required":T&&x||void 0,"aria-readonly":T&&b||void 0,"aria-labelledby":he,onPointerDown:ve,onPointerEnter:ve,onFocus(){pe(!0),ue||ce.start(0,_.context.forceMount)},onBlur(e){if(!M(ee,e.relatedTarget)&&(f(!0),pe(!1),p===`onBlur`)){let e=v===`none`?O:ae;m.commit(e)}},onMouseDown(e){if(ue||(T||_.interactions.set(`anchorElement`,e.currentTarget),_.context.forceMount(),_e.current!==`touch`&&(_.context.inputRef.current?.focus(),T||e.preventDefault()),ie))return;let t=d(e.currentTarget);function n(e){let t=_.state.triggerElement;if(!t)return;let n=Wt(e),r=_.state.positionerElement,i=_.state.listElement;M(t,n)||M(r,n)||M(i,n)||le(e,t)||_.setOpen(!1,j(fe,e))}T&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(g(e),_.setOpen(!0,j(S,e.nativeEvent)),_.context.inputRef.current?.focus())}},m.getValidationProps(ue,c),Se],stateAttributesMapping:mn})}),On=U.createContext(null);function kn(e){let{children:t}=e,{filteredItems:n}=K(),r=U.useContext(On)||n;return(0,Y.jsx)(U.Fragment,{children:r.map(t)})}var An=U.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=G(),l=!!vn(!0),{filteredItems:u,hasItems:d}=K(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),_=c.useState(`virtualized`),v=c.useState(`forceMounted`),y=f===`multiple`,b=u.length===0,x=c.useStateSetter(`positionerElement`),ee=c.useStateSetter(`listElement`),te=U.useMemo(()=>typeof o==`function`?n||=(0,Y.jsx)(kn,{children:o}):o,[o]),S={empty:b},C=c.useState(`defaultPopupId`),w=R(`div`,e,{state:S,ref:[t,ee,l?null:x],props:[h,{children:te,tabIndex:-1,id:C,role:p?`grid`:`listbox`,"aria-multiselectable":y?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;g(e),Q(c,t,e.nativeEvent)}}},s]});if(_)return w;let T=d&&!v?void 0:c.context.labelsRef;return(0,Y.jsx)(P,{elementsRef:c.context.listRef,labelsRef:T,children:w})}),jn=U.createContext(void 0);function Mn(){let e=U.useContext(jn);if(e===void 0)throw Error(C(20));return e}var $=U.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=G(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,Y.jsx)(jn.Provider,{value:n,children:(0,Y.jsx)(Ot,{ref:t,...r})}):null}),Nn=U.forwardRef(function(e,n){let r=G(),i=Mn(),a=r.useState(`modal`),o=r.useState(`openMethod`),s=r.useState(`positionerElement`),c=r.useState(`triggerElement`),l=r.useState(`inputElement`),u=r.useState(`inputGroupElement`),d=r.useState(`inputInsidePopup`),f=xn(),{element:p,positioning:m,open:h,mounted:g}=Ce(r,e,{forwardedRef:n,keepMounted:i,positioning:{anchor:e.anchor??(d?c:u??l),collisionAvoidance:e.collisionAvoidance??It,lazyFlip:!0},state:{empty:f}});return Te(h&&a,o===`touch`,s,c),D(()=>{r.set(`popupSide`,m.side)},[r,m.side]),(0,Y.jsxs)(_n.Provider,{value:m,children:[g&&a&&(0,Y.jsx)(t,{inert:Ke(!h),cutout:u??l??c}),p]})}),Pn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=G(),l=vn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),g=c.useState(`inputInsidePopup`),_=c.useState(`inputElement`),v=c.useState(`modal`),y=c.useState(`id`),b=xn(),x=s.id??(g?J(y):void 0);D(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||x),()=>{c.set(`popupElementId`,void 0)}),[c,x]),$e({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let ee={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:b,instant:p},te=R(`div`,e,{state:ee,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:x,role:g?`dialog`:`presentation`,onFocus(e){let t=Wt(e.nativeEvent);f!==`touch`&&(M(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},Oe(h),s],stateAttributesMapping:k}),S=a===void 0?g?e=>e===`touch`?c.context.popupRef.current:_:!1:a,C=o??(g?void 0:!1),w=!g||v;return(0,Y.jsx)(ie,{store:c.interactions,disabled:!u,modal:w,openInteractionType:f,initialFocus:S,returnFocus:C,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,Y.jsxs)(U.Fragment,{children:[te,w&&(0,Y.jsx)(yn,{ref:c.context.endDismissRef})]})})}),Fn=U.createContext(void 0),In=U.createContext(!1);function Ln(){return U.useContext(In)}var Rn=ce(rt(),1);function zn(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=m({guess:!0,index:l}),h=G(),g=Ln(),_=tn(),{props:v,id:y,selectionMode:b,disabled:x,readOnly:ee,isItemEqualToValue:te}=h.useState(`itemRoot`),S=x||u,C=b!==`none`,w=l??i??p.index,T=w!==-1,E=h.useState(`isActive`,w),ne=h.useState(`isSelected`,c),re=U.useRef(null),ie=y!=null&&T?`${y}-${w}`:void 0,ae=!!ne&&C;D(()=>{if(!T||!r&&l==null)return;let e=h.context.listRef.current;return e[w]=re.current,()=>{delete e[w]}},[T,r,w,l,h]),D(()=>{if(!T||_)return;let e=h.context.valuesRef.current;return e[w]=c,()=>{delete e[w]}},[T,_,w,c,h]),D(()=>{if(!T||_)return;let e=h.state.selectedValue,t=h.state.selectedIndex;h.state.selectionMode===`multiple`&&Array.isArray(e)?t=et(w,c,h.context.valuesRef.current,e,te,t):dt(c,e,te)&&(t=w),h.set(`selectedIndex`,t)},[T,_,h,w,c,te]);let{getButtonProps:oe,buttonRef:se}=z({disabled:S,focusableWhenDisabled:!0,native:d,composite:!0}),O={disabled:S,selected:ae,highlighted:E};function ce(e){function t(){h.context.handleSelection(e,c)}h.state.submitOnItemClick?(Rn.flushSync(t),h.context.requestSubmit()):t()}let le={id:ie,role:g?`gridcell`:`option`,"aria-selected":C?ae:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(h.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){S||ee||ce(e.nativeEvent)},onMouseUp(e){let t=h.context.pointerDownItemRef.current===e.currentTarget;h.context.pointerDownItemRef.current=null,S||ee||e.button!==0||t||!E||ce(e.nativeEvent)}},ue=R(`div`,t,{ref:[se,n,p.ref,re],state:O,props:[v,le,f,oe]});return(0,Y.jsx)(Fn.Provider,{value:ae,children:ue})}function Bn(e){let{componentProps:t,forwardedRef:n}=e,r=G().useState(`isItemEqualToValue`),{flatFilteredValues:i}=K(),a=t.value??null,o=Ge(i,a,r);return(0,Y.jsx)(zn,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Vn=U.memo(U.forwardRef(function(e,t){let n=G().useState(`virtualized`);return n&&e.index==null?(0,Y.jsx)(Bn,{componentProps:e,forwardedRef:t}):(0,Y.jsx)(zn,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Hn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=o.useState(`hasSelectionChips`),c=U.useRef([]),l=R(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Et,{onMouseDown(e){Tn(e,o,o.state.disabled)}},a]});return(0,Y.jsx)(hn.Provider,{value:c,children:(0,Y.jsx)(P,{elementsRef:c,children:l})})}),Un=U.createContext(void 0);function Wn(){let e=U.useContext(Un);if(e===void 0)throw Error(C(17));return e}var Gn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=gn(),c=pe(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=m();function h(e){let t=p,[n,r]=Sn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=Cn(p,d.length),g(e),Rn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Se,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),j(I,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(g(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(g(e),Rn.flushSync(()=>{o.setOpen(!0,j(S,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let _=R(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=h(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,Y.jsx)(Un.Provider,{value:p,children:_})}),Kn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=G(),l=Wn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:_}=z({native:a,disabled:m||d,focusableWhenDisabled:!0}),v={disabled:m};function y(e){let t=e.nativeEvent,n=j(st,t),r=c.state.activeIndex;if(r!=null){let e=Ge(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:ee(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return R(`button`,e,{ref:[t,h],state:v,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){y(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||y(e).isPropagationAllowed||g(e)}},s,_]})}),qn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=K(),c=G(),l=Jt(),u=s.length===0?a:null;return R(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Jn={...ue,...c},Yn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:c,...l}=e,{disabled:u}=Lt(),d=G(),f=d.useState(`selectionMode`),p=d.useState(`disabled`),m=d.useState(`readOnly`),h=d.useState(`open`),g=d.useState(`selectedValue`),_=d.useState(`hasSelectionChips`),v=q(),y=!1;y=f===`none`?v!==``:f===`single`?g!=null:_;let b=u||p||i,{buttonRef:x,getButtonProps:te}=z({native:a,disabled:b}),{mounted:S,transitionStatus:C,setMounted:w}=Ye(y),T={disabled:b,visible:y,open:h,transitionStatus:C};$e({open:y,ref:d.context.clearRef,onComplete(){y||w(!1)}});let E=R(`button`,e,{state:T,ref:[t,x,d.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||m)return;let t=ee(e);d.context.setInputValue(``,j(s,e.nativeEvent)),f===`none`?d.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(d.context.setSelectedValue(Array.isArray(g)?[]:null,j(s,e.nativeEvent)),d.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),d.context.inputRef.current?.focus()}},l,te],stateAttributesMapping:Jn});return o||S?E:null}),Xn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Zn({autoHighlight:e=!0,...t}){return(0,Y.jsx)(me,{children:(0,Y.jsx)(fn,{autoHighlight:e,...t})})}var Qn=pn;function $n({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:a,style:o,ref:s,...c}){let l=x(Xn,{clear:r,open:i});return(0,Y.jsx)(En,{className:N(`ui-combobox`,a),style:o,render:(0,Y.jsx)(xt,{size:e,leading:t,trailing:(0,Y.jsxs)(Y.Fragment,{children:[n&&(0,Y.jsx)(Yn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":l.clear,children:(0,Y.jsx)(Ve,{icon:Ue,size:pt[e]})}),(0,Y.jsx)(Dn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${p}`,"aria-label":l.open,children:(0,Y.jsx)(Ve,{icon:_,size:pt[e]})})]})}),children:(0,Y.jsx)(wn,{ref:w(s),className:`ui-field-box__control`,...c})})}function er({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=w(i);return(0,Y.jsx)(En,{className:N(`ui-combobox-chips`,n),style:r,render:(0,Y.jsx)(xt,{size:`large`}),children:(0,Y.jsx)(Hn,{className:`ui-combobox-chips__row`,children:(0,Y.jsx)(pn,{children:n=>(0,Y.jsxs)(Y.Fragment,{children:[e(n),(0,Y.jsx)(wn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function tr({removeLabel:e,className:t,children:n,...r}){let i=x(Xn,{remove:e});return(0,Y.jsxs)(Gn,{className:N(`ui-combobox-chip ui-holder`,t),...r,children:[(0,Y.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,Y.jsx)(Kn,{className:`ui-combobox-chip__remove ui-hover-fade ${p}`,"aria-label":i.remove,children:(0,Y.jsx)(Ve,{icon:Ue,size:12})})]})}function nr({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,Y.jsxs)(Dn,{ref:w(i),className:Qe(e,n),...a,children:[t,(0,Y.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,Y.jsx)(Ve,{icon:_,className:`ui-field-trigger__icon`})]})}function rr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:s,children:c,...u}){let d=x(Xn),[f,p]=l();return(0,Y.jsx)($,{container:be(o),children:(0,Y.jsx)(Nn,{ref:p,className:N(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,Y.jsxs)(Pn,{className:Ht(s),...u,children:[r!==void 0&&(0,Y.jsx)(xt,{className:`ui-combobox-search`,leading:(0,Y.jsx)(Ve,{icon:Ze}),children:(0,Y.jsx)(wn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,Y.jsx)(qn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,Y.jsx)(Me,{children:(0,Y.jsx)(An,{className:`ui-option-list`,children:c})}),a!==void 0&&(0,Y.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function ir({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,Y.jsx)(Vn,{className:Ft(r),...a,children:(0,Y.jsx)(F,{icon:e,tag:t,description:n,text:Le(i),label:i})})}var ar={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},or=De({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,empty:`空`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,empty:`空`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,empty:`Empty`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function sr(){let t=ke(or),n=t.cities,r=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}],[i,a]=(0,U.useState)(r.slice(0,2));return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Tt,{title:t.typing,note:t.typingNote,code:{ja:`import {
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
</Combobox>`},children:[(0,Y.jsx)(_t,{label:t.empty,children:(0,Y.jsxs)(Zn,{items:n,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city,placeholder:t.enterCity}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(_t,{label:t.chosen,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[4],children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(_t,{label:t.disabled,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[9],disabled:!0,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})})]}),(0,Y.jsx)(Tt,{title:t.inside,note:t.insideNote,code:{ja:`import { Plus, User } from "lucide-react";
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
</Combobox>`},children:(0,Y.jsxs)(Zn,{items:r,defaultValue:r[2],children:[(0,Y.jsx)(nr,{className:`pv-combobox`,"aria-label":t.owner,children:(0,Y.jsx)(Qn,{placeholder:t.chooseOwner})}),(0,Y.jsx)(rr,{search:t.byName,empty:t.none,foot:(0,Y.jsx)(Bt,{tone:`plain`,size:`small`,leading:(0,Y.jsx)(Ve,{icon:e}),className:`pv-combobox__add`,children:t.invite}),children:e=>(0,Y.jsx)(ir,{value:e,icon:Gt,description:e.team,children:e.label},e.value)})]})}),(0,Y.jsx)(Tt,{title:t.scene,note:t.sceneNote,code:{ja:`import { User } from "lucide-react";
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