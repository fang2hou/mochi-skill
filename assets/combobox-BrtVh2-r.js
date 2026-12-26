import{t as e}from"./plus-CsNtdim5.js";import{$c as t,$s as n,Aa as r,Ai as i,Ao as a,Ba as o,Bn as s,Bs as c,Cc as l,Do as u,Ec as d,Eo as f,Fa as p,Fc as m,Fi as h,Fn as g,Ga as _,Go as v,Gs as y,Hn as ee,Ho as b,Hs as x,Ia as te,In as S,Io as ne,Ka as C,Ko as w,Ks as re,La as ie,Ln as T,Lo as ae,Ls as oe,Ma as E,Mc as D,Mi as se,Mn as O,Mo as ce,Na as le,Ni as ue,Nn as de,Oi as fe,Oo as pe,Pa as me,Pi as he,Pn as ge,Po as _e,Qs as ve,Ra as k,Ro as ye,Sc as be,Tc as xe,To as Se,Ua as Ce,Un as we,Uo as A,Wn as Te,Wo as Ee,Ws as De,Xi as Oe,Xo as ke,Ys as Ae,_o as je,_s as Me,_t as Ne,ac as Pe,as as Fe,bc as Ie,bo as Le,cc as j,ct as Re,do as ze,ds as Be,dt as Ve,ec as M,el as He,eo as Ue,fc as We,fi as Ge,fo as Ke,ft as qe,g as Je,gc as Ye,go as Xe,gt as Ze,h as N,hc as P,ho as Qe,hs as $e,ht as et,ic as tt,io as nt,is as rt,ji as it,jn as at,jo as ot,ka as st,ki as ct,ko as lt,lc as F,ls as I,lt as ut,mo as dt,ms as L,mt as ft,nc as pt,no as mt,ns as ht,oa as gt,os as _t,pc as vt,po as yt,pt as bt,qc as xt,qo as St,rc as Ct,ro as wt,sc as Tt,ss as R,st as Et,tc as Dt,tl as Ot,ts as kt,uc as At,ui as jt,uo as Mt,ut as Nt,vo as Pt,vr as Ft,vt as It,wc as Lt,wo as Rt,ws as zt,xo as Bt,yc as z,yo as Vt,yt as Ht,za as B,zs as Ut}from"./index-Cvn0cXzT.js";var Wt=new Map;function V(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${Ft(t)}|${JSON.stringify(r)}`,a=Wt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=S(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=S(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=S(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Wt.set(i,s),s}var H=Ot(He(),1),Gt=`⁠`;function U(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=Me(),n=H.useRef(null);return H.useEffect(()=>{if(!e||Pe)return;let r=n.current;if(r==null)return;let i=U(r);if(i==null)return;let a=i.data,o=`${a}${Gt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=Le(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return Bt(n.current,u)?void 0:u}var Jt=H.createContext(void 0),Yt=H.createContext(void 0),Xt=H.createContext(!1),Zt=H.createContext(``),Qt=H.createContext(!1);function W(){let e=H.useContext(Jt);if(!e)throw Error(Tt(22));return e}function G(){let e=H.useContext(Yt);if(!e)throw Error(Tt(24));return e}function $t(){return H.useContext(Zt)}function en(){return H.useContext(Xt)}function K(){return H.useContext(Qt)}var tn={...Nt,items:e=>e.items,hasNullItemLabel:(e,t)=>t?O(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ve(t,e,n)):Ve(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>ye.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends ut{interactions=q(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function q(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function rn(e){return e==null?void 0:`${e}-popup`}function an(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function on(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var sn=V;function cn(e,t,n){let r=e.get(t);if(r!==void 0||n===qe)return r;for(let[r,i]of e)if(Ve(r,t,n))return i}var J=P();function ln(e){let{id:t,onOpenChangeComplete:i,defaultSelectedValue:s=null,selectedValue:c,onSelectedValueChange:f,defaultInputValue:m,inputValue:h,open:g,defaultOpen:_=!1,selectionMode:v,name:y,form:x,disabled:te=!1,readOnly:C=!1,required:w=!1,inputRef:re,grid:ie=!1,items:oe,filteredItems:E,filter:D,filterQuery:se,openOnInputClick:O=!0,autoHighlight:ce=!1,keepHighlight:ue=!1,highlightItemOnHover:fe=!0,loopFocus:he=!0,itemToStringLabel:ge,itemToStringValue:_e,isItemEqualToValue:k=qe,virtualized:ye=!1,inline:Ce=!1,fillInputOnItemPress:we=!0,modal:A=!1,limit:Ee=-1,autoComplete:De=`list`,formAutoComplete:Oe,locale:ke,submitOnItemClick:Ae=!1}=e,{clearErrors:je}=st(),{setDirty:Me,validityData:Ne,setFilled:Pe,name:Le,disabled:ze,setTouched:He,setFocused:Ue,validationMode:We,validation:Ge,setValidityData:Ke}=o(),Je=dt(),Ye=p({id:t}),Xe=sn({locale:ke}),N=Array.isArray(oe)?null:oe;if(N&&typeof N.label!=`function`)throw Error(Tt(100));let P=N?N.data:oe,Qe=N?.value,tt=Qe?void 0:P,nt=H.useMemo(()=>{if(!E||!Qe)return;let e=at(E),t=e.map(Qe),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return cn(n,r,i)}}},[E,Qe]),it=H.useMemo(()=>N?e=>N.label(e,k,e=>{let t=nt?.findItem(e,k);return t==null?S(e,ge):N.itemLabel(t)}):ge,[N,ge,nt,k]),ot=H.useMemo(()=>N?Object.assign(e=>N.itemLabel(e),{selected:e=>S(e,it)}):ge,[N,it,ge]);function ct(e){return S(e,it)}let[ut,pt]=H.useState(!1),[mt,yt]=H.useState(null),xt=H.useRef(mt),St=H.useRef([]),Ct=H.useRef([]),wt=H.useRef(null),R=H.useRef(null),Et=H.useRef(null),Ot=H.useRef(null),jt=H.useRef(null),Mt=H.useRef(null),Nt=H.useRef(!1),Ft=H.useRef(null),zt=H.useRef(null),Bt=H.useRef(null),z=d(()=>({index:-1,query:null})).current,B=H.useRef(null),Ut=H.useRef([]),Wt=H.useRef(null),V=ze||te,Gt=Le??y,U=v===`multiple`,Kt=v===`single`,W=h!==void 0||m!==void 0,G=P!==void 0,$t=E!==void 0,en=G||$t,K;K=ce===`always`?`always`:ce?`input-change`:!1;let[q,rn]=le({controlled:c,default:U?s??be:s,name:`Combobox`,state:`selectedValue`}),ln=H.useMemo(()=>D===null?()=>!0:D===void 0?an(Xe,ot):D,[D,Xe,ot]),un=d(()=>W?m??``:Kt?ct(q):``).current,[Y,dn]=le({controlled:h,default:un,name:`Combobox`,state:`inputValue`}),fn={id:Ye,selectedValue:q,items:tt,inline:Ce,selectionMode:v,name:Gt,form:x,disabled:V,readOnly:C,required:w,grid:ie,virtualized:ye,openOnInputClick:O,itemToStringLabel:it,modal:A,autoHighlight:K,isItemEqualToValue:k,submitOnItemClick:Ae,hasInputValue:W},pn=d(()=>({target:wt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=a({open:g,defaultOpen:_,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:i,actionsRef:e.actionsRef},(e,t)=>new nn({...ne(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:l,id:Ye,selectionMode:v,disabled:V,readOnly:C,isItemEqualToValue:k},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:v===`none`,instantType:void 0,adaptiveOrigin:void 0},{...ae(),handleUnmount:Lt,setInputValue:Lt,setSelectedValue:Lt,setIndices:Lt,handleSelection:Lt,forceMount:Lt,requestSubmit:Lt,listRef:St,labelsRef:Ct,popupRef:wt,emptyRef:Mt,inputRef:R,startDismissRef:Ot,endDismissRef:jt,chipsContainerRef:Ft,clearRef:zt,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:Bt},tn),pn),hn=de(P),gn=!Z&&mt!==null?mt:String(Y).trim(),_n=Kt?ct(q):``,vn=Kt&&!ut&&gn!==``&&on(Xe,_n,gn),yn=se??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!N||N.hasValue(q,k)),Sn=H.useMemo(()=>P?at(P):be,[P]),Cn=H.useMemo(()=>{if(E&&!xn)return E;if(!P)return be;if(hn){let e=P,t=[],n=0;for(let r of e){if(Ee>-1&&n>=Ee)break;let e=Ee>-1?Ee-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;ln(t,bn,ot)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return Ee>-1?Sn.slice(0,Ee):Sn;let e=[];for(let t of Sn){if(Ee>-1&&e.length>=Ee)break;ln(t,bn,ot)&&e.push(t)}return e},[E,xn,P,hn,bn,Ee,ln,ot,Sn]),Q=H.useMemo(()=>{if(nt&&Cn===E)return nt.values;let e=at(Cn);return Qe?e.map(e=>Qe(e)):e},[Cn,E,nt,Qe]);Ht(()=>{Ce&&Z&&G&&v!==`none`&&X.set(`selectedIndex`,ft(Q,q,k,U))});let wn=v===`none`?Y:q,Tn=H.useMemo(()=>v===`none`?wn:Array.isArray(q)?q.map(e=>T(e,_e)):T(q,_e),[wn,_e,v,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!W&&!Nn,In=Fn&&!ut,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&Y===_n,zn=u(An),{openMethod:Bn,triggerProps:Vn}=Pt(Z),Hn=F(()=>Tn);r(Nn?zn:R,Ye,wn,Hn,!V,y);let Un=F(()=>{P?Ct.current=Q.map(ct):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===Be,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:I,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,$e(a,i,{index:n})),o?.(t)}let Gn=F(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=F((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Nt.current=n.reason===ht,n.reason===`input-change`){Z&&mt!==null&&yt(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&pt(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=wt.current;for(let t of At(n.firstElementChild??n)){if(!vt(t)||(e?!M(e,t):t.getAttribute(`role`)===`dialog`))break;if(gt(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=F(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===mt||Y===_n);!e&&(t||Y===``||Rn)&&pt(!1),yt(null),t&&Kn(``,L(ht))}),Jn=F((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Mt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&mt!==null&&qn(n.reason===kt),!t&&ut&&(Kt?($||yt(gn),gn===``&&pt(!1)):U&&($||yt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,L(ht,n.event,void 0,{isItemPress:n.reason===Fe})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(He(!0),Ue(!1),We===`onBlur`))){let e=v===`none`?Y:q;Ge.commit(e)}}),Yn=F((e,t)=>{f?.(e,t),t.isCanceled||(rn(e),(v===`none`&&wt.current&&we||Kt&&!X.state.inputInsidePopup)&&Kn(ct(e),L(t.reason,t.event)))}),Xn=F((e,t)=>{let r=Dt(e),i=Bt.current??e;Bt.current=null;let a=L(Fe,i),o=n(r,`a`)?.getAttribute(`href`);if(o)o.startsWith(`#`)&&X.setOpen(!1,a);else if(U){let e=Array.isArray(q)?q:[],n=It(e,t,k),r=n?Ze(e,t,k):[...e,t];if(Yn(r,a),a.isCanceled||!(R.current&&R.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,L(ht,a.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,a)}else{if(Yn(t,a),a.isCanceled)return;X.setOpen(!1,a)}}),Zn=F(()=>{let e=Et.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=F(()=>{if(pt(!1),yt(null),Gn(v===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!Nt.current){let e=Kt&&!X.state.inputInsidePopup?ct(q):``;R.current&&R.current.value!==e&&Kn(e,L(e===``?ht:I))}}),$n=H.useMemo(()=>$&&On?{current:n(On,`[role="dialog"]`)}:wt,[$,On]);j(()=>{pn.target=$n},[pn,$n]),j(function(){let e=xt.current!==null&&mt===null;if(xt.current=mt,Z&&(!e||!G)||(Z||(Wt.current=null),v===`none`))return;let t=G?Q:Ut.current;Gn({selectedIndex:ft(t,q,k,U)})},[Z,mt,q,v,U,G,Q,k,Gn]),j(()=>{P&&(Ut.current=Q,St.current.length=Q.length)},[P,Q]),j(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=F(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=en?Q:Ut.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=R.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||ve(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(Y).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||R.current&&R.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ut.current,i=bt(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?ft(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,I);return}let r=e[n],i=z.value,a=Ve(r,i,k);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=bt(Q,i,k);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,I),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,I)});j(er,[En,K,er,z,Ln,en,Q,$,Z,$n,X,Y]),j(()=>{Pe(v===`none`?String(Y)!==``:U?Array.isArray(q)&&q.length>0:q!=null)},[Pe,v,Y,q,U]),H.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&pt(!0)}function nr(){Z&&mt!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,L(I)))}function ar(){v!==`none`&&(je(Gt),Me(et(q,Ne.initialValue,k)),Ge.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){v===`none`&&(je(Gt),Me(Y!==Ne.initialValue),Ge.change(Y))}Vt(gn,tr),Vt(Z,nr),Vt(q,ar),Vt(_n,or),Vt(P,or),Vt(Y,sr);let cr=ie?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=C?`none`:De),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,De,C]),pr=pe(X.interactions,{enabled:!V&&O,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:rt}),mr=b(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Dt(e);return!M(An,t)&&!M(zt.current,t)&&!M(Ft.current,t)&&!M(Mn,t)}}),hr=Te(X.interactions,{enabled:!V,id:Ye,listRef:St,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:he,allowEscape:he&&!K,focusItemOnOpen:ut||v===`none`&&!K?!1:`auto`,focusItemOnHover:fe,resetOnPointerLeave:!ue,orientation:ie?`horizontal`:void 0,rtl:Je===`rtl`,disabledIndices:be,grid:ie?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(U?!et(q,r,k):Ve(q,r,k)))||Gn({activeIndex:e,type:n&&!t?_t:ee(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>Ie(hr.reference,{onKeyDown(e){ie&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,ie,X]),_r=H.useMemo(()=>Ie(lt,mr.floating),[mr.floating]),vr=H.useMemo(()=>Ie(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:l,id:Ye,selectionMode:v,disabled:V,readOnly:C,isItemEqualToValue:k}},[hr.item,Ye,v,V,C,k]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Ht(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};j(()=>{X.update({...xr,inputOwnsFormValue:v===`none`&&(Ce||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=xe(re,Ge.inputRef,Et),Cr=H.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:T(wn,_e),[wn,_e]),Tr=U&&Array.isArray(q)&&q.length>0,Er=!U&&!(v===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=T(e,_e);return(0,J.jsx)(`input`,{type:`hidden`,form:x,name:Gt,value:t,disabled:V},t)}),[U,q,x,Gt,_e,V]),kr=(0,J.jsxs)(H.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...Ge.getValidationProps(V,{onFocus(){Nn?An?.focus():(R.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||C)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=L(I,e.nativeEvent),i=()=>Ut.current.findIndex(e=>T(e,_e).toLowerCase()===n||ct(e).toLowerCase()===n);function a(){if(v===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=Ct.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),P&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:Ye&&Dr==null?`${Ye}-hidden-input`:void 0,form:x,name:Dr,type:Re(Ke!==Lt,Gt,Oe,w,re),autoComplete:Oe,disabled:V,required:w&&!Tr,readOnly:C,value:wr,ref:Sr,style:Dr?Rt:Se,onInvalid:me,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:V,children:kr})})})})})}function un(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(ln,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function Y(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?ge(a,o,i):g(a,o,i)),(0,J.jsx)(H.Fragment,{children:d})}var dn=`data-popup-side`,fn=`data-list-empty`,pn={...y,...C,popupSide:e=>e?{[dn]:e}:null,listEmpty:e=>e?{[fn]:``}:null},X=H.createContext(void 0);function Z(){return H.useContext(X)}var mn=H.createContext(void 0);function hn(e){let t=H.useContext(mn);if(t===void 0&&!e)throw Error(Tt(21));return t}var gn=H.forwardRef(function(e,t){let n=W(),{buttonRef:r,getButtonProps:i}=c({native:!1}),a=xe(t,r);function o(e){n.setOpen(!1,L(St,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:Rt})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return G().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:a,style:s,...c}=e,{state:l,disabled:u,setTouched:d,validationMode:p,validation:m}=o(),{labelId:h}=te(),g=Z(),v=!!hn(!0),y=W(),b=$t(),x=dt(),S=y.useState(`required`),ne=K(),C=y.useState(`readOnly`),w=y.useState(`name`),re=y.useState(`form`),T=y.useState(`selectionMode`),ae=y.useState(`autoHighlight`),oe=y.useState(`inputProps`),E=y.useState(`triggerProps`,!0),D=y.useState(`open`),se=y.useState(`mounted`),O=y.useState(`selectedValue`),ce=y.useState(`id`),le=y.useState(`inline`),ue=y.useState(`modal`),de=!!ae,fe=_n(y),pe=u||ne||i,me=vn(),he=ie(pe,y.context.inputRef),ge=v||le,_e=!ge||ue,ve=f(a??(ge?void 0:ce)),ye=v?_:l,[be,xe]=H.useState(null),Se=H.useRef(!1),Ce=H.useRef(null);j(()=>{D||(Ce.current=null)},[D]);let we=T===`none`&&!v,Te=F(e=>{let t=v||y.state.inline;t&&!y.state.hasInputValue&&y.context.setInputValue(``,L(I)),y.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:we})}),Ee=v?c:m.getValidationProps(pe,c);function De(e){y.context.setIndices({activeIndex:null,selectedIndex:null,type:ee(e),event:e})}let Oe={...ye,open:D,disabled:pe,readOnly:C,popupSide:fe,listEmpty:me},Ae=z(`input`,e,{state:Oe,ref:[t,y.context.inputRef,Te],props:[oe,E,{value:be??b,"aria-readonly":C||void 0,"aria-required":S||void 0,"aria-labelledby":h,disabled:pe,readOnly:C,required:T===`none`?S:void 0,form:re,...we&&w&&{name:w},id:ve,onFocus(){if(he(!0),!le)return;let e=Ce.current;Ce.current=null,e!=null&&Object.hasOwn(y.context.valuesRef.current,e)&&y.context.setIndices({activeIndex:e})},onBlur(){d(!0),he(!1);let e=y.state.activeIndex;if(le&&e!==null&&ae!==`always`&&(Ce.current=e,y.context.setIndices({activeIndex:null})),p===`onBlur`){let e=T===`none`?b:O;m.commit(e)}},onCompositionStart(e){tt||(Se.current=!0,xe(e.currentTarget.value))},onCompositionEnd(e){Se.current=!1;let t=e.currentTarget.value;xe(null),y.context.setInputValue(t,L(kt,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=Se.current||!r;function a(e){!C&&!pe&&e&&i&&(y.setOpen(!0,L(kt,t)),de||De(t))}if(Se.current){let n=e.currentTarget.value;xe(n),n===``&&!y.state.openOnInputClick&&!y.state.inputInsidePopup&&y.setOpen(!1,L(ht,t));let r=n.trim(),i=de&&r!==``;a(r),D&&y.state.activeIndex!==null&&!i&&De(t);return}let o=L(kt,t);if(y.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=L(ht,t);s&&!y.state.inputInsidePopup&&(T===`single`&&y.context.setSelectedValue(null,c),y.state.openOnInputClick||y.setOpen(!1,c)),a(e.currentTarget.value.trim()),D&&y.state.activeIndex!==null&&!de&&De(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(pe||C){C&&e.key===`Enter`&&D&&y.state.activeIndex!==null&&A(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=x===`rtl`;if(e.key===`Home`){A(e);let n=Ct&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){A(e);let i=Ct&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!se&&e.key===`Escape`){let t=T===`multiple`&&Array.isArray(O)?O.length===0:O===null,n=L(ke,e.nativeEvent),r=T===`multiple`?[]:null;y.context.setInputValue(``,n),y.context.setSelectedValue(r,n),t||y.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(O)&&O.length>0){let t=g.current.length,n=t>0?t-1:O.length-1,r=O.filter((e,t)=>t!==n);De(e.nativeEvent),y.context.setSelectedValue(r,L(I,e.nativeEvent))}else if(g&&e.key===yn(x)[0]&&(t.selectionStart??0)===0&&O.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&D&&t.value===``)A(e),y.state.activeIndex!==null&&xn(y,y.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&D){let t=y.state.activeIndex,n=e.nativeEvent;if(t===null){if(le)return;y.setOpen(!1,L(I,n));return}A(e),xn(y,t,n)}}}},Ee],stateAttributesMapping:pn}),je=v?(0,J.jsx)(B.Provider,{value:k,children:Ae}):Ae;return(0,J.jsxs)(H.Fragment,{children:[D&&_e&&(0,J.jsx)(gn,{ref:y.context.startDismissRef}),je]})});function Cn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=Dt(e.nativeEvent),a=We(i)?i:null;a&&!M(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||x(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,L(rt,e.nativeEvent))))}var Q=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:s}=o(),c=W(),l=c.useState(`open`),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`hasSelectedValue`),p=c.useState(`selectionMode`),m=_n(c),h=u,g=vn(),_=p!==`none`&&!f,v={...s,open:l,disabled:h,readOnly:d,popupSide:m,listEmpty:g,placeholder:_},y=c.useStateSetter(`inputGroupElement`);return z(`div`,e,{ref:[t,y],props:[{role:`group`,onMouseDown(e){Cn(e,c,h,e=>M(c.context.chipsContainerRef.current,e))}},a],state:v,stateAttributesMapping:pn})}),wn=H.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:l,style:u,...d}=e,{state:f,disabled:m,setTouched:h,validationMode:g,validation:_}=o(),{labelId:v}=te(),y=W(),ee=y.useState(`selectionMode`),b=K(),x=y.useState(`readOnly`),S=y.useState(`required`),ne=y.useState(`positionerElement`),C=y.useState(`listElement`),w=y.useState(`popupElementId`),re=y.useState(`triggerProps`,!0),T=y.useState(`inputInsidePopup`),ae=y.useState(`id`),oe=y.useState(`labelId`),E=y.useState(`open`),D=y.useState(`selectedValue`),se=y.useState(`activeIndex`),O=y.useState(`selectedIndex`),ce=y.useState(`hasSelectedValue`),le=$t(),ue=Me(),de=m||b||a,fe=vn(),me=_n(y),he=H.useRef(null),ge=ie(de,he);p({id:T?l:void 0});let _e=T?l??ae:l,ve=Et(v,oe),k;E&&T?k=w??rn(ae):E&&(k=C?.id);let ye=H.useRef(``);function be(e){ye.current=e.pointerType}let{reference:xe}=we(y.interactions,{enabled:!E&&!x&&!b&&ee===`single`,listRef:y.context.labelsRef,activeIndex:se,selectedIndex:O,onMatch(e){let t=y.context.valuesRef.current[e];t!==void 0&&y.context.setSelectedValue(t,L(I))}}),{reference:Se}=pe(y.interactions,{enabled:!b,event:`mousedown`,stickIfOpen:!1}),{buttonRef:Ce,getButtonProps:Te}=c({native:i,disabled:de}),De={...f,readOnly:x,open:E,disabled:de,popupSide:me,listEmpty:fe,placeholder:ee!==`none`&&!ce},Oe=y.useStateSetter(`triggerElement`);return z(`button`,e,{ref:[t,Ce,he,Oe],state:De,props:[re,Se,xe,{id:_e,tabIndex:T?0:-1,role:T?`combobox`:void 0,"aria-expanded":E,"aria-haspopup":T?`dialog`:`listbox`,"aria-controls":k,"aria-required":T&&S||void 0,"aria-readonly":T&&x||void 0,"aria-labelledby":ve,onPointerDown:be,onPointerEnter:be,onFocus(){ge(!0),de||ue.start(0,y.context.forceMount)},onBlur(e){if(!M(ne,e.relatedTarget)&&(h(!0),ge(!1),g===`onBlur`)){let e=ee===`none`?le:D;_.commit(e)}},onMouseDown(e){if(de||(T||y.interactions.set(`anchorElement`,e.currentTarget),y.context.forceMount(),ye.current!==`touch`&&(y.context.inputRef.current?.focus(),T||e.preventDefault()),E))return;let t=pt(e.currentTarget);function n(e){let t=y.state.triggerElement;if(!t)return;let n=Dt(e),r=y.state.positionerElement,i=y.state.listElement;M(t,n)||M(r,n)||M(i,n)||s(e,t)||y.setOpen(!1,L(Ee,e))}T&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(A(e),y.setOpen(!0,L(R,e.nativeEvent)),y.context.inputRef.current?.focus())}},_.getValidationProps(de,d),Te],stateAttributesMapping:pn})}),Tn=H.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=G(),r=H.useContext(Tn)||n;return(0,J.jsx)(H.Fragment,{children:r.map(t)})}var Dn=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=W(),l=!!hn(!0),{filteredItems:u,hasItems:d}=G(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,y=u.length===0,ee=c.useStateSetter(`positionerElement`),b=c.useStateSetter(`listElement`),x=H.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(En,{children:o}):o,[o]),te={empty:y},S=c.useState(`defaultPopupId`),ne=z(`div`,e,{state:te,ref:[t,b,l?null:ee],props:[h,{children:x,tabIndex:-1,id:S,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;A(e),xn(c,t,e.nativeEvent)}}},s]});if(g)return ne;let C=d&&!_?void 0:c.context.labelsRef;return(0,J.jsx)(E,{elementsRef:c.context.listRef,labelsRef:C,children:ne})}),On=H.createContext(void 0);function kn(){let e=H.useContext(On);if(e===void 0)throw Error(Tt(20));return e}var An=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=W(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(On.Provider,{value:n,children:(0,J.jsx)(je,{ref:t,...r})}):null}),jn=H.forwardRef(function(e,t){let n=W(),r=kn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=vn(),{element:f,positioning:p,open:m,mounted:h}=Ke(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??_e,lazyFlip:!0},state:{empty:d}});return ze(m&&i,a===`touch`,o,s),j(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(mn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(Qe,{inert:Xe(!m),cutout:l??c??s}),f]})}),Mn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=W(),l=hn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),g=c.useState(`inputInsidePopup`),_=c.useState(`inputElement`),v=c.useState(`modal`),y=c.useState(`id`),ee=vn(),b=s.id??(g?rn(y):void 0);j(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||b),()=>{c.set(`popupElementId`,void 0)}),[c,b]),ot({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let x={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:ee,instant:p},te=z(`div`,e,{state:x,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:b,role:g?`dialog`:`presentation`,onFocus(e){let t=Dt(e.nativeEvent);f!==`touch`&&(M(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},yt(h),s],stateAttributesMapping:De}),S=a===void 0?g?e=>e===`touch`?c.context.popupRef.current:_:!1:a,ne=o??(g?void 0:!1),C=!g||v;return(0,J.jsx)(Mt,{store:c.interactions,disabled:!u,modal:C,openInteractionType:f,initialFocus:S,returnFocus:ne,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(H.Fragment,{children:[te,C&&(0,J.jsx)(gn,{ref:c.context.endDismissRef})]})})}),$=H.createContext(void 0),Nn=H.createContext(!1);function Pn(){return H.useContext(Nn)}var Fn=Ot(t(),1);function In(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:l=null,index:u,disabled:d=!1,nativeButton:f=!1,...p}=t,m=Ce({guess:!0,index:u}),h=W(),g=Pn(),_=en(),{props:v,id:y,selectionMode:ee,disabled:b,readOnly:x,isItemEqualToValue:te}=h.useState(`itemRoot`),S=b||d,ne=ee!==`none`,C=u??i??m.index,w=C!==-1,re=h.useState(`isActive`,C),ie=h.useState(`isSelected`,l),T=H.useRef(null),ae=y!=null&&w?`${y}-${C}`:void 0,oe=!!ie&&ne;j(()=>{if(!w||!r&&u==null)return;let e=h.context.listRef.current;return e[C]=T.current,()=>{delete e[C]}},[w,r,C,u,h]),j(()=>{if(!w||_)return;let e=h.context.valuesRef.current;return e[C]=l,()=>{delete e[C]}},[w,_,C,l,h]),j(()=>{if(!w||_)return;let e=h.state.selectedValue,t=h.state.selectedIndex;h.state.selectionMode===`multiple`&&Array.isArray(e)?t=Ne(C,l,h.context.valuesRef.current,e,te,t):Ve(l,e,te)&&(t=C),h.set(`selectedIndex`,t)},[w,_,h,C,l,te]);let{getButtonProps:E,buttonRef:D}=c({disabled:S,focusableWhenDisabled:!0,native:f,composite:!0}),se={disabled:S,selected:oe,highlighted:re};function O(e){function t(){h.context.handleSelection(e,l)}h.state.submitOnItemClick?(Fn.flushSync(t),h.context.requestSubmit()):t()}let ce={id:ae,role:g?`gridcell`:`option`,"aria-selected":ne?oe:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(h.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){S||x||O(e.nativeEvent)},onMouseUp(e){let t=h.context.pointerDownItemRef.current===e.currentTarget;h.context.pointerDownItemRef.current=null,S||x||e.button!==0||t||!re||O(e.nativeEvent)}},le=z(`div`,t,{ref:[D,n,m.ref,T],state:se,props:[v,ce,p,E]});return(0,J.jsx)($.Provider,{value:oe,children:le})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=G(),a=t.value??null,o=bt(i,a,r);return(0,J.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,J.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=o.useState(`hasSelectionChips`),c=H.useRef([]),u=z(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:l,{onMouseDown(e){Cn(e,o,o.state.disabled)}},a]});return(0,J.jsx)(X.Provider,{value:c,children:(0,J.jsx)(E,{elementsRef:c,children:u})})}),Bn=H.createContext(void 0);function Vn(){let e=H.useContext(Bn);if(e===void 0)throw Error(Tt(17));return e}var Hn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=Z(),c=dt(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=Ce();function m(e){let t=p,[n,r]=yn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(p,d.length),A(e),Fn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:_t,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),L(I,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(A(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(A(e),Fn.flushSync(()=>{o.setOpen(!0,L(R,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=z(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Bn.Provider,{value:p,children:h})}),Un=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,l=W(),u=Vn(),d=l.useState(`disabled`),f=l.useState(`readOnly`),p=l.useState(`selectedValue`),m=l.useState(`isItemEqualToValue`),h=d||i,{buttonRef:g,getButtonProps:_}=c({native:a,disabled:h||f,focusableWhenDisabled:!0}),y={disabled:h};function b(e){let t=e.nativeEvent,n=L(v,t),r=l.state.activeIndex;if(r!=null){let e=bt(l.context.valuesRef.current,p[u],m);e!==-1&&r===e&&l.context.setIndices({activeIndex:null,type:ee(t),event:t})}return l.context.setSelectedValue(p.filter((e,t)=>t!==u),n),l.context.inputRef.current?.focus(),n}return z(`button`,e,{ref:[t,g],state:y,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){b(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||b(e).isPropagationAllowed||A(e)}},s,_]})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=G(),c=W(),l=Kt(),u=s.length===0?a:null;return z(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...Ae,...re},Kn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:s=!1,style:l,...u}=e,{disabled:d}=o(),f=W(),p=f.useState(`selectionMode`),m=f.useState(`disabled`),h=f.useState(`readOnly`),g=f.useState(`open`),_=f.useState(`selectedValue`),v=f.useState(`hasSelectionChips`),y=$t(),b=!1;b=p===`none`?y!==``:p===`single`?_!=null:v;let x=d||m||i,{buttonRef:te,getButtonProps:S}=c({native:a,disabled:x}),{mounted:ne,transitionStatus:C,setMounted:re}=ce(b),ie={disabled:x,visible:b,open:g,transitionStatus:C};ot({open:b,ref:f.context.clearRef,onComplete(){b||re(!1)}});let T=z(`button`,e,{state:ie,ref:[t,te,f.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(x||h)return;let t=ee(e);f.context.setInputValue(``,L(w,e.nativeEvent)),p===`none`?f.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(f.context.setSelectedValue(Array.isArray(_)?[]:null,L(w,e.nativeEvent)),f.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),f.context.inputRef.current?.focus()}},u,S],stateAttributesMapping:Gn});return s||ne?T:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,J.jsx)(Ue,{children:(0,J.jsx)(un,{autoHighlight:e,...t})})}var Yn=Y;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:a,style:o,ref:s,...c}){let l=Oe(qn,{clear:r,open:i});return(0,J.jsx)(Q,{className:Ye(`ui-combobox`,a),style:o,render:(0,J.jsx)(fe,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":l.clear,children:(0,J.jsx)(zt,{icon:D,size:ct[e]})}),(0,J.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${Ut}`,"aria-label":l.open,children:(0,J.jsx)(zt,{icon:xt,size:ct[e]})})]})}),children:(0,J.jsx)(Sn,{ref:nt(s),className:`ui-field-box__control`,...c})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=nt(i);return(0,J.jsx)(Q,{className:Ye(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(fe,{size:`large`}),children:(0,J.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(Y,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Sn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=Oe(qn,{remove:e});return(0,J.jsxs)(Hn,{className:Ye(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${Ut}`,"aria-label":i.remove,children:(0,J.jsx)(zt,{icon:D,size:12})})]})}function $n({size:e=`regular`,leading:t,className:n,children:r,ref:a,...o}){return(0,J.jsxs)(wn,{ref:nt(a),className:i(e,n),...o,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,J.jsx)(zt,{icon:xt,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:s,children:c,...l}){let u=Oe(qn),[d,f]=mt();return(0,J.jsx)(An,{container:wt(o),children:(0,J.jsx)(jn,{ref:f,className:Ye(`ui-option-positioner`,d),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)(Mn,{className:he(s),...l,children:[r!==void 0&&(0,J.jsx)(fe,{className:`ui-combobox-search`,leading:(0,J.jsx)(zt,{icon:m}),children:(0,J.jsx)(Sn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Wn,{className:`ui-combobox-empty`,children:i??u.empty}),(0,J.jsx)(se,{children:(0,J.jsx)(Dn,{className:`ui-option-list`,children:c})}),a!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function tr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(Rn,{className:ue(r),...a,children:(0,J.jsx)(it,{icon:e,tag:t,description:n,text:h(i),label:i})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=jt({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=Ge(rr);return(0,J.jsxs)(Jn,{items:e.cities,children:[(0,J.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=Ge(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=Ge(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=Ge(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,J.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,J.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,J.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,J.jsx)(er,{search:t.byName,empty:t.none,foot:(0,J.jsx)(oe,{tone:`plain`,size:`small`,leading:(0,J.jsx)(zt,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=Ge(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,H.useState)(t.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,J.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)(Qn,{children:e.label},e.value))}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=Ge(rr);return(0,J.jsxs)(Je,{children:[(0,J.jsx)(N,{id:`basic`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.typing,note:e.typingNote,of:ir}),(0,J.jsx)(N,{id:`chosen`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.chosen,of:ar}),(0,J.jsx)(N,{id:`disabled`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:or}),(0,J.jsx)(N,{id:`owner`,code:{ja:`import { Plus } from "lucide-react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.inside,note:e.insideNote,of:sr}),(0,J.jsx)(N,{id:`guests`,code:{ja:`import { useState } from "react";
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