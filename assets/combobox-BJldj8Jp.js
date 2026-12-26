import{t as e}from"./plus-Blw1gKrH.js";import{t}from"./user-BUje0tTz.js";import{$ as n,$a as r,$s as i,Aa as a,Ai as o,Ao as s,Bo as c,Bs as l,Cc as u,Cn as d,Co as f,Dc as p,Di as m,Do as h,Ea as g,Ei as _,Eo as v,Fa as y,Fs as b,Gc as ee,Gs as x,Ha as S,Ho as C,Hs as w,Ia as T,Is as E,Js as te,Kc as ne,Ko as re,Ma as ie,Mi as ae,Mo as oe,Na as se,No as ce,Ns as D,Oa as O,Oi as k,Oo as le,Pa as ue,Po as de,Q as fe,Qa as pe,Qo as me,Qs as he,Rc as ge,Ro as _e,Rs as ve,Sc as ye,Sn as be,So as xe,Ta as Se,Ti as Ce,To as we,Uo as Te,Va as Ee,Vo as De,Vs as Oe,Xa as ke,Xs as A,Ys as Ae,Z as je,Zn as Me,Zo as Ne,Zs as Pe,_o as Fe,ac as j,as as M,at as Ie,bc as Le,bo as Re,bs as ze,cc as Be,co as Ve,ct as He,dc as Ue,dn as We,do as N,dr as P,ds as Ge,ec as Ke,eo as qe,es as Je,et as Ye,fc as Xe,fn as Ze,fo as Qe,gc as $e,gn as et,go as tt,hc as F,hn as nt,ho as rt,ic as I,it,ja as at,ji as ot,ka as st,ki as ct,lc as lt,li as ut,lo as dt,lt as ft,mn as pt,mo as mt,ns as ht,nt as gt,oc as _t,oo as vt,ot as yt,pn as bt,po as xt,ps as St,qc as Ct,qi as wt,ra as Tt,rc as Et,rs as Dt,rt as Ot,si as kt,so as At,ss as jt,st as Mt,tc as Nt,ts as Pt,tt as Ft,un as It,uo as Lt,ur as L,us as R,vc as Rt,wo as zt,xc as Bt,xn as Vt,xo as Ht,yc as Ut,yn as z,za as Wt,zo as B}from"./index-C_J_fNEJ.js";var V=new Map;function Gt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${Me(t)}|${JSON.stringify(r)}`,a=V.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=nt(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=nt(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=nt(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return V.set(i,s),s}var H=Ct(ne(),1),U=`⁠`;function Kt(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function qt(e=!0){let t=St(),n=H.useRef(null);return H.useEffect(()=>{if(!e||Nt)return;let r=n.current;if(r==null)return;let i=Kt(r);if(i==null)return;let a=i.data,o=`${a}${U}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function Jt(e,t,n,r,i,a,o,s,c,l=2){let u=tt(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return Fe(n.current,u)?void 0:u}var Yt=H.createContext(void 0),Xt=H.createContext(void 0),Zt=H.createContext(!1),Qt=H.createContext(``),$t=H.createContext(!1);function W(){let e=H.useContext(Yt);if(!e)throw Error(Et(22));return e}function en(){let e=H.useContext(Xt);if(!e)throw Error(Et(24));return e}function tn(){return H.useContext(Qt)}function G(){return H.useContext(Zt)}function K(){return H.useContext($t)}var nn={...Ye,items:e=>e.items,hasNullItemLabel:(e,t)=>t?We(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ft(t,e,n)):Ft(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>de.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},rn=class extends n{interactions=an(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function an(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function on(e){return e==null?void 0:`${e}-popup`}function sn(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function cn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var ln=Gt;function un(e,t,n){let r=e.get(t);if(r!==void 0||n===gt)return r;for(let[r,i]of e)if(Ft(r,t,n))return i}var q=Ue();function dn(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:r=null,selectedValue:i,onSelectedValueChange:o,defaultInputValue:s,inputValue:c,open:l,defaultOpen:u=!1,selectionMode:p,name:m,form:h,disabled:_=!1,readOnly:y=!1,required:b=!1,inputRef:ee,grid:x=!1,items:S,filteredItems:C,filter:w,filterQuery:E,openOnInputClick:ne=!0,autoHighlight:re=!1,keepHighlight:ie=!1,highlightItemOnHover:ae=!0,loopFocus:se=!0,itemToStringLabel:D,itemToStringValue:O,isItemEqualToValue:k=gt,virtualized:le=!1,inline:ue=!1,fillInputOnItemPress:de=!0,modal:pe=!1,limit:he=-1,autoComplete:ge=`list`,formAutoComplete:ve,locale:be,submitOnItemClick:xe=!1}=e,{clearErrors:Ce}=Se(),{setDirty:Te,validityData:Ee,setFilled:De,name:Oe,disabled:ke,setTouched:je,setFocused:Me,validationMode:Fe,validation:ze,setValidityData:Be}=T(),Ve=Lt(),Ue=at({id:t}),We=ln({locale:be}),N=Array.isArray(S)?null:S;if(N&&typeof N.label!=`function`)throw Error(Et(100));let P=N?N.data:S,Ke=N?.value,qe=Ke?void 0:P,Ye=H.useMemo(()=>{if(!C||!Ke)return;let e=It(C),t=e.map(Ke),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return un(n,r,i)}}},[C,Ke]),Xe=H.useMemo(()=>N?e=>N.label(e,k,e=>{let t=Ye?.findItem(e,k);return t==null?nt(e,D):N.itemLabel(t)}):D,[N,D,Ye,k]),Qe=H.useMemo(()=>N?Object.assign(e=>N.itemLabel(e),{selected:e=>nt(e,Xe)}):D,[N,Xe,D]);function tt(e){return nt(e,Xe)}let[F,ot]=H.useState(!1),[ct,ut]=H.useState(null),dt=H.useRef(ct),pt=H.useRef([]),vt=H.useRef([]),bt=H.useRef(null),xt=H.useRef(null),St=H.useRef(null),Ct=H.useRef(null),wt=H.useRef(null),Dt=H.useRef(null),kt=H.useRef(!1),At=H.useRef(null),Mt=H.useRef(null),Nt=H.useRef(null),L=ye(()=>({index:-1,query:null})).current,z=H.useRef(null),Wt=H.useRef([]),B=H.useRef(null),V=ke||_,Gt=Oe??m,U=p===`multiple`,Kt=p===`single`,qt=c!==void 0||s!==void 0,W=P!==void 0,en=C!==void 0,tn=W||en,G;G=re===`always`?`always`:re?`input-change`:!1;let[K,an]=st({controlled:i,default:U?r??Rt:r,name:`Combobox`,state:`selectedValue`}),on=H.useMemo(()=>w===null?()=>!0:w===void 0?sn(We,Qe):w,[w,We,Qe]),dn=ye(()=>qt?s??``:Kt?tt(K):``).current,[J,fn]=st({controlled:c,default:dn,name:`Combobox`,state:`inputValue`}),pn={id:Ue,selectedValue:K,items:qe,inline:ue,selectionMode:p,name:Gt,form:h,disabled:V,readOnly:y,required:b,grid:x,virtualized:le,openOnInputClick:ne,itemToStringLabel:Xe,modal:pe,autoHighlight:G,isItemEqualToValue:k,submitOnItemClick:xe,hasInputValue:qt},mn=ye(()=>({target:bt,get current(){return this.target.current}})).current,{store:Y,open:X,transitionStatus:hn}=v({open:l,defaultOpen:u,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new rn({...oe(t),...e,...pn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Ut,id:Ue,selectionMode:p,disabled:V,readOnly:y,isItemEqualToValue:k},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:p===`none`,instantType:void 0,adaptiveOrigin:void 0},{...ce(),handleUnmount:Le,setInputValue:Le,setSelectedValue:Le,setIndices:Le,handleSelection:Le,forceMount:Le,requestSubmit:Le,listRef:pt,labelsRef:vt,popupRef:bt,emptyRef:Dt,inputRef:xt,startDismissRef:Ct,endDismissRef:wt,chipsContainerRef:At,clearRef:Mt,valuesRef:Wt,pointerDownItemRef:B,selectionEventRef:Nt},nn),mn),gn=Ze(P),Z=!X&&ct!==null?ct:String(J).trim(),_n=Kt?tt(K):``,vn=Kt&&!F&&Z!==``&&cn(We,_n,Z),yn=E??Z,bn=vn?``:yn,xn=W&&en&&vn&&(!N||N.hasValue(K,k)),Sn=H.useMemo(()=>P?It(P):Rt,[P]),Cn=H.useMemo(()=>{if(C&&!xn)return C;if(!P)return Rt;if(gn){let e=P,t=[],n=0;for(let r of e){if(he>-1&&n>=he)break;let e=he>-1?he-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;on(t,bn,Qe)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return he>-1?Sn.slice(0,he):Sn;let e=[];for(let t of Sn){if(he>-1&&e.length>=he)break;on(t,bn,Qe)&&e.push(t)}return e},[C,xn,P,gn,bn,he,on,Qe,Sn]),Q=H.useMemo(()=>{if(Ye&&Cn===C)return Ye.values;let e=It(Cn);return Ke?e.map(e=>Ke(e)):e},[Cn,C,Ye,Ke]);ft(()=>{ue&&X&&W&&p!==`none`&&Y.set(`selectedIndex`,it(Q,K,k,U))});let wn=p===`none`?J:K,Tn=H.useMemo(()=>p===`none`?wn:Array.isArray(K)?K.map(e=>et(e,O)):et(K,O),[wn,O,p,K]),En=Y.useState(`activeIndex`),Dn=Y.useState(`selectedIndex`),On=Y.useState(`positionerElement`),kn=Y.useState(`listElement`),An=Y.useState(`triggerElement`),jn=Y.useState(`inputElement`),Mn=Y.useState(`inputGroupElement`),$=Y.useState(`inline`),Nn=Y.useState(`inputInsidePopup`),Pn=Y.useState(`inputOwnsFormValue`),Fn=Kt&&!qt&&!Nn,In=Fn&&!F,Ln=tn&&(X||$)?In?_n:yn:null,Rn=Kt&&!Nn&&J===_n,zn=f(An),{openMethod:Bn,triggerProps:Vn}=mt(X),Hn=j(()=>Tn);g(Nn?zn:xt,Ue,wn,Hn,!V,m);let Un=j(()=>{P?vt.current=Q.map(tt):Y.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&L.index===-1)return;L.value=t,L.index=n,r!==void 0&&(L.pointer=r===jt,L.query=n===-1||r===`none`?null:Ln,L.selection=K);let a=i&&r?r:M,o=L.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,Ge(a,i,{index:n})),o?.(t)}let Gn=j(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),Y.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Wt.current[n],n??-1,e.type||`none`,e.event)}),Kn=j((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(kt.current=n.reason===me,n.reason===`input-change`){X&&ct!==null&&ut(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&ot(!0),z.current={hasQuery:e};let n=Y.state.listElement;if(!Y.state.virtualized&&n){let e=bt.current;for(let t of _t(n.firstElementChild??n)){if(!lt(t)||(e?!A(e,t):t.getAttribute(`role`)===`dialog`))break;if(Tt(t)){t.scrollTop=0;break}}}e&&G&&Y.state.activeIndex==null&&(X||$)&&Y.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&Y.state.inputInsidePopup&&(z.current={hasQuery:!1,selection:!0});fn(t)}}),qn=j(e=>{let t=!e&&Nn&&!$&&J!==``&&(String(J).trim()===ct||J===_n);!e&&(t||J===``||Rn)&&ot(!1),ut(null),t&&Kn(``,R(me))}),Jn=j((t,n)=>{if(n.reason===`escape-key`&&W&&Q.length===0&&!Dt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),z.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(z.current=null),!n.isCanceled&&(L.openedByKey=t&&n.reason===`list-navigation`,t&&ct!==null&&qn(n.reason===Ne),!t&&F&&(Kt?($||ut(Z),Z===``&&ot(!1)):U&&($||ut(Z),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,R(me,n.event,void 0,{isItemPress:n.reason===Pt})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(je(!0),Me(!1),Fe===`onBlur`))){let e=p===`none`?J:K;ze.commit(e)}}),Yn=j((e,t)=>{o?.(e,t),t.isCanceled||(an(e),(p===`none`&&bt.current&&de||Kt&&!Y.state.inputInsidePopup)&&Kn(tt(e),R(t.reason,t.event)))}),Xn=j((e,t)=>{let n=Pe(e),r=Nt.current??e;Nt.current=null;let i=R(Pt,r),a=Ae(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&Y.setOpen(!1,i);else if(U){let e=Array.isArray(K)?K:[],n=He(e,t,k),r=n?yt(e,t,k):[...e,t];if(Yn(r,i),i.isCanceled||!(xt.current&&xt.current.value.trim()!==``))return;if(Y.state.inputInsidePopup){Kn(``,R(me,i.event,void 0,{isItemPress:!0}));let e=z.current;e&&!n&&(e.toggledValue=t)}else Y.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;Y.setOpen(!1,i)}}),Zn=j(()=>{let e=St.current?.form??Y.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=j(()=>{if(ot(!1),ut(null),Gn(p===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!kt.current){let e=Kt&&!Y.state.inputInsidePopup?tt(K):``;xt.current&&xt.current.value!==e&&Kn(e,R(e===``?me:M))}}),$n=H.useMemo(()=>$&&On?{current:Ae(On,`[role="dialog"]`)}:bt,[$,On]);I(()=>{mn.target=$n},[mn,$n]),I(function(){let e=dt.current!==null&&ct===null;if(dt.current=ct,X&&(!e||!W)||(X||(B.current=null),p===`none`))return;let t=W?Q:Wt.current;Gn({selectedIndex:it(t,K,k,U)})},[X,ct,K,p,U,W,Q,k,Gn]),I(()=>{P&&(Wt.current=Q,pt.current.length=Q.length)},[P,Q]),I(()=>{!X&&z.current?.hasQuery&&(z.current=null)},[X]);let er=j(()=>{if((L.query!==Ln||z.current)&&(L.query=null),!X&&$&&$n.current){L.query=null,z.current=null;return}let e=tn?Q:Wt.current,t=z.current;if(t){let n=X||$||Y.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=xt.current;!G||String(J).trim()===``||$&&G!==`always`&&(!t||te(t.ownerDocument)!==t)?z.current=null:n&&(e[0]!==void 0||!tn)&&(Y.set(`activeIndex`,0),z.current=null)}else if(String(J).trim()===``&&(z.current=null,n)){let e=t.selection;G===`always`&&!e&&Y.state.selectionMode===`none`&&Y.set(`activeIndex`,0),queueMicrotask(()=>{if(!Y.select(`open`)&&(!Y.state.inline||$n.current)||xt.current&&xt.current.value.trim()!==``)return;let n=Y.state.selectedValue,r=Y.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:Y.state.selectionMode!==`none`&&n!=null){let e=tn?Q:Wt.current,i=Ot(e,t.toggledValue,Y.state.isItemEqualToValue);Y.set(`activeIndex`,i===-1?it(e,n,Y.state.isItemEqualToValue,r):i)}else e?Y.set(`activeIndex`,null):G===`always`&&Y.set(`activeIndex`,0)})}}if(!X&&!$)return;let n=Y.state.activeIndex;if(n==null){if(G===`always`&&e.length>0){Y.set(`activeIndex`,0);return}Wn(void 0,-1,M);return}let r=e[n],i=L.value,a=Ft(r,i,k);if(L.query!==null&&i!==void 0&&L.index===n&&!a){let e=Ot(Q,i,k);if(e!==-1){Y.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,M),Y.set(`activeIndex`,null)):L.index===n&&a||Wn(r,n,M)});I(er,[En,G,er,L,Ln,tn,Q,$,X,$n,Y,J]),I(()=>{De(p===`none`?String(J)!==``:U?Array.isArray(K)&&K.length>0:K!=null)},[De,p,J,K,U]),H.useEffect(()=>{W&&G&&Q.length===0&&Gn({activeIndex:null})},[W,G,Q.length,Gn]);function tr(){X&&Z!==``&&Z!==String(dn)&&!Rn&&ot(!0)}function nr(){X&&ct!==null&&qn(!1)}let rr=!1;function ir(){!rr&&J!==_n&&(rr=!0,Kn(_n,R(M)))}function ar(){p!==`none`&&(Ce(Gt),Te(Ie(K,Ee.initialValue,k)),ze.change(K),Fn&&ir())}function or(){In&&ir()}function sr(){p===`none`&&(Ce(Gt),Te(J!==Ee.initialValue),ze.change(J))}rt(Z,tr),rt(X,nr),rt(K,ar),rt(_n,or),rt(P,or),rt(J,sr);let cr=x?`grid`:`listbox`,lr=X||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=y?`none`:ge),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,ge,y]),pr=zt(Y.interactions,{enabled:!V&&ne,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:Je}),mr=_e(Y.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Pe(e);return!A(An,t)&&!A(Mt.current,t)&&!A(At.current,t)&&!A(Mn,t)}}),hr=d(Y.interactions,{enabled:!V,id:Ue,listRef:pt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:se,allowEscape:se&&!G,focusItemOnOpen:F||p===`none`&&!G?!1:`auto`,focusItemOnHover:ae,resetOnPointerLeave:!ie,orientation:x?`horizontal`:void 0,rtl:Ve===`rtl`,disabledIndices:Rt,grid:x?Jt:void 0,onNavigate(e,t){if(!t&&!X&&!($&&e===null)||!X&&hn===`ending`)return;let n=L.openedByKey;L.openedByKey=!1;let r=L.selection;!t&&e!==null&&L.query!==null&&(Object.is(r,K)||(U?!Ie(K,r,k):Ft(K,r,k)))||Gn({activeIndex:e,type:n&&!t?ht:Vt(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>$e(hr.reference,{onKeyDown(e){x&&Y.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,x,Y]),_r=H.useMemo(()=>$e(we,mr.floating),[mr.floating]),vr=H.useMemo(()=>$e(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Ut,id:Ue,selectionMode:p,disabled:V,readOnly:y,isItemEqualToValue:k}},[hr.item,Ue,p,V,y,k]);Y.useContextCallback(`handleUnmount`,Qn),Y.useContextCallback(`setInputValue`,Kn),Y.useContextCallback(`setSelectedValue`,Yn),Y.useContextCallback(`setIndices`,Gn),Y.useContextCallback(`handleSelection`,Xn),Y.useContextCallback(`forceMount`,Un),Y.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};ft(()=>{Y.update(br)});let xr={...pn,...br,openMethod:Bn};I(()=>{Y.update({...xr,inputOwnsFormValue:p===`none`&&(ue||!Y.state.inputInsidePopup)})},[Y,...Object.values(xr)]);let Sr=Bt(ee,ze.inputRef,St),Cr=H.useMemo(()=>({hasItems:W,filteredItems:Cn,flatFilteredValues:Q}),[W,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:et(wn,O),[wn,O]),Tr=U&&Array.isArray(K)&&K.length>0,Er=!U&&!(p===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(K)||!Gt?null:K.map(e=>{let t=et(e,O);return(0,q.jsx)(`input`,{type:`hidden`,form:h,name:Gt,value:t,disabled:V},t)}),[U,K,h,Gt,O,V]),kr=(0,q.jsxs)(H.Fragment,{children:[e.children,(0,q.jsx)(`input`,{...ze.getValidationProps(V,{onFocus(){Nn?An?.focus():(xt.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||y)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=R(M,e.nativeEvent),i=()=>Wt.current.findIndex(e=>et(e,O).toLowerCase()===n||tt(e).toLowerCase()===n);function a(){if(p===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Wt.current.findIndex((e,t)=>{let r=vt.current[t];return r!=null&&r.toLowerCase()===n}));let a=Wt.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),P&&i()===-1&&Y.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:Ue&&Dr==null?`${Ue}-hidden-input`:void 0,form:h,name:Dr,type:fe(Be!==Le,Gt,ve,b,ee),autoComplete:ve,disabled:V,required:b&&!Tr,readOnly:y,value:wr,ref:Sr,style:Dr?Re:Ht,onInvalid:a,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,q.jsx)(Yt.Provider,{value:Y,children:(0,q.jsx)(Zt.Provider,{value:W,children:(0,q.jsx)(Xt.Provider,{value:Cr,children:(0,q.jsx)(Qt.Provider,{value:J,children:(0,q.jsx)($t.Provider,{value:V,children:kr})})})})})}function J(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,q.jsx)(dn,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function fn(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?bt(a,o,i):pt(a,o,i)),(0,q.jsx)(H.Fragment,{children:d})}var pn=`data-popup-side`,mn=`data-list-empty`,Y={...Oe,...S,popupSide:e=>e?{[pn]:e}:null,listEmpty:e=>e?{[mn]:``}:null},X=H.createContext(void 0);function hn(){return H.useContext(X)}var gn=H.createContext(void 0);function Z(e){let t=H.useContext(gn);if(t===void 0&&!e)throw Error(Et(21));return t}var _n=H.forwardRef(function(e,t){let n=W(),{buttonRef:r,getButtonProps:i}=E({native:!1}),a=Bt(t,r);function o(e){n.setOpen(!1,R(Te,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,q.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:Re})});function vn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function yn(){return en().filteredItems.length===0}function bn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function xn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Sn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Cn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:a=!1,id:o,style:s,...c}=e,{state:l,disabled:u,setTouched:d,validationMode:f,validation:p}=T(),{labelId:m}=ie(),h=hn(),g=!!Z(!0),_=W(),v=tn(),b=Lt(),ee=_.useState(`required`),x=K(),S=_.useState(`readOnly`),C=_.useState(`name`),w=_.useState(`form`),E=_.useState(`selectionMode`),te=_.useState(`autoHighlight`),ne=_.useState(`inputProps`),ae=_.useState(`triggerProps`,!0),oe=_.useState(`open`),ce=_.useState(`mounted`),D=_.useState(`selectedValue`),O=_.useState(`id`),k=_.useState(`inline`),le=_.useState(`modal`),de=!!te,fe=vn(_),pe=u||x||a,he=yn(),ge=se(pe,_.context.inputRef),_e=g||k,ve=!_e||le,ye=xe(o??(_e?void 0:O)),be=g?Ee:l,[Se,Ce]=H.useState(null),we=H.useRef(!1),Te=H.useRef(null);I(()=>{oe||(Te.current=null)},[oe]);let De=E===`none`&&!g,Oe=j(e=>{let t=g||_.state.inline;t&&!_.state.hasInputValue&&_.context.setInputValue(``,R(M)),_.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:De})}),ke=g?c:p.getValidationProps(pe,c);function A(e){_.context.setIndices({activeIndex:null,selectedIndex:null,type:Vt(e),event:e})}let Ae={...be,open:oe,disabled:pe,readOnly:S,popupSide:fe,listEmpty:he},je=F(`input`,e,{state:Ae,ref:[t,_.context.inputRef,Oe],props:[ne,ae,{value:Se??v,"aria-readonly":S||void 0,"aria-required":ee||void 0,"aria-labelledby":m,disabled:pe,readOnly:S,required:E===`none`?ee:void 0,form:w,...De&&C&&{name:C},id:ye,onFocus(){if(ge(!0),!k)return;let e=Te.current;Te.current=null,e!=null&&Object.hasOwn(_.context.valuesRef.current,e)&&_.context.setIndices({activeIndex:e})},onBlur(){d(!0),ge(!1);let e=_.state.activeIndex;if(k&&e!==null&&te!==`always`&&(Te.current=e,_.context.setIndices({activeIndex:null})),f===`onBlur`){let e=E===`none`?v:D;p.commit(e)}},onCompositionStart(e){Ke||(we.current=!0,Ce(e.currentTarget.value))},onCompositionEnd(e){we.current=!1;let t=e.currentTarget.value;Ce(null),_.context.setInputValue(t,R(Ne,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=we.current||!r;function a(e){!S&&!pe&&e&&i&&(_.setOpen(!0,R(Ne,t)),de||A(t))}if(we.current){let n=e.currentTarget.value;Ce(n),n===``&&!_.state.openOnInputClick&&!_.state.inputInsidePopup&&_.setOpen(!1,R(me,t));let r=n.trim(),i=de&&r!==``;a(r),oe&&_.state.activeIndex!==null&&!i&&A(t);return}let o=R(Ne,t);if(_.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=R(me,t);s&&!_.state.inputInsidePopup&&(E===`single`&&_.context.setSelectedValue(null,c),_.state.openOnInputClick||_.setOpen(!1,c)),a(e.currentTarget.value.trim()),oe&&_.state.activeIndex!==null&&!de&&A(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(pe||S){S&&e.key===`Enter`&&oe&&_.state.activeIndex!==null&&B(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=b===`rtl`;if(e.key===`Home`){B(e);let n=i&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){B(e);let a=i&&r?0:t.value.length;t.setSelectionRange(a,a),t.scrollLeft=r?-n:n}else if(!ce&&e.key===`Escape`){let t=E===`multiple`&&Array.isArray(D)?D.length===0:D===null,n=R(re,e.nativeEvent),r=E===`multiple`?[]:null;_.context.setInputValue(``,n),_.context.setSelectedValue(r,n),t||_.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(h&&e.key===`Backspace`&&t.value===``&&Array.isArray(D)&&D.length>0){let t=h.current.length,n=t>0?t-1:D.length-1,r=D.filter((e,t)=>t!==n);A(e.nativeEvent),_.context.setSelectedValue(r,R(M,e.nativeEvent))}else if(h&&e.key===bn(b)[0]&&(t.selectionStart??0)===0&&D.length>0&&(e.preventDefault(),h.current[h.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&oe&&t.value===``)B(e),_.state.activeIndex!==null&&Sn(_,_.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&oe){let t=_.state.activeIndex,n=e.nativeEvent;if(t===null){if(k)return;_.setOpen(!1,R(M,n));return}B(e),Sn(_,t,n)}}}},ke],stateAttributesMapping:Y}),Me=g?(0,q.jsx)(y.Provider,{value:ue,children:je}):je;return(0,q.jsxs)(H.Fragment,{children:[oe&&ve&&(0,q.jsx)(_n,{ref:_.context.startDismissRef}),Me]})});function Q(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=Pe(e.nativeEvent),a=Be(i)?i:null;a&&!A(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||ve(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,R(Je,e.nativeEvent))))}var wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=T(),s=W(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=vn(s),m=l,h=yn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return F(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Q(e,s,m,e=>A(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:Y})}),Tn=H.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:o,style:s,...l}=e,{state:u,disabled:d,setTouched:f,validationMode:p,validation:m}=T(),{labelId:h}=ie(),g=W(),_=g.useState(`selectionMode`),v=K(),y=g.useState(`readOnly`),b=g.useState(`required`),ee=g.useState(`positionerElement`),x=g.useState(`listElement`),S=g.useState(`popupElementId`),C=g.useState(`triggerProps`,!0),w=g.useState(`inputInsidePopup`),te=g.useState(`id`),ne=g.useState(`labelId`),re=g.useState(`open`),ae=g.useState(`selectedValue`),oe=g.useState(`activeIndex`),ce=g.useState(`selectedIndex`),D=g.useState(`hasSelectedValue`),O=tn(),k=St(),le=d||v||a,ue=yn(),de=vn(g),fe=H.useRef(null),pe=se(le,fe);at({id:w?o:void 0});let me=w?o??te:o,ge=je(h,ne),_e;re&&w?_e=S??on(te):re&&(_e=x?.id);let ve=H.useRef(``);function ye(e){ve.current=e.pointerType}let{reference:xe}=be(g.interactions,{enabled:!re&&!y&&!v&&_===`single`,listRef:g.context.labelsRef,activeIndex:oe,selectedIndex:ce,onMatch(e){let t=g.context.valuesRef.current[e];t!==void 0&&g.context.setSelectedValue(t,R(M))}}),{reference:Se}=zt(g.interactions,{enabled:!v,event:`mousedown`,stickIfOpen:!1}),{buttonRef:Ce,getButtonProps:we}=E({native:i,disabled:le}),Te={...u,readOnly:y,open:re,disabled:le,popupSide:de,listEmpty:ue,placeholder:_!==`none`&&!D},Ee=g.useStateSetter(`triggerElement`);return F(`button`,e,{ref:[t,Ce,fe,Ee],state:Te,props:[C,Se,xe,{id:me,tabIndex:w?0:-1,role:w?`combobox`:void 0,"aria-expanded":re,"aria-haspopup":w?`dialog`:`listbox`,"aria-controls":_e,"aria-required":w&&b||void 0,"aria-readonly":w&&y||void 0,"aria-labelledby":ge,onPointerDown:ye,onPointerEnter:ye,onFocus(){pe(!0),le||k.start(0,g.context.forceMount)},onBlur(e){if(!A(ee,e.relatedTarget)&&(f(!0),pe(!1),p===`onBlur`)){let e=_===`none`?O:ae;m.commit(e)}},onMouseDown(e){if(le||(w||g.interactions.set(`anchorElement`,e.currentTarget),g.context.forceMount(),ve.current!==`touch`&&(g.context.inputRef.current?.focus(),w||e.preventDefault()),re))return;let t=he(e.currentTarget);function n(e){let t=g.state.triggerElement;if(!t)return;let n=Pe(e),r=g.state.positionerElement,i=g.state.listElement;A(t,n)||A(r,n)||A(i,n)||z(e,t)||g.setOpen(!1,R(c,e))}w&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(B(e),g.setOpen(!0,R(Dt,e.nativeEvent)),g.context.inputRef.current?.focus())}},m.getValidationProps(le,l),we],stateAttributesMapping:Y})}),En=H.createContext(null);function Dn(e){let{children:t}=e,{filteredItems:n}=en(),r=H.useContext(En)||n;return(0,q.jsx)(H.Fragment,{children:r.map(t)})}var On=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=W(),l=!!Z(!0),{filteredItems:u,hasItems:d}=en(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,y=u.length===0,b=c.useStateSetter(`positionerElement`),ee=c.useStateSetter(`listElement`),x=H.useMemo(()=>typeof o==`function`?n||=(0,q.jsx)(Dn,{children:o}):o,[o]),S={empty:y},C=c.useState(`defaultPopupId`),w=F(`div`,e,{state:S,ref:[t,ee,l?null:b],props:[h,{children:x,tabIndex:-1,id:C,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;B(e),Sn(c,t,e.nativeEvent)}}},s]});if(g)return w;let T=d&&!_?void 0:c.context.labelsRef;return(0,q.jsx)(O,{elementsRef:c.context.listRef,labelsRef:T,children:w})}),kn=H.createContext(void 0);function An(){let e=H.useContext(kn);if(e===void 0)throw Error(Et(20));return e}var jn=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=W(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,q.jsx)(kn.Provider,{value:n,children:(0,q.jsx)(xt,{ref:t,...r})}):null}),Mn=H.forwardRef(function(e,t){let n=W(),r=An(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),c=n.useState(`triggerElement`),l=n.useState(`inputElement`),u=n.useState(`inputGroupElement`),d=n.useState(`inputInsidePopup`),f=yn(),{element:p,positioning:m,open:h,mounted:g}=Ve(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(d?c:u??l),collisionAvoidance:e.collisionAvoidance??s,lazyFlip:!0},state:{empty:f}});return At(h&&i,a===`touch`,o,c),I(()=>{n.set(`popupSide`,m.side)},[n,m.side]),(0,q.jsxs)(gn.Provider,{value:m,children:[g&&i&&(0,q.jsx)(N,{inert:Qe(!h),cutout:u??l??c}),p]})}),$=H.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=W(),u=Z(),d=c.useState(`mounted`),f=c.useState(`open`),p=c.useState(`openMethod`),m=c.useState(`instantType`),g=c.useState(`popupProps`),_=c.useState(`transitionStatus`),v=c.useState(`inputInsidePopup`),y=c.useState(`inputElement`),b=c.useState(`modal`),ee=c.useState(`id`),x=yn(),S=s.id??(v?on(ee):void 0);I(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||S),()=>{c.set(`popupElementId`,void 0)}),[c,S]),h({open:f,ref:c.context.popupRef,onComplete(){f&&c.context.onOpenChangeComplete?.(!0)}});let C={open:f,side:u.side,align:u.align,anchorHidden:u.anchorHidden,transitionStatus:_,empty:x,instant:m},w=F(`div`,e,{state:C,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[g,{id:S,role:v?`dialog`:`presentation`,onFocus(e){let t=Pe(e.nativeEvent);p!==`touch`&&(A(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},dt(_),s],stateAttributesMapping:l}),T=a===void 0?v?e=>e===`touch`?c.context.popupRef.current:y:!1:a,E=o??(v?void 0:!1),te=!v||b;return(0,q.jsx)(vt,{store:c.interactions,disabled:!d,modal:te,openInteractionType:p,initialFocus:T,returnFocus:E,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,q.jsxs)(H.Fragment,{children:[w,te&&(0,q.jsx)(_n,{ref:c.context.endDismissRef})]})})}),Nn=H.createContext(void 0),Pn=H.createContext(!1);function Fn(){return H.useContext(Pn)}var In=Ct(ee(),1);function Ln(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=Wt({guess:!0,index:l}),m=W(),h=Fn(),g=G(),{props:_,id:v,selectionMode:y,disabled:b,readOnly:ee,isItemEqualToValue:x}=m.useState(`itemRoot`),S=b||u,C=y!==`none`,w=l??i??p.index,T=w!==-1,te=m.useState(`isActive`,w),ne=m.useState(`isSelected`,c),re=H.useRef(null),ie=v!=null&&T?`${v}-${w}`:void 0,ae=!!ne&&C;I(()=>{if(!T||!r&&l==null)return;let e=m.context.listRef.current;return e[w]=re.current,()=>{delete e[w]}},[T,r,w,l,m]),I(()=>{if(!T||g)return;let e=m.context.valuesRef.current;return e[w]=c,()=>{delete e[w]}},[T,g,w,c,m]),I(()=>{if(!T||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Mt(w,c,m.context.valuesRef.current,e,x,t):Ft(c,e,x)&&(t=w),m.set(`selectedIndex`,t)},[T,g,m,w,c,x]);let{getButtonProps:oe,buttonRef:se}=E({disabled:S,focusableWhenDisabled:!0,native:d,composite:!0}),ce={disabled:S,selected:ae,highlighted:te};function D(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(In.flushSync(t),m.context.requestSubmit()):t()}let O={id:ie,role:h?`gridcell`:`option`,"aria-selected":C?ae:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){S||ee||D(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,S||ee||e.button!==0||t||!te||D(e.nativeEvent)}},k=F(`div`,t,{ref:[se,n,p.ref,re],state:ce,props:[_,O,f,oe]});return(0,q.jsx)(Nn.Provider,{value:ae,children:k})}function Rn(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=en(),a=t.value??null,o=Ot(i,a,r);return(0,q.jsx)(Ln,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var zn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,q.jsx)(Rn,{componentProps:e,forwardedRef:t}):(0,q.jsx)(Ln,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Bn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=o.useState(`hasSelectionChips`),c=H.useRef([]),l=F(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Ut,{onMouseDown(e){Q(e,o,o.state.disabled)}},a]});return(0,q.jsx)(X.Provider,{value:c,children:(0,q.jsx)(O,{elementsRef:c,children:l})})}),Vn=H.createContext(void 0);function Hn(){let e=H.useContext(Vn);if(e===void 0)throw Error(Et(17));return e}var Un=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=hn(),c=Lt(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=Wt();function m(e){let t=p,[n,r]=bn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=xn(p,d.length),B(e),In.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:ht,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),R(M,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(B(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(B(e),In.flushSync(()=>{o.setOpen(!0,R(Dt,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=F(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,q.jsx)(Vn.Provider,{value:p,children:h})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=W(),l=Hn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=E({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function v(e){let t=e.nativeEvent,n=R(De,t),r=c.state.activeIndex;if(r!=null){let e=Ot(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:Vt(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return F(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){v(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||v(e).isPropagationAllowed||B(e)}},s,g]})}),Gn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=en(),c=W(),l=qt(),u=s.length===0?a:null;return F(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Kn={...x,...w},qn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=T(),u=W(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),g=u.useState(`selectedValue`),_=u.useState(`hasSelectionChips`),v=tn(),y=!1;y=d===`none`?v!==``:d===`single`?g!=null:_;let b=l||f||i,{buttonRef:ee,getButtonProps:x}=E({native:a,disabled:b}),{mounted:S,transitionStatus:w,setMounted:te}=le(y),ne={disabled:b,visible:y,open:m,transitionStatus:w};h({open:y,ref:u.context.clearRef,onComplete(){y||te(!1)}});let re=F(`button`,e,{state:ne,ref:[t,ee,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||p)return;let t=Vt(e);u.context.setInputValue(``,R(C,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(g)?[]:null,R(C,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,x],stateAttributesMapping:Kn});return o||S?re:null}),Jn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Yn({autoHighlight:e=!0,...t}){return(0,q.jsx)(ke,{children:(0,q.jsx)(J,{autoHighlight:e,...t})})}var Xn=fn;function Zn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:a,style:o,ref:s,...c}){let l=wt(Jn,{clear:r,open:i});return(0,q.jsx)(wn,{className:Xe(`ui-combobox`,a),style:o,render:(0,q.jsx)(Ce,{size:e,leading:t,trailing:(0,q.jsxs)(q.Fragment,{children:[n&&(0,q.jsx)(qn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":l.clear,children:(0,q.jsx)(ze,{icon:u,size:_[e]})}),(0,q.jsx)(Tn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${b}`,"aria-label":l.open,children:(0,q.jsx)(ze,{icon:ge,size:_[e]})})]})}),children:(0,q.jsx)(Cn,{ref:qe(s),className:`ui-field-box__control`,...c})})}function Qn({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=qe(i);return(0,q.jsx)(wn,{className:Xe(`ui-combobox-chips`,n),style:r,render:(0,q.jsx)(Ce,{size:`large`}),children:(0,q.jsx)(Bn,{className:`ui-combobox-chips__row`,children:(0,q.jsx)(fn,{children:n=>(0,q.jsxs)(q.Fragment,{children:[e(n),(0,q.jsx)(Cn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function $n({removeLabel:e,className:t,children:n,...r}){let i=wt(Jn,{remove:e});return(0,q.jsxs)(Un,{className:Xe(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,q.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,q.jsx)(Wn,{className:`ui-combobox-chip__remove ui-hover-fade ${b}`,"aria-label":i.remove,children:(0,q.jsx)(ze,{icon:u,size:12})})]})}function er({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,q.jsxs)(Tn,{ref:qe(i),className:m(e,n),...a,children:[t,(0,q.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,q.jsx)(ze,{icon:ge,className:`ui-field-trigger__icon`})]})}function tr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:i,empty:a,foot:o,container:s,className:c,children:l,...u}){let d=wt(Jn),[f,m]=pe();return(0,q.jsx)(jn,{container:r(s),children:(0,q.jsx)(Mn,{ref:m,className:Xe(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,q.jsxs)($,{className:ot(c),...u,children:[i!==void 0&&(0,q.jsx)(Ce,{className:`ui-combobox-search`,leading:(0,q.jsx)(ze,{icon:p}),children:(0,q.jsx)(Cn,{className:`ui-field-box__control`,placeholder:i,"aria-label":i})}),(0,q.jsx)(Gn,{className:`ui-combobox-empty`,children:a??d.empty}),(0,q.jsx)(ct,{children:(0,q.jsx)(On,{className:`ui-option-list`,children:l})}),o!==void 0&&(0,q.jsx)(`div`,{className:`ui-combobox-foot`,children:o})]})})})}function nr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,q.jsx)(zn,{className:o(r),...a,children:(0,q.jsx)(k,{icon:e,tag:t,description:n,text:ae(i),label:i})})}var rr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},ir=kt({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ar(){let e=ut(ir);return(0,q.jsxs)(Yn,{items:e.cities,children:[(0,q.jsx)(Zn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,q.jsx)(tr,{children:e=>(0,q.jsx)(nr,{value:e,children:e},e)})]})}function or(){let e=ut(ir);return(0,q.jsxs)(Yn,{items:e.cities,defaultValue:e.cities[4],children:[(0,q.jsx)(Zn,{"aria-label":e.city,style:{width:260}}),(0,q.jsx)(tr,{children:e=>(0,q.jsx)(nr,{value:e,children:e},e)})]})}function sr(){let e=ut(ir);return(0,q.jsxs)(Yn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,q.jsx)(Zn,{"aria-label":e.city,style:{width:260}}),(0,q.jsx)(tr,{children:e=>(0,q.jsx)(nr,{value:e,children:e},e)})]})}function cr(){let n=ut(ir),r=[{value:`sato`,label:n.sato,team:n.sales},{value:`suzuki`,label:n.suzuki,team:n.dev},{value:`takahashi`,label:n.takahashi,team:n.design},{value:`tanaka`,label:n.tanaka,team:n.dev},{value:`ito`,label:n.ito,team:n.hr},{value:`watanabe`,label:n.watanabe,team:n.sales}];return(0,q.jsxs)(Yn,{items:r,defaultValue:r[2],children:[(0,q.jsx)(er,{"aria-label":n.owner,style:{width:260},children:(0,q.jsx)(Xn,{placeholder:n.chooseOwner})}),(0,q.jsx)(tr,{search:n.byName,empty:n.none,foot:(0,q.jsx)(D,{tone:`plain`,size:`small`,leading:(0,q.jsx)(ze,{icon:e}),style:{width:`100%`},children:n.invite}),children:e=>(0,q.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]})}function lr(){let e=ut(ir),n=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[r,i]=(0,H.useState)(n.slice(0,2));return(0,q.jsxs)(`div`,{style:{width:440},children:[(0,q.jsxs)(Yn,{multiple:!0,items:n,value:r,onValueChange:i,children:[(0,q.jsx)(Qn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,q.jsx)($n,{children:e.label},e.value))}),(0,q.jsx)(tr,{children:e=>(0,q.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]}),(0,q.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(r.length)})]})}function ur(){let e=ut(ir);return(0,q.jsxs)(P,{children:[(0,q.jsx)(L,{id:`basic`,code:{ja:`import {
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
}`},needs:[],title:e.typing,note:e.typingNote,of:ar}),(0,q.jsx)(L,{id:`chosen`,code:{ja:`import {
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
}`},needs:[],title:e.chosen,of:or}),(0,q.jsx)(L,{id:`disabled`,code:{ja:`import {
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
}`},needs:[],title:e.disabled,of:sr}),(0,q.jsx)(L,{id:`owner`,code:{ja:`import { Plus, User } from "lucide-react";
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
}`},needs:[`button`],title:e.inside,note:e.insideNote,of:cr}),(0,q.jsx)(L,{id:`guests`,code:{ja:`import { User } from "lucide-react";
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
        {\`\${guests.length}名に案内を送ります\`}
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
        {\`将向 \${guests.length} 人发送通知\`}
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