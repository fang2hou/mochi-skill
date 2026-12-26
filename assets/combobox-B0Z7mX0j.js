import{t as e}from"./plus-Cbkcn-A-.js";import{Ai as t,Ao as n,Bi as r,Bn as i,Bo as a,Co as o,Cs as s,Dc as c,Do as l,Ds as u,Eo as d,Es as f,Fc as p,Fn as m,Ga as h,Ha as g,Hn as ee,Ho as _,Ic as v,Ii as y,In as b,Io as te,Is as x,Ja as S,Jo as C,Ka as w,Ko as ne,Lc as T,Li as re,Ln as ie,Lo as ae,Mc as E,Mn as oe,Mo as D,Nn as se,No as ce,Oc as le,Oi as O,Oo as ue,Pc as de,Pn as k,Qa as fe,Qs as pe,Rc as me,Ri as he,Ro as ge,Sc as _e,So as ve,Tc as ye,To as be,Un as xe,Uo as Se,Va as Ce,Vo as we,Wa as Te,Wc as A,Wn as Ee,Wo as j,Xa as De,Xo as Oe,Ya as ke,Yo as Ae,Ys as je,Za as Me,Zs as Ne,_c as Pe,_s as Fe,_t as Ie,as as Le,bc as M,ca as Re,cs as ze,ct as Be,dc as Ve,dt as He,ec as Ue,es as We,fc as N,fl as Ge,fo as Ke,ft as qe,g as Je,gc as Ye,go as Xe,gs as Ze,gt as Qe,h as $e,hc as et,ho as tt,ht as nt,ic as rt,ii as it,io as at,is as P,jc as F,jn as ot,jo as st,ki as ct,ko as lt,ks as ut,lt as dt,mc as ft,ml as pt,mo as mt,ms as ht,mt as gt,nc as _t,ns as vt,oi as yt,ol as bt,pc as xt,pl as St,ps as Ct,pt as wt,qa as Tt,qc as Et,rc as Dt,ro as Ot,rs as kt,sc as At,st as jt,to as Mt,ts as I,uc as Nt,ut as Pt,va as Ft,vr as It,vs as Lt,vt as Rt,wc as zt,wo as L,xc as R,xs as z,yc as Bt,ys as B,yt as Vt,zi as Ht,zo as Ut}from"./index-CkEk56iY.js";var Wt=new Map;function V(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${It(t)}|${JSON.stringify(r)}`,a=Wt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=b(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=b(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=b(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Wt.set(i,s),s}var H=pt(St(),1),Gt=`⁠`;function U(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=ut(),n=H.useRef(null);return H.useEffect(()=>{if(!e||Pe)return;let r=n.current;if(r==null)return;let i=U(r);if(i==null)return;let a=i.data,o=`${a}${Gt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=D(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return ce(n.current,u)?void 0:u}var Jt=H.createContext(void 0),Yt=H.createContext(void 0),Xt=H.createContext(!1),Zt=H.createContext(``),Qt=H.createContext(!1);function W(){let e=H.useContext(Jt);if(!e)throw Error(Bt(22));return e}function G(){let e=H.useContext(Yt);if(!e)throw Error(Bt(24));return e}function $t(){return H.useContext(Zt)}function en(){return H.useContext(Xt)}function K(){return H.useContext(Qt)}var tn={...Pt,items:e=>e.items,hasNullItemLabel:(e,t)=>t?oe(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>He(t,e,n)):He(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>Oe.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends dt{interactions=q(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function q(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function rn(e){return e==null?void 0:`${e}-popup`}function an(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function on(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var sn=V;function cn(e,t,n){let r=e.get(t);if(r!==void 0||n===qe)return r;for(let[r,i]of e)if(He(r,t,n))return i}var J=c();function ln(e){let{id:t,onOpenChangeComplete:r,defaultSelectedValue:i=null,selectedValue:o,onSelectedValueChange:c,defaultInputValue:l,inputValue:m,open:y,defaultOpen:x=!1,selectionMode:S,name:ne,form:re,disabled:oe=!1,readOnly:D=!1,required:ce=!1,inputRef:le,grid:O=!1,items:ue,filteredItems:k,filter:pe,filterQuery:he,openOnInputClick:ge=!0,autoHighlight:ve=!1,keepHighlight:be=!1,highlightItemOnHover:xe=!0,loopFocus:Se=!0,itemToStringLabel:Te,itemToStringValue:A,isItemEqualToValue:j=qe,virtualized:De=!1,inline:Oe=!1,fillInputOnItemPress:ke=!0,modal:je=!1,limit:Me=-1,autoComplete:Ne=`list`,formAutoComplete:Pe,locale:Ie,submitOnItemClick:Le=!1}=e,{clearErrors:Re}=Ce(),{setDirty:ze,validityData:Ue,setFilled:Ge,name:Ke,disabled:Je,setTouched:Ye,setFocused:Xe,validationMode:$e,validation:et,setValidityData:tt}=fe(),rt=d(),it=Tt({id:t}),at=sn({locale:Ie}),P=Array.isArray(ue)?null:ue;if(P&&typeof P.label!=`function`)throw Error(Bt(100));let F=P?P.data:ue,ct=P?.value,lt=ct?void 0:F,ut=H.useMemo(()=>{if(!k||!ct)return;let e=ot(k),t=e.map(ct),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return cn(n,r,i)}}},[k,ct]),dt=H.useMemo(()=>P?e=>P.label(e,j,e=>{let t=ut?.findItem(e,j);return t==null?b(e,Te):P.itemLabel(t)}):Te,[P,Te,ut,j]),ft=H.useMemo(()=>P?Object.assign(e=>P.itemLabel(e),{selected:e=>b(e,dt)}):Te,[P,dt,Te]);function pt(e){return b(e,dt)}let[mt,_t]=H.useState(!1),[vt,yt]=H.useState(null),bt=H.useRef(vt),St=H.useRef([]),Et=H.useRef([]),Dt=H.useRef(null),Ot=H.useRef(null),kt=H.useRef(null),At=H.useRef(null),jt=H.useRef(null),Mt=H.useRef(null),I=H.useRef(!1),Pt=H.useRef(null),It=H.useRef(null),zt=H.useRef(null),L=me(()=>({index:-1,query:null})).current,B=H.useRef(null),Ht=H.useRef([]),Wt=H.useRef(null),V=Je||oe,Gt=Ke??ne,U=S===`multiple`,Kt=S===`single`,W=m!==void 0||l!==void 0,G=F!==void 0,$t=k!==void 0,en=G||$t,K;K=ve===`always`?`always`:ve?`input-change`:!1;let[q,rn]=h({controlled:o,default:U?i??de:i,name:`Combobox`,state:`selectedValue`}),ln=H.useMemo(()=>pe===null?()=>!0:pe===void 0?an(at,ft):pe,[pe,at,ft]),un=me(()=>W?l??``:Kt?pt(q):``).current,[Y,dn]=h({controlled:m,default:un,name:`Combobox`,state:`inputValue`}),fn={id:it,selectedValue:q,items:lt,inline:Oe,selectionMode:S,name:Gt,form:re,disabled:V,readOnly:D,required:ce,grid:O,virtualized:De,openOnInputClick:ge,itemToStringLabel:dt,modal:je,autoHighlight:K,isItemEqualToValue:j,submitOnItemClick:Le,hasInputValue:W},pn=me(()=>({target:Dt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=_({open:y,defaultOpen:x,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:r,actionsRef:e.actionsRef},(e,t)=>new nn({...C(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:p,id:it,selectionMode:S,disabled:V,readOnly:D,isItemEqualToValue:j},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:S===`none`,instantType:void 0,adaptiveOrigin:void 0},{...Ae(),handleUnmount:v,setInputValue:v,setSelectedValue:v,setIndices:v,handleSelection:v,forceMount:v,requestSubmit:v,listRef:St,labelsRef:Et,popupRef:Dt,emptyRef:Mt,inputRef:Ot,startDismissRef:At,endDismissRef:jt,chipsContainerRef:Pt,clearRef:It,valuesRef:Ht,pointerDownItemRef:Wt,selectionEventRef:zt},tn),pn),hn=se(F),gn=!Z&&vt!==null?vt:String(Y).trim(),_n=Kt?pt(q):``,vn=Kt&&!mt&&gn!==``&&on(at,_n,gn),yn=he??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!P||P.hasValue(q,j)),Sn=H.useMemo(()=>F?ot(F):de,[F]),Cn=H.useMemo(()=>{if(k&&!xn)return k;if(!F)return de;if(hn){let e=F,t=[],n=0;for(let r of e){if(Me>-1&&n>=Me)break;let e=Me>-1?Me-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;ln(t,bn,ft)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return Me>-1?Sn.slice(0,Me):Sn;let e=[];for(let t of Sn){if(Me>-1&&e.length>=Me)break;ln(t,bn,ft)&&e.push(t)}return e},[k,xn,F,hn,bn,Me,ln,ft,Sn]),Q=H.useMemo(()=>{if(ut&&Cn===k)return ut.values;let e=ot(Cn);return ct?e.map(e=>ct(e)):e},[Cn,k,ut,ct]);Vt(()=>{Oe&&Z&&G&&S!==`none`&&X.set(`selectedIndex`,gt(Q,q,j,U))});let wn=S===`none`?Y:q,Tn=H.useMemo(()=>S===`none`?wn:Array.isArray(q)?q.map(e=>ie(e,A)):ie(q,A),[wn,A,S,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!W&&!Nn,In=Fn&&!mt,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&Y===_n,zn=Ut(An),{openMethod:Bn,triggerProps:Vn}=n(Z),Hn=R(()=>Tn);g(Nn?zn:Ot,it,wn,Hn,!V,ne);let Un=R(()=>{F?Et.current=Q.map(pt):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&L.index===-1)return;L.value=t,L.index=n,r!==void 0&&(L.pointer=r===s,L.query=n===-1||r===`none`?null:Ln,L.selection=q);let a=i&&r?r:z,o=L.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,u(a,i,{index:n})),o?.(t)}let Gn=R(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ht.current[n],n??-1,e.type||`none`,e.event)}),Kn=R((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(I.current=n.reason===ht,n.reason===`input-change`){Z&&vt!==null&&yt(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&_t(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=Dt.current;for(let t of _e(n.firstElementChild??n)){if(!ye(t)||(e?!N(e,t):t.getAttribute(`role`)===`dialog`))break;if(Ft(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=R(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===vt||Y===_n);!e&&(t||Y===``||Rn)&&_t(!1),yt(null),t&&Kn(``,f(ht))}),Jn=R((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Mt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(L.openedByKey=t&&n.reason===`list-navigation`,t&&vt!==null&&qn(n.reason===Ct),!t&&mt&&(Kt?($||yt(gn),gn===``&&_t(!1)):U&&($||yt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,f(ht,n.event,void 0,{isItemPress:n.reason===Fe})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Ye(!0),Xe(!1),$e===`onBlur`))){let e=S===`none`?Y:q;et.commit(e)}}),Yn=R((e,t)=>{c?.(e,t),t.isCanceled||(rn(e),(S===`none`&&Dt.current&&ke||Kt&&!X.state.inputInsidePopup)&&Kn(pt(e),f(t.reason,t.event)))}),Xn=R((e,t)=>{let n=xt(e),r=zt.current??e;zt.current=null;let i=f(Fe,r),a=Ve(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(U){let e=Array.isArray(q)?q:[],n=Rt(e,t,j),r=n?Qe(e,t,j):[...e,t];if(Yn(r,i),i.isCanceled||!(Ot.current&&Ot.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,f(ht,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=R(()=>{let e=kt.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=R(()=>{if(_t(!1),yt(null),Gn(S===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!I.current){let e=Kt&&!X.state.inputInsidePopup?pt(q):``;Ot.current&&Ot.current.value!==e&&Kn(e,f(e===``?ht:z))}}),$n=H.useMemo(()=>$&&On?{current:Ve(On,`[role="dialog"]`)}:Dt,[$,On]);M(()=>{pn.target=$n},[pn,$n]),M(function(){let e=bt.current!==null&&vt===null;if(bt.current=vt,Z&&(!e||!G)||(Z||(Wt.current=null),S===`none`))return;let t=G?Q:Ht.current;Gn({selectedIndex:gt(t,q,j,U)})},[Z,vt,q,S,U,G,Q,j,Gn]),M(()=>{F&&(Ht.current=Q,St.current.length=Q.length)},[F,Q]),M(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=R(()=>{if((L.query!==Ln||B.current)&&(L.query=null),!Z&&$&&$n.current){L.query=null,B.current=null;return}let e=en?Q:Ht.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=Ot.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||Nt(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(Y).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||Ot.current&&Ot.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ht.current,i=wt(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?gt(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,z);return}let r=e[n],i=L.value,a=He(r,i,j);if(L.query!==null&&i!==void 0&&L.index===n&&!a){let e=wt(Q,i,j);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,z),X.set(`activeIndex`,null)):L.index===n&&a||Wn(r,n,z)});M(er,[En,K,er,L,Ln,en,Q,$,Z,$n,X,Y]),M(()=>{Ge(S===`none`?String(Y)!==``:U?Array.isArray(q)&&q.length>0:q!=null)},[Ge,S,Y,q,U]),H.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&_t(!0)}function nr(){Z&&vt!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,f(z)))}function ar(){S!==`none`&&(Re(Gt),ze(nt(q,Ue.initialValue,j)),et.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){S===`none`&&(Re(Gt),ze(Y!==Ue.initialValue),et.change(Y))}st(gn,tr),st(Z,nr),st(q,ar),st(_n,or),st(F,or),st(Y,sr);let cr=O?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=D?`none`:Ne),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,Ne,D]),pr=a(X.interactions,{enabled:!V&&ge,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:Ze}),mr=We(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=xt(e);return!N(An,t)&&!N(It.current,t)&&!N(Pt.current,t)&&!N(Mn,t)}}),hr=Ee(X.interactions,{enabled:!V,id:it,listRef:St,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:Se,allowEscape:Se&&!K,focusItemOnOpen:mt||S===`none`&&!K?!1:`auto`,focusItemOnHover:xe,resetOnPointerLeave:!be,orientation:O?`horizontal`:void 0,rtl:rt===`rtl`,disabledIndices:de,grid:O?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=L.openedByKey;L.openedByKey=!1;let r=L.selection;!t&&e!==null&&L.query!==null&&(Object.is(r,q)||(U?!nt(q,r,j):He(q,r,j)))||Gn({activeIndex:e,type:n&&!t?Lt:ee(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>E(hr.reference,{onKeyDown(e){O&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,O,X]),_r=H.useMemo(()=>E(we,mr.floating),[mr.floating]),vr=H.useMemo(()=>E(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:p,id:it,selectionMode:S,disabled:V,readOnly:D,isItemEqualToValue:j}},[hr.item,it,S,V,D,j]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Vt(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};M(()=>{X.update({...xr,inputOwnsFormValue:S===`none`&&(Oe||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=T(le,et.inputRef,kt),Cr=H.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:ie(wn,A),[wn,A]),Tr=U&&Array.isArray(q)&&q.length>0,Er=!U&&!(S===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=ie(e,A);return(0,J.jsx)(`input`,{type:`hidden`,form:re,name:Gt,value:t,disabled:V},t)}),[U,q,re,Gt,A,V]),kr=(0,J.jsxs)(H.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...et.getValidationProps(V,{onFocus(){Nn?An?.focus():(Ot.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||D)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=f(z,e.nativeEvent),i=()=>Ht.current.findIndex(e=>ie(e,A).toLowerCase()===n||pt(e).toLowerCase()===n);function a(){if(S===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ht.current.findIndex((e,t)=>{let r=Et.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ht.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),F&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:it&&Dr==null?`${it}-hidden-input`:void 0,form:re,name:Dr,type:Be(tt!==v,Gt,Pe,ce,le),autoComplete:Pe,disabled:V,required:ce&&!Tr,readOnly:D,value:wr,ref:Sr,style:Dr?te:ae,onInvalid:w,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:V,children:kr})})})})})}function un(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(ln,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function Y(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?k(a,o,i):m(a,o,i)),(0,J.jsx)(H.Fragment,{children:d})}var dn=`data-popup-side`,fn=`data-list-empty`,pn={...Dt,...at,popupSide:e=>e?{[dn]:e}:null,listEmpty:e=>e?{[fn]:``}:null},X=H.createContext(void 0);function Z(){return H.useContext(X)}var mn=H.createContext(void 0);function hn(e){let t=H.useContext(mn);if(t===void 0&&!e)throw Error(Bt(21));return t}var gn=H.forwardRef(function(e,t){let n=W(),{buttonRef:r,getButtonProps:i}=pe({native:!1}),a=T(t,r);function o(e){n.setOpen(!1,f(Le,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:te})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return G().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:a,style:o,...s}=e,{state:c,disabled:l,setTouched:u,validationMode:p,validation:m}=fe(),{labelId:h}=S(),g=Z(),_=!!hn(!0),v=W(),y=$t(),b=d(),te=v.useState(`required`),x=K(),C=v.useState(`readOnly`),w=v.useState(`name`),ne=v.useState(`form`),T=v.useState(`selectionMode`),re=v.useState(`autoHighlight`),ie=v.useState(`inputProps`),ae=v.useState(`triggerProps`,!0),E=v.useState(`open`),oe=v.useState(`mounted`),D=v.useState(`selectedValue`),se=v.useState(`id`),ce=v.useState(`inline`),le=v.useState(`modal`),O=!!re,ue=_n(v),de=l||x||i,k=vn(),pe=ke(de,v.context.inputRef),me=_||ce,he=!me||le,_e=ge(a??(me?void 0:se)),ve=_?Ot:c,[ye,be]=H.useState(null),xe=H.useRef(!1),Se=H.useRef(null);M(()=>{E||(Se.current=null)},[E]);let Ce=T===`none`&&!_,we=R(e=>{let t=_||v.state.inline;t&&!v.state.hasInputValue&&v.context.setInputValue(``,f(z)),v.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Ce})}),Te=_?s:m.getValidationProps(de,s);function A(e){v.context.setIndices({activeIndex:null,selectedIndex:null,type:ee(e),event:e})}let Ee={...ve,open:E,disabled:de,readOnly:C,popupSide:ue,listEmpty:k},j=F(`input`,e,{state:Ee,ref:[t,v.context.inputRef,we],props:[ie,ae,{value:ye??y,"aria-readonly":C||void 0,"aria-required":te||void 0,"aria-labelledby":h,disabled:de,readOnly:C,required:T===`none`?te:void 0,form:ne,...Ce&&w&&{name:w},id:_e,onFocus(){if(pe(!0),!ce)return;let e=Se.current;Se.current=null,e!=null&&Object.hasOwn(v.context.valuesRef.current,e)&&v.context.setIndices({activeIndex:e})},onBlur(){u(!0),pe(!1);let e=v.state.activeIndex;if(ce&&e!==null&&re!==`always`&&(Se.current=e,v.context.setIndices({activeIndex:null})),p===`onBlur`){let e=T===`none`?y:D;m.commit(e)}},onCompositionStart(e){Ye||(xe.current=!0,be(e.currentTarget.value))},onCompositionEnd(e){xe.current=!1;let t=e.currentTarget.value;be(null),v.context.setInputValue(t,f(Ct,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=xe.current||!r;function a(e){!C&&!de&&e&&i&&(v.setOpen(!0,f(Ct,t)),O||A(t))}if(xe.current){let n=e.currentTarget.value;be(n),n===``&&!v.state.openOnInputClick&&!v.state.inputInsidePopup&&v.setOpen(!1,f(ht,t));let r=n.trim(),i=O&&r!==``;a(r),E&&v.state.activeIndex!==null&&!i&&A(t);return}let o=f(Ct,t);if(v.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=f(ht,t);s&&!v.state.inputInsidePopup&&(T===`single`&&v.context.setSelectedValue(null,c),v.state.openOnInputClick||v.setOpen(!1,c)),a(e.currentTarget.value.trim()),E&&v.state.activeIndex!==null&&!O&&A(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(de||C){C&&e.key===`Enter`&&E&&v.state.activeIndex!==null&&I(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=b===`rtl`;if(e.key===`Home`){I(e);let n=et&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){I(e);let i=et&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!oe&&e.key===`Escape`){let t=T===`multiple`&&Array.isArray(D)?D.length===0:D===null,n=f(ze,e.nativeEvent),r=T===`multiple`?[]:null;v.context.setInputValue(``,n),v.context.setSelectedValue(r,n),t||v.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(D)&&D.length>0){let t=g.current.length,n=t>0?t-1:D.length-1,r=D.filter((e,t)=>t!==n);A(e.nativeEvent),v.context.setSelectedValue(r,f(z,e.nativeEvent))}else if(g&&e.key===yn(b)[0]&&(t.selectionStart??0)===0&&D.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&E&&t.value===``)I(e),v.state.activeIndex!==null&&xn(v,v.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&E){let t=v.state.activeIndex,n=e.nativeEvent;if(t===null){if(ce)return;v.setOpen(!1,f(z,n));return}I(e),xn(v,t,n)}}}},Te],stateAttributesMapping:pn}),Oe=_?(0,J.jsx)(Me.Provider,{value:De,children:j}):j;return(0,J.jsxs)(H.Fragment,{children:[E&&he&&(0,J.jsx)(gn,{ref:v.context.startDismissRef}),Oe]})});function Cn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=xt(e.nativeEvent),a=zt(i)?i:null;a&&!N(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||Ue(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,f(Ze,e.nativeEvent))))}var Q=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=fe(),s=W(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=_n(s),m=l,h=vn(),g=f!==`none`&&!d,ee={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},_=s.useStateSetter(`inputGroupElement`);return F(`div`,e,{ref:[t,_],props:[{role:`group`,onMouseDown(e){Cn(e,s,m,e=>N(s.context.chipsContainerRef.current,e))}},a],state:ee,stateAttributesMapping:pn})}),wn=H.forwardRef(function(e,t){let{render:n,className:r,nativeButton:o=!0,disabled:s=!1,id:c,style:l,...u}=e,{state:d,disabled:p,setTouched:m,validationMode:h,validation:g}=fe(),{labelId:ee}=S(),_=W(),v=_.useState(`selectionMode`),y=K(),b=_.useState(`readOnly`),te=_.useState(`required`),x=_.useState(`positionerElement`),C=_.useState(`listElement`),w=_.useState(`popupElementId`),ne=_.useState(`triggerProps`,!0),T=_.useState(`inputInsidePopup`),re=_.useState(`id`),ie=_.useState(`labelId`),ae=_.useState(`open`),E=_.useState(`selectedValue`),oe=_.useState(`activeIndex`),D=_.useState(`selectedIndex`),se=_.useState(`hasSelectedValue`),ce=$t(),le=ut(),O=p||y||s,ue=vn(),de=_n(_),k=H.useRef(null),me=ke(O,k);Tt({id:T?c:void 0});let he=T?c??re:c,ge=jt(ee,ie),_e;ae&&T?_e=w??rn(re):ae&&(_e=C?.id);let ve=H.useRef(``);function ye(e){ve.current=e.pointerType}let{reference:be}=xe(_.interactions,{enabled:!ae&&!b&&!y&&v===`single`,listRef:_.context.labelsRef,activeIndex:oe,selectedIndex:D,onMatch(e){let t=_.context.valuesRef.current[e];t!==void 0&&_.context.setSelectedValue(t,f(z))}}),{reference:Se}=a(_.interactions,{enabled:!y,event:`mousedown`,stickIfOpen:!1}),{buttonRef:Ce,getButtonProps:we}=pe({native:o,disabled:O}),Te={...d,readOnly:b,open:ae,disabled:O,popupSide:de,listEmpty:ue,placeholder:v!==`none`&&!se},A=_.useStateSetter(`triggerElement`);return F(`button`,e,{ref:[t,Ce,k,A],state:Te,props:[ne,Se,be,{id:he,tabIndex:T?0:-1,role:T?`combobox`:void 0,"aria-expanded":ae,"aria-haspopup":T?`dialog`:`listbox`,"aria-controls":_e,"aria-required":T&&te||void 0,"aria-readonly":T&&b||void 0,"aria-labelledby":ge,onPointerDown:ye,onPointerEnter:ye,onFocus(){me(!0),O||le.start(0,_.context.forceMount)},onBlur(e){if(!N(x,e.relatedTarget)&&(m(!0),me(!1),h===`onBlur`)){let e=v===`none`?ce:E;g.commit(e)}},onMouseDown(e){if(O||(T||_.interactions.set(`anchorElement`,e.currentTarget),_.context.forceMount(),ve.current!==`touch`&&(_.context.inputRef.current?.focus(),T||e.preventDefault()),ae))return;let t=ft(e.currentTarget);function n(e){let t=_.state.triggerElement;if(!t)return;let n=xt(e),r=_.state.positionerElement,a=_.state.listElement;N(t,n)||N(r,n)||N(a,n)||i(e,t)||_.setOpen(!1,f(vt,e))}T&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(I(e),_.setOpen(!0,f(B,e.nativeEvent)),_.context.inputRef.current?.focus())}},g.getValidationProps(O,u),we],stateAttributesMapping:pn})}),Tn=H.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=G(),r=H.useContext(Tn)||n;return(0,J.jsx)(H.Fragment,{children:r.map(t)})}var Dn=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=W(),l=!!hn(!0),{filteredItems:u,hasItems:d}=G(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),ee=c.useState(`forceMounted`),_=f===`multiple`,v=u.length===0,y=c.useStateSetter(`positionerElement`),b=c.useStateSetter(`listElement`),te=H.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(En,{children:o}):o,[o]),x={empty:v},S=c.useState(`defaultPopupId`),C=F(`div`,e,{state:x,ref:[t,b,l?null:y],props:[h,{children:te,tabIndex:-1,id:S,role:p?`grid`:`listbox`,"aria-multiselectable":_?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;I(e),xn(c,t,e.nativeEvent)}}},s]});if(g)return C;let w=d&&!ee?void 0:c.context.labelsRef;return(0,J.jsx)(Te,{elementsRef:c.context.listRef,labelsRef:w,children:C})}),On=H.createContext(void 0);function kn(){let e=H.useContext(On);if(e===void 0)throw Error(Bt(20));return e}var An=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=W(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(On.Provider,{value:n,children:(0,J.jsx)(lt,{ref:t,...r})}):null}),jn=H.forwardRef(function(e,t){let n=W(),r=kn(),i=n.useState(`modal`),a=n.useState(`openMethod`),s=n.useState(`positionerElement`),c=n.useState(`triggerElement`),u=n.useState(`inputElement`),d=n.useState(`inputGroupElement`),f=n.useState(`inputInsidePopup`),p=vn(),{element:m,positioning:h,open:g,mounted:ee}=L(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(f?c:d??u),collisionAvoidance:e.collisionAvoidance??ne,lazyFlip:!0},state:{empty:p}});return o(g&&i,a===`touch`,s,c),M(()=>{n.set(`popupSide`,h.side)},[n,h.side]),(0,J.jsxs)(mn.Provider,{value:h,children:[ee&&i&&(0,J.jsx)(l,{inert:ue(!g),cutout:d??u??c}),m]})}),Mn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=W(),l=hn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),g=c.useState(`inputInsidePopup`),ee=c.useState(`inputElement`),_=c.useState(`modal`),v=c.useState(`id`),y=vn(),b=s.id??(g?rn(v):void 0);M(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||b),()=>{c.set(`popupElementId`,void 0)}),[c,b]),Se({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let te={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:y,instant:p},x=F(`div`,e,{state:te,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:b,role:g?`dialog`:`presentation`,onFocus(e){let t=xt(e.nativeEvent);f!==`touch`&&(N(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},be(h),s],stateAttributesMapping:_t}),S=a===void 0?g?e=>e===`touch`?c.context.popupRef.current:ee:!1:a,C=o??(g?void 0:!1),w=!g||_;return(0,J.jsx)(ve,{store:c.interactions,disabled:!u,modal:w,openInteractionType:f,initialFocus:S,returnFocus:C,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(H.Fragment,{children:[x,w&&(0,J.jsx)(gn,{ref:c.context.endDismissRef})]})})}),$=H.createContext(void 0),Nn=H.createContext(!1);function Pn(){return H.useContext(Nn)}var Fn=pt(Ge(),1);function In(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=Mt({guess:!0,index:l}),m=W(),h=Pn(),g=en(),{props:ee,id:_,selectionMode:v,disabled:y,readOnly:b,isItemEqualToValue:te}=m.useState(`itemRoot`),x=y||u,S=v!==`none`,C=l??i??p.index,w=C!==-1,ne=m.useState(`isActive`,C),T=m.useState(`isSelected`,c),re=H.useRef(null),ie=_!=null&&w?`${_}-${C}`:void 0,ae=!!T&&S;M(()=>{if(!w||!r&&l==null)return;let e=m.context.listRef.current;return e[C]=re.current,()=>{delete e[C]}},[w,r,C,l,m]),M(()=>{if(!w||g)return;let e=m.context.valuesRef.current;return e[C]=c,()=>{delete e[C]}},[w,g,C,c,m]),M(()=>{if(!w||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Ie(C,c,m.context.valuesRef.current,e,te,t):He(c,e,te)&&(t=C),m.set(`selectedIndex`,t)},[w,g,m,C,c,te]);let{getButtonProps:E,buttonRef:oe}=pe({disabled:x,focusableWhenDisabled:!0,native:d,composite:!0}),D={disabled:x,selected:ae,highlighted:ne};function se(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(Fn.flushSync(t),m.context.requestSubmit()):t()}let ce={id:ie,role:h?`gridcell`:`option`,"aria-selected":S?ae:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){x||b||se(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,x||b||e.button!==0||t||!ne||se(e.nativeEvent)}},le=F(`div`,t,{ref:[oe,n,p.ref,re],state:D,props:[ee,ce,f,E]});return(0,J.jsx)($.Provider,{value:ae,children:le})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=G(),a=t.value??null,o=wt(i,a,r);return(0,J.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,J.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=o.useState(`hasSelectionChips`),c=H.useRef([]),l=F(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:p,{onMouseDown(e){Cn(e,o,o.state.disabled)}},a]});return(0,J.jsx)(X.Provider,{value:c,children:(0,J.jsx)(Te,{elementsRef:c,children:l})})}),Bn=H.createContext(void 0);function Vn(){let e=H.useContext(Bn);if(e===void 0)throw Error(Bt(17));return e}var Hn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=Z(),c=d(),l=o.useState(`disabled`),u=o.useState(`readOnly`),p=o.useState(`selectedValue`),{ref:m,index:h}=Mt();function g(e){let t=h,[n,r]=yn(c);return e.key===n?(e.preventDefault(),t=h>0?h-1:void 0):e.key===r?(e.preventDefault(),t=h<s.current.length-1?h+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(h,p.length),I(e),Fn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Lt,event:e.nativeEvent}),o.context.setSelectedValue(p.filter((e,t)=>t!==h),f(z,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(I(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(I(e),Fn.flushSync(()=>{o.setOpen(!0,f(B,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let ee=F(`div`,e,{ref:[t,m],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=g(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Bn.Provider,{value:h,children:ee})}),Un=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=W(),l=Vn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),p=c.useState(`selectedValue`),m=c.useState(`isItemEqualToValue`),h=u||i,{buttonRef:g,getButtonProps:_}=pe({native:a,disabled:h||d,focusableWhenDisabled:!0}),v={disabled:h};function y(e){let t=e.nativeEvent,n=f(kt,t),r=c.state.activeIndex;if(r!=null){let e=wt(c.context.valuesRef.current,p[l],m);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:ee(t),event:t})}return c.context.setSelectedValue(p.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return F(`button`,e,{ref:[t,g],state:v,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){y(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||y(e).isPropagationAllowed||I(e)}},s,_]})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=G(),c=W(),l=Kt(),u=s.length===0?a:null;return F(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...At,...rt},Kn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=fe(),u=W(),d=u.useState(`selectionMode`),p=u.useState(`disabled`),m=u.useState(`readOnly`),h=u.useState(`open`),g=u.useState(`selectedValue`),_=u.useState(`hasSelectionChips`),v=$t(),y=!1;y=d===`none`?v!==``:d===`single`?g!=null:_;let b=l||p||i,{buttonRef:te,getButtonProps:x}=pe({native:a,disabled:b}),{mounted:S,transitionStatus:C,setMounted:w}=j(y),ne={disabled:b,visible:y,open:h,transitionStatus:C};Se({open:y,ref:u.context.clearRef,onComplete(){y||w(!1)}});let T=F(`button`,e,{state:ne,ref:[t,te,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||m)return;let t=ee(e);u.context.setInputValue(``,f(P,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(g)?[]:null,f(P,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,x],stateAttributesMapping:Gn});return o||S?T:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,J.jsx)(Ke,{children:(0,J.jsx)(un,{autoHighlight:e,...t})})}var Yn=Y;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:a,style:o,ref:s,...c}){let l=Re(qn,{clear:r,open:i});return(0,J.jsx)(Q,{className:le(`ui-combobox`,a),style:o,render:(0,J.jsx)(O,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":l.clear,children:(0,J.jsx)(x,{icon:A,size:ct[e]})}),(0,J.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${Ne}`,"aria-label":l.open,children:(0,J.jsx)(x,{icon:bt,size:ct[e]})})]})}),children:(0,J.jsx)(Sn,{ref:Xe(s),className:`ui-field-box__control`,...c})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=Xe(i);return(0,J.jsx)(Q,{className:le(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(O,{size:`large`}),children:(0,J.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(Y,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Sn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=Re(qn,{remove:e});return(0,J.jsxs)(Hn,{className:le(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${Ne}`,"aria-label":i.remove,children:(0,J.jsx)(x,{icon:A,size:12})})]})}function $n({size:e=`regular`,leading:n,className:r,children:i,ref:a,...o}){return(0,J.jsxs)(wn,{ref:Xe(a),className:t(e,r),...o,children:[n,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:i}),(0,J.jsx)(x,{icon:bt,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:s,children:c,...l}){let u=Re(qn),[d,f]=mt();return(0,J.jsx)(An,{container:tt(o),children:(0,J.jsx)(jn,{ref:f,className:le(`ui-option-positioner`,d),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)(Mn,{className:Ht(s),...l,children:[r!==void 0&&(0,J.jsx)(O,{className:`ui-combobox-search`,leading:(0,J.jsx)(x,{icon:Et}),children:(0,J.jsx)(Sn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Wn,{className:`ui-combobox-empty`,children:i??u.empty}),(0,J.jsx)(re,{children:(0,J.jsx)(Dn,{className:`ui-option-list`,children:c})}),a!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function tr({icon:e,tag:t,description:n,className:i,children:a,...o}){return(0,J.jsx)(Rn,{className:he(i),...o,children:(0,J.jsx)(y,{icon:e,tag:t,description:n,text:r(a),label:a})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=it({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=yt(rr);return(0,J.jsxs)(Jn,{items:e.cities,children:[(0,J.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=yt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=yt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=yt(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,J.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,J.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,J.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,J.jsx)(er,{search:t.byName,empty:t.none,foot:(0,J.jsx)(je,{tone:`plain`,size:`small`,leading:(0,J.jsx)(x,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=yt(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,H.useState)(t.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,J.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)(Qn,{children:e.label},e.value))}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=yt(rr);return(0,J.jsxs)(Je,{children:[(0,J.jsx)($e,{id:`basic`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.typing,note:e.typingNote,of:ir}),(0,J.jsx)($e,{id:`chosen`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.chosen,of:ar}),(0,J.jsx)($e,{id:`disabled`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:or}),(0,J.jsx)($e,{id:`owner`,code:{ja:`import { Plus } from "lucide-react";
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
            description={person.team}
          >
            {person.label}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,zh:`import { Plus } from "lucide-react";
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
            description={person.team}
          >
            {person.label}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`,en:`import { Plus } from "lucide-react";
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
            description={person.team}
          >
            {person.label}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.inside,note:e.insideNote,of:sr}),(0,J.jsx)($e,{id:`guests`,code:{ja:`import { useState } from "react";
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
        {\`\${guests.length}名に案内を送ります\`}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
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
        {\`将向 \${guests.length} 人发送通知\`}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:cr})]})}export{lr as default,nr as meta};