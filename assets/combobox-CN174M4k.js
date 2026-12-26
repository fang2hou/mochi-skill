import{t as e}from"./plus-22va8dck.js";import{$a as t,Ac as n,An as r,Ao as i,Bc as a,Bi as o,Cc as s,Cl as c,Cs as l,Dc as u,Ds as d,Ec as f,Fn as p,Fo as m,Fs as h,Go as g,Hc as _,Hi as v,Hn as y,Ho as ee,Hs as b,In as x,Io as te,Ja as S,Jo as ne,Ko as C,Lc as w,Lo as T,Mi as re,Mn as E,Mo as ie,Ms as D,Nc as ae,Ni as O,Nn as oe,No as k,Ns as se,Oc as ce,Oo as le,Pc as ue,Pn as A,Po as j,Qa as de,Qo as fe,Rc as pe,Ro as me,Sa as he,Sc as ge,Sl as _e,So as ve,Ss as ye,Tc as be,Ts as xe,Uc as Se,Ui as Ce,Un as we,Uo as Te,Vc as Ee,Vi as De,Vn as Oe,Wc as ke,Wo as M,Xa as Ae,Xc as je,Xo as Me,Yo as Ne,Za as Pe,_c as Fe,_r as Ie,_t as Le,bc as Re,bo as ze,bs as Be,cc as Ve,ci as He,cs as Ue,ct as We,ds as Ge,dt as Ke,eo as qe,es as Je,fa as Ye,ft as Xe,g as Ze,gc as Qe,gt as $e,h as et,hl as tt,ht as nt,ic as rt,io as it,jc as at,ji as ot,jn as st,jo as ct,ko as lt,ks as ut,lc as dt,lo as N,ls as P,lt as ft,ms as pt,mt,no as ht,ns as gt,oc as _t,oi as vt,os as yt,pc as bt,pt as xt,qa as St,qo as Ct,rc as wt,ro as Tt,so as Et,ss as F,st as Dt,tc as Ot,tl as kt,to as I,ts as At,uc as jt,uo as Mt,us as Nt,ut as Pt,vc as L,vo as Ft,vt as It,ws as Lt,xc as Rt,xl as zt,xo as Bt,yc as Vt,ys as Ht,yt as Ut,zi as R,zn as z,zo as Wt}from"./index-m7bek6sq.js";var Gt=new Map;function B(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${Ie(t)}|${JSON.stringify(r)}`,a=Gt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=p(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=p(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=p(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Gt.set(i,s),s}var V=c(_e(),1),Kt=`⁠`;function H(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function qt(e=!0){let t=h(),n=V.useRef(null);return V.useEffect(()=>{if(!e||s)return;let r=n.current;if(r==null)return;let i=H(r);if(i==null)return;let a=i.data,o=`${a}${Kt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function Jt(e,t,n,r,i,a,o,s,c,l=2){let u=me(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return Wt(n.current,u)?void 0:u}var Yt=V.createContext(void 0),Xt=V.createContext(void 0),Zt=V.createContext(!1),Qt=V.createContext(``),$t=V.createContext(!1);function U(){let e=V.useContext(Yt);if(!e)throw Error(be(22));return e}function W(){let e=V.useContext(Xt);if(!e)throw Error(be(24));return e}function en(){return V.useContext(Qt)}function tn(){return V.useContext(Zt)}function G(){return V.useContext($t)}var nn={...Pt,items:e=>e.items,hasNullItemLabel:(e,t)=>t?st(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ke(t,e,n)):Ke(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>gt.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},rn=class extends ft{interactions=K(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function K(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function an(e){return e==null?void 0:`${e}-popup`}function on(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function sn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var cn=B;function ln(e,t,n){let r=e.get(t);if(r!==void 0||n===Xe)return r;for(let[r,i]of e)if(Ke(r,t,n))return i}var q=ae();function un(e){let{id:n,onOpenChangeComplete:i,defaultSelectedValue:o=null,selectedValue:s,onSelectedValueChange:c,defaultInputValue:m,inputValue:h,open:v,defaultOpen:y=!1,selectionMode:b,name:w,form:re,disabled:ae=!1,readOnly:O=!1,required:oe=!1,inputRef:k,grid:le=!1,items:ue,filteredItems:A,filter:j,filterQuery:fe,openOnInputClick:me=!0,autoHighlight:ge=!1,keepHighlight:_e=!1,highlightItemOnHover:ve=!0,loopFocus:xe=!0,itemToStringLabel:Ce,itemToStringValue:De,isItemEqualToValue:M=Xe,virtualized:Ae=!1,inline:je=!1,fillInputOnItemPress:Me=!0,modal:Ne=!1,limit:Ie=-1,autoComplete:Le=`list`,formAutoComplete:Re,locale:ze,submitOnItemClick:Ve=!1}=e,{clearErrors:He}=St(),{setDirty:Ue,validityData:Ge,setFilled:qe,name:Ye,disabled:Ze,setTouched:et,setFocused:tt,validationMode:rt,validation:ot,setValidityData:st}=it(),ct=ie(),lt=t({id:n}),dt=cn({locale:ze}),N=Array.isArray(ue)?null:ue;if(N&&typeof N.label!=`function`)throw Error(be(100));let P=N?N.data:ue,ft=N?.value,pt=ft?void 0:P,ht=V.useMemo(()=>{if(!A||!ft)return;let e=r(A),t=e.map(ft),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return ln(n,r,i)}}},[A,ft]),gt=V.useMemo(()=>N?e=>N.label(e,M,e=>{let t=ht?.findItem(e,M);return t==null?p(e,Ce):N.itemLabel(t)}):Ce,[N,Ce,ht,M]),_t=V.useMemo(()=>N?Object.assign(e=>N.itemLabel(e),{selected:e=>p(e,gt)}):Ce,[N,gt,Ce]);function vt(e){return p(e,gt)}let[bt,wt]=V.useState(!1),[Tt,Et]=V.useState(null),F=V.useRef(Tt),Dt=V.useRef([]),Ot=V.useRef([]),kt=V.useRef(null),I=V.useRef(null),jt=V.useRef(null),Mt=V.useRef(null),Nt=V.useRef(null),Pt=V.useRef(null),Ft=V.useRef(!1),Rt=V.useRef(null),zt=V.useRef(null),Bt=V.useRef(null),R=ke(()=>({index:-1,query:null})).current,z=V.useRef(null),Wt=V.useRef([]),Gt=V.useRef(null),B=Ze||ae,Kt=Ye??w,H=b===`multiple`,qt=b===`single`,U=h!==void 0||m!==void 0,W=P!==void 0,en=A!==void 0,tn=W||en,G;G=ge===`always`?`always`:ge?`input-change`:!1;let[K,an]=Pe({controlled:s,default:H?o??a:o,name:`Combobox`,state:`selectedValue`}),un=V.useMemo(()=>j===null?()=>!0:j===void 0?on(dt,_t):j,[j,dt,_t]),dn=ke(()=>U?m??``:qt?vt(K):``).current,[J,fn]=Pe({controlled:h,default:dn,name:`Combobox`,state:`inputValue`}),pn={id:lt,selectedValue:K,items:pt,inline:je,selectionMode:b,name:Kt,form:re,disabled:B,readOnly:O,required:oe,grid:le,virtualized:Ae,openOnInputClick:me,itemToStringLabel:gt,modal:Ne,autoHighlight:G,isItemEqualToValue:M,submitOnItemClick:Ve,hasInputValue:U},mn=ke(()=>({target:kt,get current(){return this.target.current}})).current,{store:Y,open:X,transitionStatus:hn}=ne({open:v,defaultOpen:y,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:i,actionsRef:e.actionsRef},(e,t)=>new rn({...Je(t),...e,...pn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Ee,id:lt,selectionMode:b,disabled:B,readOnly:O,isItemEqualToValue:M},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:b===`none`,instantType:void 0,adaptiveOrigin:void 0},{...At(),handleUnmount:_,setInputValue:_,setSelectedValue:_,setIndices:_,handleSelection:_,forceMount:_,requestSubmit:_,listRef:Dt,labelsRef:Ot,popupRef:kt,emptyRef:Pt,inputRef:I,startDismissRef:Mt,endDismissRef:Nt,chipsContainerRef:Rt,clearRef:zt,valuesRef:Wt,pointerDownItemRef:Gt,selectionEventRef:Bt},nn),mn),gn=E(P),Z=!X&&Tt!==null?Tt:String(J).trim(),_n=qt?vt(K):``,vn=qt&&!bt&&Z!==``&&sn(dt,_n,Z),yn=fe??Z,bn=vn?``:yn,xn=W&&en&&vn&&(!N||N.hasValue(K,M)),Sn=V.useMemo(()=>P?r(P):a,[P]),Cn=V.useMemo(()=>{if(A&&!xn)return A;if(!P)return a;if(gn){let e=P,t=[],n=0;for(let r of e){if(Ie>-1&&n>=Ie)break;let e=Ie>-1?Ie-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;un(t,bn,_t)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return Ie>-1?Sn.slice(0,Ie):Sn;let e=[];for(let t of Sn){if(Ie>-1&&e.length>=Ie)break;un(t,bn,_t)&&e.push(t)}return e},[A,xn,P,gn,bn,Ie,un,_t,Sn]),Q=V.useMemo(()=>{if(ht&&Cn===A)return ht.values;let e=r(Cn);return ft?e.map(e=>ft(e)):e},[Cn,A,ht,ft]);Ut(()=>{je&&X&&W&&b!==`none`&&Y.set(`selectedIndex`,mt(Q,K,M,H))});let wn=b===`none`?J:K,Tn=V.useMemo(()=>b===`none`?wn:Array.isArray(K)?K.map(e=>x(e,De)):x(K,De),[wn,De,b,K]),En=Y.useState(`activeIndex`),Dn=Y.useState(`selectedIndex`),On=Y.useState(`positionerElement`),kn=Y.useState(`listElement`),An=Y.useState(`triggerElement`),jn=Y.useState(`inputElement`),Mn=Y.useState(`inputGroupElement`),$=Y.useState(`inline`),Nn=Y.useState(`inputInsidePopup`),Pn=Y.useState(`inputOwnsFormValue`),Fn=qt&&!U&&!Nn,In=Fn&&!bt,Ln=tn&&(X||$)?In?_n:yn:null,Rn=qt&&!Nn&&J===_n,zn=g(An),{openMethod:Bn,triggerProps:Vn}=te(X),Hn=u(()=>Tn);S(Nn?zn:I,lt,wn,Hn,!B,w);let Un=u(()=>{P?Ot.current=Q.map(vt):Y.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&R.index===-1)return;R.value=t,R.index=n,r!==void 0&&(R.pointer=r===ut,R.query=n===-1||r===`none`?null:Ln,R.selection=K);let a=i&&r?r:d,o=R.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,se(a,i,{index:n})),o?.(t)}let Gn=u(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),Y.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Wt.current[n],n??-1,e.type||`none`,e.event)}),Kn=u((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Ft.current=n.reason===Be,n.reason===`input-change`){X&&Tt!==null&&Et(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&wt(!0),z.current={hasQuery:e};let n=Y.state.listElement;if(!Y.state.virtualized&&n){let e=kt.current;for(let t of ce(n.firstElementChild??n)){if(!at(t)||(e?!L(e,t):t.getAttribute(`role`)===`dialog`))break;if(he(t)){t.scrollTop=0;break}}}e&&G&&Y.state.activeIndex==null&&(X||$)&&Y.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&Y.state.inputInsidePopup&&(z.current={hasQuery:!1,selection:!0});fn(t)}}),qn=u(e=>{let t=!e&&Nn&&!$&&J!==``&&(String(J).trim()===Tt||J===_n);!e&&(t||J===``||Rn)&&wt(!1),Et(null),t&&Kn(``,D(Be))}),Jn=u((t,n)=>{if(n.reason===`escape-key`&&W&&Q.length===0&&!Pt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),z.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(z.current=null),!n.isCanceled&&(R.openedByKey=t&&n.reason===`list-navigation`,t&&Tt!==null&&qn(n.reason===Ht),!t&&bt&&(qt?($||Et(Z),Z===``&&wt(!1)):H&&($||Et(Z),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,D(Be,n.event,void 0,{isItemPress:n.reason===l})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(et(!0),tt(!1),rt===`onBlur`))){let e=b===`none`?J:K;ot.commit(e)}}),Yn=u((e,t)=>{c?.(e,t),t.isCanceled||(an(e),(b===`none`&&kt.current&&Me||qt&&!Y.state.inputInsidePopup)&&Kn(vt(e),D(t.reason,t.event)))}),Xn=u((e,t)=>{let n=Vt(e),r=Bt.current??e;Bt.current=null;let i=D(l,r),a=Fe(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&Y.setOpen(!1,i);else if(H){let e=Array.isArray(K)?K:[],n=It(e,t,M),r=n?$e(e,t,M):[...e,t];if(Yn(r,i),i.isCanceled||!(I.current&&I.current.value.trim()!==``))return;if(Y.state.inputInsidePopup){Kn(``,D(Be,i.event,void 0,{isItemPress:!0}));let e=z.current;e&&!n&&(e.toggledValue=t)}else Y.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;Y.setOpen(!1,i)}}),Zn=u(()=>{let e=jt.current?.form??Y.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=u(()=>{if(wt(!1),Et(null),Gn(b===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),qt||H&&!Ft.current){let e=qt&&!Y.state.inputInsidePopup?vt(K):``;I.current&&I.current.value!==e&&Kn(e,D(e===``?Be:d))}}),$n=V.useMemo(()=>$&&On?{current:Fe(On,`[role="dialog"]`)}:kt,[$,On]);f(()=>{mn.target=$n},[mn,$n]),f(function(){let e=F.current!==null&&Tt===null;if(F.current=Tt,X&&(!e||!W)||(X||(Gt.current=null),b===`none`))return;let t=W?Q:Wt.current;Gn({selectedIndex:mt(t,K,M,H)})},[X,Tt,K,b,H,W,Q,M,Gn]),f(()=>{P&&(Wt.current=Q,Dt.current.length=Q.length)},[P,Q]),f(()=>{!X&&z.current?.hasQuery&&(z.current=null)},[X]);let er=u(()=>{if((R.query!==Ln||z.current)&&(R.query=null),!X&&$&&$n.current){R.query=null,z.current=null;return}let e=tn?Q:Wt.current,t=z.current;if(t){let n=X||$||Y.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=I.current;!G||String(J).trim()===``||$&&G!==`always`&&(!t||Qe(t.ownerDocument)!==t)?z.current=null:n&&(e[0]!==void 0||!tn)&&(Y.set(`activeIndex`,0),z.current=null)}else if(String(J).trim()===``&&(z.current=null,n)){let e=t.selection;G===`always`&&!e&&Y.state.selectionMode===`none`&&Y.set(`activeIndex`,0),queueMicrotask(()=>{if(!Y.select(`open`)&&(!Y.state.inline||$n.current)||I.current&&I.current.value.trim()!==``)return;let n=Y.state.selectedValue,r=Y.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:Y.state.selectionMode!==`none`&&n!=null){let e=tn?Q:Wt.current,i=xt(e,t.toggledValue,Y.state.isItemEqualToValue);Y.set(`activeIndex`,i===-1?mt(e,n,Y.state.isItemEqualToValue,r):i)}else e?Y.set(`activeIndex`,null):G===`always`&&Y.set(`activeIndex`,0)})}}if(!X&&!$)return;let n=Y.state.activeIndex;if(n==null){if(G===`always`&&e.length>0){Y.set(`activeIndex`,0);return}Wn(void 0,-1,d);return}let r=e[n],i=R.value,a=Ke(r,i,M);if(R.query!==null&&i!==void 0&&R.index===n&&!a){let e=xt(Q,i,M);if(e!==-1){Y.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,d),Y.set(`activeIndex`,null)):R.index===n&&a||Wn(r,n,d)});f(er,[En,G,er,R,Ln,tn,Q,$,X,$n,Y,J]),f(()=>{qe(b===`none`?String(J)!==``:H?Array.isArray(K)&&K.length>0:K!=null)},[qe,b,J,K,H]),V.useEffect(()=>{W&&G&&Q.length===0&&Gn({activeIndex:null})},[W,G,Q.length,Gn]);function tr(){X&&Z!==``&&Z!==String(dn)&&!Rn&&wt(!0)}function nr(){X&&Tt!==null&&qn(!1)}let rr=!1;function ir(){!rr&&J!==_n&&(rr=!0,Kn(_n,D(d)))}function ar(){b!==`none`&&(He(Kt),Ue(nt(K,Ge.initialValue,M)),ot.change(K),Fn&&ir())}function or(){In&&ir()}function sr(){b===`none`&&(He(Kt),Ue(J!==Ge.initialValue),ot.change(J))}T(Z,tr),T(X,nr),T(K,ar),T(_n,or),T(P,or),T(J,sr);let cr=le?`grid`:`listbox`,lr=X||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=V.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=O?`none`:Le),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,Le,O]),pr=C(Y.interactions,{enabled:!B&&me,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:ye}),mr=yt(Y.interactions,{enabled:!B&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Vt(e);return!L(An,t)&&!L(zt.current,t)&&!L(Rt.current,t)&&!L(Mn,t)}}),hr=we(Y.interactions,{enabled:!B,id:lt,listRef:Dt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:xe,allowEscape:xe&&!G,focusItemOnOpen:bt||b===`none`&&!G?!1:`auto`,focusItemOnHover:ve,resetOnPointerLeave:!_e,orientation:le?`horizontal`:void 0,rtl:ct===`rtl`,disabledIndices:a,grid:le?Jt:void 0,onNavigate(e,t){if(!t&&!X&&!($&&e===null)||!X&&hn===`ending`)return;let n=R.openedByKey;R.openedByKey=!1;let r=R.selection;!t&&e!==null&&R.query!==null&&(Object.is(r,K)||(H?!nt(K,r,M):Ke(K,r,M)))||Gn({activeIndex:e,type:n&&!t?Lt:Oe(t),event:t?.nativeEvent})}}),gr=V.useMemo(()=>pe(hr.reference,{onKeyDown(e){le&&Y.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,le,Y]),_r=V.useMemo(()=>pe(Ct,mr.floating),[mr.floating]),vr=V.useMemo(()=>pe(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=V.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Ee,id:lt,selectionMode:b,disabled:B,readOnly:O,isItemEqualToValue:M}},[hr.item,lt,b,B,O,M]);Y.useContextCallback(`handleUnmount`,Qn),Y.useContextCallback(`setInputValue`,Kn),Y.useContextCallback(`setSelectedValue`,Yn),Y.useContextCallback(`setIndices`,Gn),Y.useContextCallback(`handleSelection`,Xn),Y.useContextCallback(`forceMount`,Un),Y.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Ut(()=>{Y.update(br)});let xr={...pn,...br,openMethod:Bn};f(()=>{Y.update({...xr,inputOwnsFormValue:b===`none`&&(je||!Y.state.inputInsidePopup)})},[Y,...Object.values(xr)]);let Sr=Se(k,ot.inputRef,jt),Cr=V.useMemo(()=>({hasItems:W,filteredItems:Cn,flatFilteredValues:Q}),[W,Cn,Q]),wr=V.useMemo(()=>Array.isArray(wn)?``:x(wn,De),[wn,De]),Tr=H&&Array.isArray(K)&&K.length>0,Er=!H&&!(b===`none`&&Pn),Dr=Er?Kt:void 0,Or=V.useMemo(()=>!H||!Array.isArray(K)||!Kt?null:K.map(e=>{let t=x(e,De);return(0,q.jsx)(`input`,{type:`hidden`,form:re,name:Kt,value:t,disabled:B},t)}),[H,K,re,Kt,De,B]),kr=(0,q.jsxs)(V.Fragment,{children:[e.children,(0,q.jsx)(`input`,{...ot.getValidationProps(B,{onFocus(){Nn?An?.focus():(I.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||B||O)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=D(d,e.nativeEvent),i=()=>Wt.current.findIndex(e=>x(e,De).toLowerCase()===n||vt(e).toLowerCase()===n);function a(){if(b===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Wt.current.findIndex((e,t)=>{let r=Ot.current[t];return r!=null&&r.toLowerCase()===n}));let a=Wt.current[e];a!=null&&Yn(a,r)}qt&&(Un(),P&&i()===-1&&Y.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:lt&&Dr==null?`${lt}-hidden-input`:void 0,form:re,name:Dr,type:We(st!==_,Kt,Re,oe,k),autoComplete:Re,disabled:B,required:oe&&!Tr,readOnly:O,value:wr,ref:Sr,style:Dr?ee:Te,onInvalid:de,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,q.jsx)(Yt.Provider,{value:Y,children:(0,q.jsx)(Zt.Provider,{value:W,children:(0,q.jsx)(Xt.Provider,{value:Cr,children:(0,q.jsx)(Qt.Provider,{value:J,children:(0,q.jsx)($t.Provider,{value:B,children:kr})})})})})}function dn(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,q.jsx)(un,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function J(e){let{children:t,placeholder:n}=e,r=U(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?oe(a,o,i):A(a,o,i)),(0,q.jsx)(V.Fragment,{children:d})}var fn=`data-popup-side`,pn=`data-list-empty`,mn={...dt,...Mt,popupSide:e=>e?{[fn]:e}:null,listEmpty:e=>e?{[pn]:``}:null},Y=V.createContext(void 0);function X(){return V.useContext(Y)}var hn=V.createContext(void 0);function gn(e){let t=V.useContext(hn);if(t===void 0&&!e)throw Error(be(21));return t}var Z=V.forwardRef(function(e,t){let n=U(),{buttonRef:r,getButtonProps:i}=rt({native:!1}),a=Se(t,r);function o(e){n.setOpen(!1,D(Ge,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,q.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:ee})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return W().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=V.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:a,style:o,...s}=e,{state:c,disabled:l,setTouched:p,validationMode:m,validation:h}=it(),{labelId:g}=qe(),_=X(),v=!!gn(!0),y=U(),ee=en(),b=ie(),x=y.useState(`required`),te=G(),S=y.useState(`readOnly`),ne=y.useState(`name`),C=y.useState(`form`),T=y.useState(`selectionMode`),re=y.useState(`autoHighlight`),E=y.useState(`inputProps`),ae=y.useState(`triggerProps`,!0),O=y.useState(`open`),oe=y.useState(`mounted`),k=y.useState(`selectedValue`),se=y.useState(`id`),ce=y.useState(`inline`),le=y.useState(`modal`),ue=!!re,A=_n(y),j=l||te||i,de=vn(),fe=I(j,y.context.inputRef),pe=v||ce,me=!pe||le,he=M(a??(pe?void 0:se)),_e=v?N:c,[ve,ye]=V.useState(null),be=V.useRef(!1),xe=V.useRef(null);f(()=>{O||(xe.current=null)},[O]);let Se=T===`none`&&!v,Ce=u(e=>{let t=v||y.state.inline;t&&!y.state.hasInputValue&&y.context.setInputValue(``,D(d)),y.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Se})}),we=v?s:h.getValidationProps(j,s);function Te(e){y.context.setIndices({activeIndex:null,selectedIndex:null,type:Oe(e),event:e})}let Ee={..._e,open:O,disabled:j,readOnly:S,popupSide:A,listEmpty:de},De=w(`input`,e,{state:Ee,ref:[t,y.context.inputRef,Ce],props:[E,ae,{value:ve??ee,"aria-readonly":S||void 0,"aria-required":x||void 0,"aria-labelledby":g,disabled:j,readOnly:S,required:T===`none`?x:void 0,form:C,...Se&&ne&&{name:ne},id:he,onFocus(){if(fe(!0),!ce)return;let e=xe.current;xe.current=null,e!=null&&Object.hasOwn(y.context.valuesRef.current,e)&&y.context.setIndices({activeIndex:e})},onBlur(){p(!0),fe(!1);let e=y.state.activeIndex;if(ce&&e!==null&&re!==`always`&&(xe.current=e,y.context.setIndices({activeIndex:null})),m===`onBlur`){let e=T===`none`?ee:k;h.commit(e)}},onCompositionStart(e){ge||(be.current=!0,ye(e.currentTarget.value))},onCompositionEnd(e){be.current=!1;let t=e.currentTarget.value;ye(null),y.context.setInputValue(t,D(Ht,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=be.current||!r;function a(e){!S&&!j&&e&&i&&(y.setOpen(!0,D(Ht,t)),ue||Te(t))}if(be.current){let n=e.currentTarget.value;ye(n),n===``&&!y.state.openOnInputClick&&!y.state.inputInsidePopup&&y.setOpen(!1,D(Be,t));let r=n.trim(),i=ue&&r!==``;a(r),O&&y.state.activeIndex!==null&&!i&&Te(t);return}let o=D(Ht,t);if(y.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=D(Be,t);s&&!y.state.inputInsidePopup&&(T===`single`&&y.context.setSelectedValue(null,c),y.state.openOnInputClick||y.setOpen(!1,c)),a(e.currentTarget.value.trim()),O&&y.state.activeIndex!==null&&!ue&&Te(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(j||S){S&&e.key===`Enter`&&O&&y.state.activeIndex!==null&&F(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=b===`rtl`;if(e.key===`Home`){F(e);let n=Rt&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){F(e);let i=Rt&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!oe&&e.key===`Escape`){let t=T===`multiple`&&Array.isArray(k)?k.length===0:k===null,n=D(pt,e.nativeEvent),r=T===`multiple`?[]:null;y.context.setInputValue(``,n),y.context.setSelectedValue(r,n),t||y.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(_&&e.key===`Backspace`&&t.value===``&&Array.isArray(k)&&k.length>0){let t=_.current.length,n=t>0?t-1:k.length-1,r=k.filter((e,t)=>t!==n);Te(e.nativeEvent),y.context.setSelectedValue(r,D(d,e.nativeEvent))}else if(_&&e.key===yn(b)[0]&&(t.selectionStart??0)===0&&k.length>0&&(e.preventDefault(),_.current[_.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&O&&t.value===``)F(e),y.state.activeIndex!==null&&xn(y,y.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&O){let t=y.state.activeIndex,n=e.nativeEvent;if(t===null){if(ce)return;y.setOpen(!1,D(d,n));return}F(e),xn(y,t,n)}}}},we],stateAttributesMapping:mn}),ke=v?(0,q.jsx)(Tt.Provider,{value:ht,children:De}):De;return(0,q.jsxs)(V.Fragment,{children:[O&&me&&(0,q.jsx)(Z,{ref:y.context.startDismissRef}),ke]})});function Cn(e,t,r,i){if(e.baseUIHandlerPrevented)return;let a=Vt(e.nativeEvent),o=n(a)?a:null;o&&!L(e.currentTarget,o)||o!==e.currentTarget&&(i?.(o)||_t(o,e.currentTarget))||(e.preventDefault(),r||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,D(ye,e.nativeEvent))))}var Q=V.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=it(),s=U(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=_n(s),m=l,h=vn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return w(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Cn(e,s,m,e=>L(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:mn})}),wn=V.forwardRef(function(e,n){let{render:r,className:i,nativeButton:a=!0,disabled:o=!1,id:s,style:c,...l}=e,{state:u,disabled:f,setTouched:p,validationMode:m,validation:g}=it(),{labelId:_}=qe(),v=U(),ee=v.useState(`selectionMode`),b=G(),x=v.useState(`readOnly`),te=v.useState(`required`),S=v.useState(`positionerElement`),ne=v.useState(`listElement`),T=v.useState(`popupElementId`),re=v.useState(`triggerProps`,!0),E=v.useState(`inputInsidePopup`),ie=v.useState(`id`),ae=v.useState(`labelId`),O=v.useState(`open`),oe=v.useState(`selectedValue`),k=v.useState(`activeIndex`),se=v.useState(`selectedIndex`),ce=v.useState(`hasSelectedValue`),le=en(),ue=h(),A=f||b||o,j=vn(),de=_n(v),fe=V.useRef(null),pe=I(A,fe);t({id:E?s:void 0});let me=E?s??ie:s,he=Dt(_,ae),ge;O&&E?ge=T??an(ie):O&&(ge=ne?.id);let _e=V.useRef(``);function ve(e){_e.current=e.pointerType}let{reference:ye}=y(v.interactions,{enabled:!O&&!x&&!b&&ee===`single`,listRef:v.context.labelsRef,activeIndex:k,selectedIndex:se,onMatch(e){let t=v.context.valuesRef.current[e];t!==void 0&&v.context.setSelectedValue(t,D(d))}}),{reference:be}=C(v.interactions,{enabled:!b,event:`mousedown`,stickIfOpen:!1}),{buttonRef:Se,getButtonProps:Ce}=rt({native:a,disabled:A}),we={...u,readOnly:x,open:O,disabled:A,popupSide:de,listEmpty:j,placeholder:ee!==`none`&&!ce},Te=v.useStateSetter(`triggerElement`);return w(`button`,e,{ref:[n,Se,fe,Te],state:we,props:[re,be,ye,{id:me,tabIndex:E?0:-1,role:E?`combobox`:void 0,"aria-expanded":O,"aria-haspopup":E?`dialog`:`listbox`,"aria-controls":ge,"aria-required":E&&te||void 0,"aria-readonly":E&&x||void 0,"aria-labelledby":he,onPointerDown:ve,onPointerEnter:ve,onFocus(){pe(!0),A||ue.start(0,v.context.forceMount)},onBlur(e){if(!L(S,e.relatedTarget)&&(p(!0),pe(!1),m===`onBlur`)){let e=ee===`none`?le:oe;g.commit(e)}},onMouseDown(e){if(A||(E||v.interactions.set(`anchorElement`,e.currentTarget),v.context.forceMount(),_e.current!==`touch`&&(v.context.inputRef.current?.focus(),E||e.preventDefault()),O))return;let t=Re(e.currentTarget);function n(e){let t=v.state.triggerElement;if(!t)return;let n=Vt(e),r=v.state.positionerElement,i=v.state.listElement;L(t,n)||L(r,n)||L(i,n)||z(e,t)||v.setOpen(!1,D(Ue,e))}E&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(F(e),v.setOpen(!0,D(xe,e.nativeEvent)),v.context.inputRef.current?.focus())}},g.getValidationProps(A,l),Ce],stateAttributesMapping:mn})}),Tn=V.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=W(),r=V.useContext(Tn)||n;return(0,q.jsx)(V.Fragment,{children:r.map(t)})}var Dn=V.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=U(),l=!!gn(!0),{filteredItems:u,hasItems:d}=W(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,y=u.length===0,ee=c.useStateSetter(`positionerElement`),b=c.useStateSetter(`listElement`),x=V.useMemo(()=>typeof o==`function`?n||=(0,q.jsx)(En,{children:o}):o,[o]),te={empty:y},S=c.useState(`defaultPopupId`),ne=w(`div`,e,{state:te,ref:[t,b,l?null:ee],props:[h,{children:x,tabIndex:-1,id:S,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;F(e),xn(c,t,e.nativeEvent)}}},s]});if(g)return ne;let C=d&&!_?void 0:c.context.labelsRef;return(0,q.jsx)(Ae,{elementsRef:c.context.listRef,labelsRef:C,children:ne})}),On=V.createContext(void 0);function kn(){let e=V.useContext(On);if(e===void 0)throw Error(be(20));return e}var An=V.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=U(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,q.jsx)(On.Provider,{value:n,children:(0,q.jsx)(m,{ref:t,...r})}):null}),jn=V.forwardRef(function(e,t){let n=U(),r=kn(),a=n.useState(`modal`),o=n.useState(`openMethod`),s=n.useState(`positionerElement`),c=n.useState(`triggerElement`),l=n.useState(`inputElement`),u=n.useState(`inputGroupElement`),d=n.useState(`inputInsidePopup`),p=vn(),{element:m,positioning:h,open:g,mounted:_}=i(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(d?c:u??l),collisionAvoidance:e.collisionAvoidance??fe,lazyFlip:!0},state:{empty:p}});return lt(g&&a,o===`touch`,s,c),f(()=>{n.set(`popupSide`,h.side)},[n,h.side]),(0,q.jsxs)(hn.Provider,{value:h,children:[_&&a&&(0,q.jsx)(k,{inert:j(!g),cutout:u??l??c}),m]})}),Mn=V.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=U(),l=gn(),u=c.useState(`mounted`),d=c.useState(`open`),p=c.useState(`openMethod`),m=c.useState(`instantType`),h=c.useState(`popupProps`),g=c.useState(`transitionStatus`),_=c.useState(`inputInsidePopup`),v=c.useState(`inputElement`),y=c.useState(`modal`),ee=c.useState(`id`),b=vn(),x=s.id??(_?an(ee):void 0);f(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||x),()=>{c.set(`popupElementId`,void 0)}),[c,x]),Ne({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let te={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:g,empty:b,instant:m},S=w(`div`,e,{state:te,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[h,{id:x,role:_?`dialog`:`presentation`,onFocus(e){let t=Vt(e.nativeEvent);p!==`touch`&&(L(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},ct(g),s],stateAttributesMapping:Ve}),ne=a===void 0?_?e=>e===`touch`?c.context.popupRef.current:v:!1:a,C=o??(_?void 0:!1),T=!_||y;return(0,q.jsx)(le,{store:c.interactions,disabled:!u,modal:T,openInteractionType:p,initialFocus:ne,returnFocus:C,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,q.jsxs)(V.Fragment,{children:[S,T&&(0,q.jsx)(Z,{ref:c.context.endDismissRef})]})})}),$=V.createContext(void 0),Nn=V.createContext(!1);function Pn(){return V.useContext(Nn)}var Fn=c(zt(),1);function In(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...p}=t,m=Et({guess:!0,index:l}),h=U(),g=Pn(),_=tn(),{props:v,id:y,selectionMode:ee,disabled:b,readOnly:x,isItemEqualToValue:te}=h.useState(`itemRoot`),S=b||u,ne=ee!==`none`,C=l??i??m.index,T=C!==-1,re=h.useState(`isActive`,C),E=h.useState(`isSelected`,c),ie=V.useRef(null),D=y!=null&&T?`${y}-${C}`:void 0,ae=!!E&&ne;f(()=>{if(!T||!r&&l==null)return;let e=h.context.listRef.current;return e[C]=ie.current,()=>{delete e[C]}},[T,r,C,l,h]),f(()=>{if(!T||_)return;let e=h.context.valuesRef.current;return e[C]=c,()=>{delete e[C]}},[T,_,C,c,h]),f(()=>{if(!T||_)return;let e=h.state.selectedValue,t=h.state.selectedIndex;h.state.selectionMode===`multiple`&&Array.isArray(e)?t=Le(C,c,h.context.valuesRef.current,e,te,t):Ke(c,e,te)&&(t=C),h.set(`selectedIndex`,t)},[T,_,h,C,c,te]);let{getButtonProps:O,buttonRef:oe}=rt({disabled:S,focusableWhenDisabled:!0,native:d,composite:!0}),k={disabled:S,selected:ae,highlighted:re};function se(e){function t(){h.context.handleSelection(e,c)}h.state.submitOnItemClick?(Fn.flushSync(t),h.context.requestSubmit()):t()}let ce={id:D,role:g?`gridcell`:`option`,"aria-selected":ne?ae:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(h.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){S||x||se(e.nativeEvent)},onMouseUp(e){let t=h.context.pointerDownItemRef.current===e.currentTarget;h.context.pointerDownItemRef.current=null,S||x||e.button!==0||t||!re||se(e.nativeEvent)}},le=w(`div`,t,{ref:[oe,n,m.ref,ie],state:k,props:[v,ce,p,O]});return(0,q.jsx)($.Provider,{value:ae,children:le})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=U().useState(`isItemEqualToValue`),{flatFilteredValues:i}=W(),a=t.value??null,o=xt(i,a,r);return(0,q.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=V.memo(V.forwardRef(function(e,t){let n=U().useState(`virtualized`);return n&&e.index==null?(0,q.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,q.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=V.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=U(),s=o.useState(`hasSelectionChips`),c=V.useRef([]),l=w(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Ee,{onMouseDown(e){Cn(e,o,o.state.disabled)}},a]});return(0,q.jsx)(Y.Provider,{value:c,children:(0,q.jsx)(Ae,{elementsRef:c,children:l})})}),Bn=V.createContext(void 0);function Vn(){let e=V.useContext(Bn);if(e===void 0)throw Error(be(17));return e}var Hn=V.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=U(),s=X(),c=ie(),l=o.useState(`disabled`),u=o.useState(`readOnly`),f=o.useState(`selectedValue`),{ref:p,index:m}=Et();function h(e){let t=m,[n,r]=yn(c);return e.key===n?(e.preventDefault(),t=m>0?m-1:void 0):e.key===r?(e.preventDefault(),t=m<s.current.length-1?m+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(m,f.length),F(e),Fn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Lt,event:e.nativeEvent}),o.context.setSelectedValue(f.filter((e,t)=>t!==m),D(d,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(F(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(F(e),Fn.flushSync(()=>{o.setOpen(!0,D(xe,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let g=w(`div`,e,{ref:[t,p],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=h(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,q.jsx)(Bn.Provider,{value:m,children:g})}),Un=V.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=U(),l=Vn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=rt({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function v(e){let t=e.nativeEvent,n=D(P,t),r=c.state.activeIndex;if(r!=null){let e=xt(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:Oe(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return w(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){v(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||v(e).isPropagationAllowed||F(e)}},s,g]})}),Wn=V.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=W(),c=U(),l=qt(),u=s.length===0?a:null;return w(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...bt,...jt},Kn=V.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=it(),u=U(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),h=u.useState(`selectedValue`),g=u.useState(`hasSelectionChips`),_=en(),v=!1;v=d===`none`?_!==``:d===`single`?h!=null:g;let y=l||f||i,{buttonRef:ee,getButtonProps:b}=rt({native:a,disabled:y}),{mounted:x,transitionStatus:te,setMounted:S}=Me(v),ne={disabled:y,visible:v,open:m,transitionStatus:te};Ne({open:v,ref:u.context.clearRef,onComplete(){v||S(!1)}});let C=w(`button`,e,{state:ne,ref:[t,ee,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(y||p)return;let t=Oe(e);u.context.setInputValue(``,D(Nt,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(h)?[]:null,D(Nt,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,b],stateAttributesMapping:Gn});return o||x?C:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,q.jsx)(Ft,{children:(0,q.jsx)(dn,{autoHighlight:e,...t})})}var Yn=J;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:a,style:o,ref:s,...c}){let l=Ye(qn,{clear:r,open:i});return(0,q.jsx)(Q,{className:ue(`ui-combobox`,a),style:o,render:(0,q.jsx)(ot,{size:e,leading:t,trailing:(0,q.jsxs)(q.Fragment,{children:[n&&(0,q.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":l.clear,children:(0,q.jsx)(b,{icon:je,size:re[e]})}),(0,q.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${wt}`,"aria-label":l.open,children:(0,q.jsx)(b,{icon:tt,size:re[e]})})]})}),children:(0,q.jsx)(Sn,{ref:ve(s),className:`ui-field-box__control`,...c})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=ve(i);return(0,q.jsx)(Q,{className:ue(`ui-combobox-chips`,n),style:r,render:(0,q.jsx)(ot,{size:`large`}),children:(0,q.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,q.jsx)(J,{children:n=>(0,q.jsxs)(q.Fragment,{children:[e(n),(0,q.jsx)(Sn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=Ye(qn,{remove:e});return(0,q.jsxs)(Hn,{className:ue(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,q.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,q.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${wt}`,"aria-label":i.remove,children:(0,q.jsx)(b,{icon:je,size:12})})]})}function $n({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,q.jsxs)(wn,{ref:ve(i),className:O(e,n),...a,children:[t,(0,q.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,q.jsx)(b,{icon:tt,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:s,className:c,children:l,...u}){let d=Ye(qn),[f,p]=ze();return(0,q.jsx)(An,{container:Bt(s),children:(0,q.jsx)(jn,{ref:p,className:ue(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,q.jsxs)(Mn,{className:v(c),...u,children:[r!==void 0&&(0,q.jsx)(ot,{className:`ui-combobox-search`,leading:(0,q.jsx)(b,{icon:kt}),children:(0,q.jsx)(Sn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,q.jsx)(Wn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,q.jsx)(o,{children:(0,q.jsx)(Dn,{className:`ui-option-list`,children:l})}),a!==void 0&&(0,q.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function tr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,q.jsx)(Rn,{className:De(r),...a,children:(0,q.jsx)(R,{icon:e,tag:t,description:n,text:Ce(i),label:i})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=vt({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=He(rr);return(0,q.jsxs)(Jn,{items:e.cities,children:[(0,q.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,q.jsx)(er,{children:e=>(0,q.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=He(rr);return(0,q.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,q.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,q.jsx)(er,{children:e=>(0,q.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=He(rr);return(0,q.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,q.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,q.jsx)(er,{children:e=>(0,q.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=He(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,q.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,q.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,q.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,q.jsx)(er,{search:t.byName,empty:t.none,foot:(0,q.jsx)(Ot,{tone:`plain`,size:`small`,leading:(0,q.jsx)(b,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,q.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=He(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,V.useState)(t.slice(0,2));return(0,q.jsxs)(`div`,{style:{width:440},children:[(0,q.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,q.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,q.jsx)(Qn,{children:e.label},e.value))}),(0,q.jsx)(er,{children:e=>(0,q.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,q.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=He(rr);return(0,q.jsxs)(Ze,{children:[(0,q.jsx)(et,{id:`basic`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.typing,note:e.typingNote,of:ir}),(0,q.jsx)(et,{id:`chosen`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.chosen,of:ar}),(0,q.jsx)(et,{id:`disabled`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:or}),(0,q.jsx)(et,{id:`owner`,code:{ja:`import { Plus } from "lucide-react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.inside,note:e.insideNote,of:sr}),(0,q.jsx)(et,{id:`guests`,code:{ja:`import { useState } from "react";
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