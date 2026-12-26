import{t as e}from"./plus-D5dew3gZ.js";import{$ as t,$a as n,$o as r,$s as i,Aa as a,Ai as o,Ba as s,Bo as c,Cc as l,Cn as u,Co as d,Da as f,Di as p,Do as m,Ea as h,Ei as g,Eo as _,Fa as v,Fo as y,Ha as ee,Ho as b,Hs as te,Ia as ne,Is as x,Ji as S,Ks as C,La as w,Ls as T,Ma as re,Mc as E,Mi as D,Na as ie,Ni as ae,No as oe,Oi as se,Oo as O,Pa as ce,Po as le,Ps as k,Q as ue,Qc as A,Qn as de,Qo as fe,Qs as pe,Sc as me,Sn as he,So as ge,To as _e,Ua as ve,Uo as ye,Us as be,Vo as xe,Vs as Se,Wc as Ce,Wo as we,Xc as Te,Xs as Ee,Ys as De,Z as Oe,Za as ke,Zc as Ae,Zs as j,_c as je,_n as Me,_o as Ne,ac as M,at as Pe,bc as Fe,bn as Ie,ci as Le,co as Re,cs as ze,ct as Be,dn as Ve,do as He,dr as Ue,ds as N,ec as We,eo as Ge,et as Ke,fc as qe,fn as Je,fo as Ye,fr as P,fs as Xe,gc as F,gn as Ze,go as Qe,hn as $e,ho as et,ia as tt,ic as nt,is as rt,it,ja as at,ji as ot,jo as st,ka as ct,kc as lt,ki as ut,ko as dt,lc as ft,lo as pt,lt as mt,mn as ht,mo as gt,ms as _t,nc as vt,ns as yt,nt as bt,oc as I,os as L,ot as xt,pc as R,pn as St,po as Ct,qo as wt,rs as Tt,rt as Et,sc as Dt,so as Ot,st as kt,tc as At,to as jt,ts as Mt,tt as Nt,uc as Pt,ui as Ft,uo as It,vo as z,wn as Lt,wo as Rt,xc as zt,xo as Bt,xs as B,yc as Vt,zo as Ht,zs as Ut}from"./index-ifZtnBK4.js";var Wt=new Map;function V(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${de(t)}|${JSON.stringify(r)}`,a=Wt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=Ze(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=Ze(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=Ze(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Wt.set(i,s),s}var H=A(Ae(),1),Gt=`⁠`;function U(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=_t(),n=H.useRef(null);return H.useEffect(()=>{if(!e||vt)return;let r=n.current;if(r==null)return;let i=U(r);if(i==null)return;let a=i.data,o=`${a}${Gt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=Ne(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return z(n.current,u)?void 0:u}var Jt=H.createContext(void 0),Yt=H.createContext(void 0),Xt=H.createContext(!1),Zt=H.createContext(``),Qt=H.createContext(!1);function W(){let e=H.useContext(Jt);if(!e)throw Error(nt(22));return e}function G(){let e=H.useContext(Yt);if(!e)throw Error(nt(24));return e}function $t(){return H.useContext(Zt)}function en(){return H.useContext(Xt)}function K(){return H.useContext(Qt)}var tn={...Ke,items:e=>e.items,hasNullItemLabel:(e,t)=>t?Je(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Nt(t,e,n)):Nt(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>y.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends t{interactions=q(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function q(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function rn(e){return e==null?void 0:`${e}-popup`}function an(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function on(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var sn=V;function cn(e,t,n){let r=e.get(t);if(r!==void 0||n===bt)return r;for(let[r,i]of e)if(Nt(r,t,n))return i}var J=qe();function ln(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:i=null,selectedValue:o,onSelectedValueChange:s,defaultInputValue:c,inputValue:u,open:d,defaultOpen:p=!1,selectionMode:g,name:v,form:y,disabled:ee=!1,readOnly:b=!1,required:te=!1,inputRef:ne,grid:x=!1,items:S,filteredItems:C,filter:T,filterQuery:E,openOnInputClick:D=!0,autoHighlight:ie=!1,keepHighlight:ae=!1,highlightItemOnHover:se=!0,loopFocus:O=!0,itemToStringLabel:ce,itemToStringValue:k,isItemEqualToValue:A=bt,virtualized:de=!1,inline:ve=!1,fillInputOnItemPress:ye=!0,modal:be=!1,limit:xe=-1,autoComplete:Se=`list`,formAutoComplete:Ce,locale:we,submitOnItemClick:Te=!1}=e,{clearErrors:Oe}=h(),{setDirty:ke,validityData:Ae,setFilled:Ne,name:Ie,disabled:Le,setTouched:Re,setFocused:Ue,validationMode:We,validation:Ge,setValidityData:Ke}=w(),qe=He(),Je=re({id:t}),Ye=sn({locale:we}),P=Array.isArray(S)?null:S;if(P&&typeof P.label!=`function`)throw Error(nt(100));let F=P?P.data:S,$e=P?.value,rt=$e?void 0:F,ot=H.useMemo(()=>{if(!C||!$e)return;let e=Ve(C),t=e.map($e),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return cn(n,r,i)}}},[C,$e]),st=H.useMemo(()=>P?e=>P.label(e,A,e=>{let t=ot?.findItem(e,A);return t==null?Ze(e,ce):P.itemLabel(t)}):ce,[P,ce,ot,A]),ct=H.useMemo(()=>P?Object.assign(e=>P.itemLabel(e),{selected:e=>Ze(e,st)}):ce,[P,st,ce]);function lt(e){return Ze(e,st)}let[ut,dt]=H.useState(!1),[ft,pt]=H.useState(null),ht=H.useRef(ft),gt=H.useRef([]),_t=H.useRef([]),vt=H.useRef(null),R=H.useRef(null),Ct=H.useRef(null),wt=H.useRef(null),Ot=H.useRef(null),kt=H.useRef(null),At=H.useRef(!1),jt=H.useRef(null),Ft=H.useRef(null),It=H.useRef(null),z=l(()=>({index:-1,query:null})).current,B=H.useRef(null),Ut=H.useRef([]),Wt=H.useRef(null),V=Le||ee,Gt=Ie??v,U=g===`multiple`,Kt=g===`single`,W=u!==void 0||c!==void 0,G=F!==void 0,$t=C!==void 0,en=G||$t,K;K=ie===`always`?`always`:ie?`input-change`:!1;let[q,rn]=a({controlled:o,default:U?i??Vt:i,name:`Combobox`,state:`selectedValue`}),ln=H.useMemo(()=>T===null?()=>!0:T===void 0?an(Ye,ct):T,[T,Ye,ct]),un=l(()=>W?c??``:Kt?lt(q):``).current,[Y,dn]=a({controlled:u,default:un,name:`Combobox`,state:`inputValue`}),fn={id:Je,selectedValue:q,items:rt,inline:ve,selectionMode:g,name:Gt,form:y,disabled:V,readOnly:b,required:te,grid:x,virtualized:de,openOnInputClick:D,itemToStringLabel:st,modal:be,autoHighlight:K,isItemEqualToValue:A,submitOnItemClick:Te,hasInputValue:W},pn=l(()=>({target:vt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=m({open:d,defaultOpen:p,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new nn({...oe(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Fe,id:Je,selectionMode:g,disabled:V,readOnly:b,isItemEqualToValue:A},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:g===`none`,instantType:void 0,adaptiveOrigin:void 0},{...le(),handleUnmount:zt,setInputValue:zt,setSelectedValue:zt,setIndices:zt,handleSelection:zt,forceMount:zt,requestSubmit:zt,listRef:gt,labelsRef:_t,popupRef:vt,emptyRef:kt,inputRef:R,startDismissRef:wt,endDismissRef:Ot,chipsContainerRef:jt,clearRef:Ft,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:It},tn),pn),hn=St(F),gn=!Z&&ft!==null?ft:String(Y).trim(),_n=Kt?lt(q):``,vn=Kt&&!ut&&gn!==``&&on(Ye,_n,gn),yn=E??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!P||P.hasValue(q,A)),Sn=H.useMemo(()=>F?Ve(F):Vt,[F]),Cn=H.useMemo(()=>{if(C&&!xn)return C;if(!F)return Vt;if(hn){let e=F,t=[],n=0;for(let r of e){if(xe>-1&&n>=xe)break;let e=xe>-1?xe-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;ln(t,bn,ct)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return xe>-1?Sn.slice(0,xe):Sn;let e=[];for(let t of Sn){if(xe>-1&&e.length>=xe)break;ln(t,bn,ct)&&e.push(t)}return e},[C,xn,F,hn,bn,xe,ln,ct,Sn]),Q=H.useMemo(()=>{if(ot&&Cn===C)return ot.values;let e=Ve(Cn);return $e?e.map(e=>$e(e)):e},[Cn,C,ot,$e]);mt(()=>{ve&&Z&&G&&g!==`none`&&X.set(`selectedIndex`,it(Q,q,A,U))});let wn=g===`none`?Y:q,Tn=H.useMemo(()=>g===`none`?wn:Array.isArray(q)?q.map(e=>Me(e,k)):Me(q,k),[wn,k,g,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!W&&!Nn,In=Fn&&!ut,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&Y===_n,zn=Rt(An),{openMethod:Bn,triggerProps:Vn}=et(Z),Hn=I(()=>Tn);f(Nn?zn:R,Je,wn,Hn,!V,v);let Un=I(()=>{F?_t.current=Q.map(lt):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===ze,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:L,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,Xe(a,i,{index:n})),o?.(t)}let Gn=I(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=I((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(At.current=n.reason===r,n.reason===`input-change`){Z&&ft!==null&&pt(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&dt(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=vt.current;for(let t of Dt(n.firstElementChild??n)){if(!Pt(t)||(e?!j(e,t):t.getAttribute(`role`)===`dialog`))break;if(tt(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=I(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===ft||Y===_n);!e&&(t||Y===``||Rn)&&dt(!1),pt(null),t&&Kn(``,N(r))}),Jn=I((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!kt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&ft!==null&&qn(n.reason===fe),!t&&ut&&(Kt?($||pt(gn),gn===``&&dt(!1)):U&&($||pt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,N(r,n.event,void 0,{isItemPress:n.reason===yt})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Re(!0),Ue(!1),We===`onBlur`))){let e=g===`none`?Y:q;Ge.commit(e)}}),Yn=I((e,t)=>{s?.(e,t),t.isCanceled||(rn(e),(g===`none`&&vt.current&&ye||Kt&&!X.state.inputInsidePopup)&&Kn(lt(e),N(t.reason,t.event)))}),Xn=I((e,t)=>{let n=pe(e),i=It.current??e;It.current=null;let a=N(yt,i),o=Ee(n,`a`)?.getAttribute(`href`);if(o)o.startsWith(`#`)&&X.setOpen(!1,a);else if(U){let e=Array.isArray(q)?q:[],n=Be(e,t,A),i=n?xt(e,t,A):[...e,t];if(Yn(i,a),a.isCanceled||!(R.current&&R.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,N(r,a.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,a)}else{if(Yn(t,a),a.isCanceled)return;X.setOpen(!1,a)}}),Zn=I(()=>{let e=Ct.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=I(()=>{if(dt(!1),pt(null),Gn(g===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!At.current){let e=Kt&&!X.state.inputInsidePopup?lt(q):``;R.current&&R.current.value!==e&&Kn(e,N(e===``?r:L))}}),$n=H.useMemo(()=>$&&On?{current:Ee(On,`[role="dialog"]`)}:vt,[$,On]);M(()=>{pn.target=$n},[pn,$n]),M(function(){let e=ht.current!==null&&ft===null;if(ht.current=ft,Z&&(!e||!G)||(Z||(Wt.current=null),g===`none`))return;let t=G?Q:Ut.current;Gn({selectedIndex:it(t,q,A,U)})},[Z,ft,q,g,U,G,Q,A,Gn]),M(()=>{F&&(Ut.current=Q,gt.current.length=Q.length)},[F,Q]),M(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=I(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=en?Q:Ut.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=R.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||De(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(Y).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||R.current&&R.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ut.current,i=Et(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?it(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,L);return}let r=e[n],i=z.value,a=Nt(r,i,A);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=Et(Q,i,A);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,L),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,L)});M(er,[En,K,er,z,Ln,en,Q,$,Z,$n,X,Y]),M(()=>{Ne(g===`none`?String(Y)!==``:U?Array.isArray(q)&&q.length>0:q!=null)},[Ne,g,Y,q,U]),H.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&dt(!0)}function nr(){Z&&ft!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,N(L)))}function ar(){g!==`none`&&(Oe(Gt),ke(Pe(q,Ae.initialValue,A)),Ge.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){g===`none`&&(Oe(Gt),ke(Y!==Ae.initialValue),Ge.change(Y))}Qe(gn,tr),Qe(Z,nr),Qe(q,ar),Qe(_n,or),Qe(F,or),Qe(Y,sr);let cr=x?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=b?`none`:Se),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,Se,b]),pr=_e(X.interactions,{enabled:!V&&D,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:Mt}),mr=Ht(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=pe(e);return!j(An,t)&&!j(Ft.current,t)&&!j(jt.current,t)&&!j(Mn,t)}}),hr=Lt(X.interactions,{enabled:!V,id:Je,listRef:gt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:O,allowEscape:O&&!K,focusItemOnOpen:ut||g===`none`&&!K?!1:`auto`,focusItemOnHover:se,resetOnPointerLeave:!ae,orientation:x?`horizontal`:void 0,rtl:qe===`rtl`,disabledIndices:Vt,grid:x?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(U?!Pe(q,r,A):Nt(q,r,A)))||Gn({activeIndex:e,type:n&&!t?Tt:he(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>je(hr.reference,{onKeyDown(e){x&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,x,X]),_r=H.useMemo(()=>je(_,mr.floating),[mr.floating]),vr=H.useMemo(()=>je(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Fe,id:Je,selectionMode:g,disabled:V,readOnly:b,isItemEqualToValue:A}},[hr.item,Je,g,V,b,A]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};mt(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};M(()=>{X.update({...xr,inputOwnsFormValue:g===`none`&&(ve||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=me(ne,Ge.inputRef,Ct),Cr=H.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:Me(wn,k),[wn,k]),Tr=U&&Array.isArray(q)&&q.length>0,Er=!U&&!(g===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=Me(e,k);return(0,J.jsx)(`input`,{type:`hidden`,form:y,name:Gt,value:t,disabled:V},t)}),[U,q,y,Gt,k,V]),kr=(0,J.jsxs)(H.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...Ge.getValidationProps(V,{onFocus(){Nn?An?.focus():(R.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||b)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=N(L,e.nativeEvent),i=()=>Ut.current.findIndex(e=>Me(e,k).toLowerCase()===n||lt(e).toLowerCase()===n);function a(){if(g===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=_t.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),F&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:Je&&Dr==null?`${Je}-hidden-input`:void 0,form:y,name:Dr,type:ue(Ke!==zt,Gt,Ce,te,ne),autoComplete:Ce,disabled:V,required:te&&!Tr,readOnly:b,value:wr,ref:Sr,style:Dr?Bt:ge,onInvalid:at,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:V,children:kr})})})})})}function un(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(ln,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function Y(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?ht(a,o,i):$e(a,o,i)),(0,J.jsx)(H.Fragment,{children:d})}var dn=`data-popup-side`,fn=`data-list-empty`,pn={...te,...ve,popupSide:e=>e?{[dn]:e}:null,listEmpty:e=>e?{[fn]:``}:null},X=H.createContext(void 0);function Z(){return H.useContext(X)}var mn=H.createContext(void 0);function hn(e){let t=H.useContext(mn);if(t===void 0&&!e)throw Error(nt(21));return t}var gn=H.forwardRef(function(e,t){let n=W(),{buttonRef:r,getButtonProps:i}=T({native:!1}),a=me(t,r);function o(e){n.setOpen(!1,N(we,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:Bt})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return G().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=H.forwardRef(function(e,t){let{render:n,className:i,disabled:a=!1,id:o,style:s,...l}=e,{state:u,disabled:f,setTouched:p,validationMode:m,validation:h}=w(),{labelId:g}=ie(),_=Z(),y=!!hn(!0),b=W(),te=$t(),x=He(),S=b.useState(`required`),C=K(),T=b.useState(`readOnly`),re=b.useState(`name`),E=b.useState(`form`),D=b.useState(`selectionMode`),ae=b.useState(`autoHighlight`),oe=b.useState(`inputProps`),se=b.useState(`triggerProps`,!0),O=b.useState(`open`),le=b.useState(`mounted`),k=b.useState(`selectedValue`),ue=b.useState(`id`),A=b.useState(`inline`),de=b.useState(`modal`),pe=!!ae,me=_n(b),ge=f||C||a,_e=vn(),ve=ce(ge,b.context.inputRef),ye=y||A,be=!ye||de,xe=d(o??(ye?void 0:ue)),Se=y?ee:u,[Ce,we]=H.useState(null),Te=H.useRef(!1),Ee=H.useRef(null);M(()=>{O||(Ee.current=null)},[O]);let De=D===`none`&&!y,Oe=I(e=>{let t=y||b.state.inline;t&&!b.state.hasInputValue&&b.context.setInputValue(``,N(L)),b.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:De})}),ke=y?l:h.getValidationProps(ge,l);function Ae(e){b.context.setIndices({activeIndex:null,selectedIndex:null,type:he(e),event:e})}let j={...Se,open:O,disabled:ge,readOnly:T,popupSide:me,listEmpty:_e},je=F(`input`,e,{state:j,ref:[t,b.context.inputRef,Oe],props:[oe,se,{value:Ce??te,"aria-readonly":T||void 0,"aria-required":S||void 0,"aria-labelledby":g,disabled:ge,readOnly:T,required:D===`none`?S:void 0,form:E,...De&&re&&{name:re},id:xe,onFocus(){if(ve(!0),!A)return;let e=Ee.current;Ee.current=null,e!=null&&Object.hasOwn(b.context.valuesRef.current,e)&&b.context.setIndices({activeIndex:e})},onBlur(){p(!0),ve(!1);let e=b.state.activeIndex;if(A&&e!==null&&ae!==`always`&&(Ee.current=e,b.context.setIndices({activeIndex:null})),m===`onBlur`){let e=D===`none`?te:k;h.commit(e)}},onCompositionStart(e){At||(Te.current=!0,we(e.currentTarget.value))},onCompositionEnd(e){Te.current=!1;let t=e.currentTarget.value;we(null),b.context.setInputValue(t,N(fe,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,i=!n||n===`insertReplacementText`,a=Te.current||!i;function o(e){!T&&!ge&&e&&a&&(b.setOpen(!0,N(fe,t)),pe||Ae(t))}if(Te.current){let n=e.currentTarget.value;we(n),n===``&&!b.state.openOnInputClick&&!b.state.inputInsidePopup&&b.setOpen(!1,N(r,t));let i=n.trim(),a=pe&&i!==``;o(i),O&&b.state.activeIndex!==null&&!a&&Ae(t);return}let s=N(fe,t);if(b.context.setInputValue(e.currentTarget.value,s),s.isCanceled)return;let c=e.currentTarget.value===``,l=N(r,t);c&&!b.state.inputInsidePopup&&(D===`single`&&b.context.setSelectedValue(null,l),b.state.openOnInputClick||b.setOpen(!1,l)),o(e.currentTarget.value.trim()),O&&b.state.activeIndex!==null&&!pe&&Ae(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(ge||T){T&&e.key===`Enter`&&O&&b.state.activeIndex!==null&&c(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=x===`rtl`;if(e.key===`Home`){c(e);let n=We&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){c(e);let i=We&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!le&&e.key===`Escape`){let t=D===`multiple`&&Array.isArray(k)?k.length===0:k===null,n=N(wt,e.nativeEvent),r=D===`multiple`?[]:null;b.context.setInputValue(``,n),b.context.setSelectedValue(r,n),t||b.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(_&&e.key===`Backspace`&&t.value===``&&Array.isArray(k)&&k.length>0){let t=_.current.length,n=t>0?t-1:k.length-1,r=k.filter((e,t)=>t!==n);Ae(e.nativeEvent),b.context.setSelectedValue(r,N(L,e.nativeEvent))}else if(_&&e.key===yn(x)[0]&&(t.selectionStart??0)===0&&k.length>0&&(e.preventDefault(),_.current[_.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&O&&t.value===``)c(e),b.state.activeIndex!==null&&xn(b,b.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&O){let t=b.state.activeIndex,n=e.nativeEvent;if(t===null){if(A)return;b.setOpen(!1,N(L,n));return}c(e),xn(b,t,n)}}}},ke],stateAttributesMapping:pn}),Me=y?(0,J.jsx)(ne.Provider,{value:v,children:je}):je;return(0,J.jsxs)(H.Fragment,{children:[O&&be&&(0,J.jsx)(gn,{ref:b.context.startDismissRef}),Me]})});function Cn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=pe(e.nativeEvent),a=ft(i)?i:null;a&&!j(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||Ut(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,N(Mt,e.nativeEvent))))}var Q=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=w(),s=W(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=_n(s),m=l,h=vn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return F(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Cn(e,s,m,e=>j(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:pn})}),wn=H.forwardRef(function(e,t){let{render:n,className:r,nativeButton:a=!0,disabled:o=!1,id:s,style:l,...d}=e,{state:f,disabled:p,setTouched:m,validationMode:h,validation:g}=w(),{labelId:_}=ie(),v=W(),y=v.useState(`selectionMode`),ee=K(),b=v.useState(`readOnly`),te=v.useState(`required`),ne=v.useState(`positionerElement`),x=v.useState(`listElement`),S=v.useState(`popupElementId`),C=v.useState(`triggerProps`,!0),E=v.useState(`inputInsidePopup`),D=v.useState(`id`),ae=v.useState(`labelId`),oe=v.useState(`open`),se=v.useState(`selectedValue`),O=v.useState(`activeIndex`),le=v.useState(`selectedIndex`),k=v.useState(`hasSelectedValue`),ue=$t(),A=_t(),de=p||ee||o,fe=vn(),me=_n(v),he=H.useRef(null),ge=ce(de,he);re({id:E?s:void 0});let ve=E?s??D:s,ye=Oe(_,ae),be;oe&&E?be=S??rn(D):oe&&(be=x?.id);let Se=H.useRef(``);function Ce(e){Se.current=e.pointerType}let{reference:we}=u(v.interactions,{enabled:!oe&&!b&&!ee&&y===`single`,listRef:v.context.labelsRef,activeIndex:O,selectedIndex:le,onMatch(e){let t=v.context.valuesRef.current[e];t!==void 0&&v.context.setSelectedValue(t,N(L))}}),{reference:Te}=_e(v.interactions,{enabled:!ee,event:`mousedown`,stickIfOpen:!1}),{buttonRef:Ee,getButtonProps:De}=T({native:a,disabled:de}),ke={...f,readOnly:b,open:oe,disabled:de,popupSide:me,listEmpty:fe,placeholder:y!==`none`&&!k},Ae=v.useStateSetter(`triggerElement`);return F(`button`,e,{ref:[t,Ee,he,Ae],state:ke,props:[C,Te,we,{id:ve,tabIndex:E?0:-1,role:E?`combobox`:void 0,"aria-expanded":oe,"aria-haspopup":E?`dialog`:`listbox`,"aria-controls":be,"aria-required":E&&te||void 0,"aria-readonly":E&&b||void 0,"aria-labelledby":ye,onPointerDown:Ce,onPointerEnter:Ce,onFocus(){ge(!0),de||A.start(0,v.context.forceMount)},onBlur(e){if(!j(ne,e.relatedTarget)&&(m(!0),ge(!1),h===`onBlur`)){let e=y===`none`?ue:se;g.commit(e)}},onMouseDown(e){if(de||(E||v.interactions.set(`anchorElement`,e.currentTarget),v.context.forceMount(),Se.current!==`touch`&&(v.context.inputRef.current?.focus(),E||e.preventDefault()),oe))return;let t=i(e.currentTarget);function n(e){let t=v.state.triggerElement;if(!t)return;let n=pe(e),r=v.state.positionerElement,i=v.state.listElement;j(t,n)||j(r,n)||j(i,n)||Ie(e,t)||v.setOpen(!1,N(xe,e))}E&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(c(e),v.setOpen(!0,N(rt,e.nativeEvent)),v.context.inputRef.current?.focus())}},g.getValidationProps(de,d),De],stateAttributesMapping:pn})}),Tn=H.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=G(),r=H.useContext(Tn)||n;return(0,J.jsx)(H.Fragment,{children:r.map(t)})}var Dn=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,l=W(),u=!!hn(!0),{filteredItems:d,hasItems:f}=G(),p=l.useState(`selectionMode`),m=l.useState(`grid`),h=l.useState(`readOnly`),g=l.useState(`listProps`),_=l.useState(`virtualized`),v=l.useState(`forceMounted`),y=p===`multiple`,ee=d.length===0,b=l.useStateSetter(`positionerElement`),te=l.useStateSetter(`listElement`),ne=H.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(En,{children:o}):o,[o]),x={empty:ee},S=l.useState(`defaultPopupId`),C=F(`div`,e,{state:x,ref:[t,te,u?null:b],props:[g,{children:ne,tabIndex:-1,id:S,role:m?`grid`:`listbox`,"aria-multiselectable":y?`true`:void 0,"aria-readonly":!m&&h?!0:void 0,onKeyDown(e){if(!(l.state.disabled||l.state.readOnly)&&e.key===`Enter`){let t=l.state.activeIndex;if(t==null)return;c(e),xn(l,t,e.nativeEvent)}}},s]});if(_)return C;let w=f&&!v?void 0:l.context.labelsRef;return(0,J.jsx)(ct,{elementsRef:l.context.listRef,labelsRef:w,children:C})}),On=H.createContext(void 0);function kn(){let e=H.useContext(On);if(e===void 0)throw Error(nt(20));return e}var An=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=W(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(On.Provider,{value:n,children:(0,J.jsx)(gt,{ref:t,...r})}):null}),jn=H.forwardRef(function(e,t){let n=W(),r=kn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=vn(),{element:f,positioning:p,open:m,mounted:h}=pt(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??st,lazyFlip:!0},state:{empty:d}});return Re(m&&i,a===`touch`,o,s),M(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(mn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(Ye,{inert:Ct(!m),cutout:l??c??s}),f]})}),Mn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=W(),l=hn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),g=c.useState(`inputInsidePopup`),_=c.useState(`inputElement`),v=c.useState(`modal`),y=c.useState(`id`),ee=vn(),b=s.id??(g?rn(y):void 0);M(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||b),()=>{c.set(`popupElementId`,void 0)}),[c,b]),O({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let te={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:ee,instant:p},ne=F(`div`,e,{state:te,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:b,role:g?`dialog`:`presentation`,onFocus(e){let t=pe(e.nativeEvent);f!==`touch`&&(j(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},It(h),s],stateAttributesMapping:Se}),x=a===void 0?g?e=>e===`touch`?c.context.popupRef.current:_:!1:a,S=o??(g?void 0:!1),C=!g||v;return(0,J.jsx)(Ot,{store:c.interactions,disabled:!u,modal:C,openInteractionType:f,initialFocus:x,returnFocus:S,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(H.Fragment,{children:[ne,C&&(0,J.jsx)(gn,{ref:c.context.endDismissRef})]})})}),$=H.createContext(void 0),Nn=H.createContext(!1);function Pn(){return H.useContext(Nn)}var Fn=A(Te(),1);function In(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:c,value:l=null,index:u,disabled:d=!1,nativeButton:f=!1,...p}=t,m=s({guess:!0,index:u}),h=W(),g=Pn(),_=en(),{props:v,id:y,selectionMode:ee,disabled:b,readOnly:te,isItemEqualToValue:ne}=h.useState(`itemRoot`),x=b||d,S=ee!==`none`,C=u??i??m.index,w=C!==-1,re=h.useState(`isActive`,C),E=h.useState(`isSelected`,l),D=H.useRef(null),ie=y!=null&&w?`${y}-${C}`:void 0,ae=!!E&&S;M(()=>{if(!w||!r&&u==null)return;let e=h.context.listRef.current;return e[C]=D.current,()=>{delete e[C]}},[w,r,C,u,h]),M(()=>{if(!w||_)return;let e=h.context.valuesRef.current;return e[C]=l,()=>{delete e[C]}},[w,_,C,l,h]),M(()=>{if(!w||_)return;let e=h.state.selectedValue,t=h.state.selectedIndex;h.state.selectionMode===`multiple`&&Array.isArray(e)?t=kt(C,l,h.context.valuesRef.current,e,ne,t):Nt(l,e,ne)&&(t=C),h.set(`selectedIndex`,t)},[w,_,h,C,l,ne]);let{getButtonProps:oe,buttonRef:se}=T({disabled:x,focusableWhenDisabled:!0,native:f,composite:!0}),O={disabled:x,selected:ae,highlighted:re};function ce(e){function t(){h.context.handleSelection(e,l)}h.state.submitOnItemClick?(Fn.flushSync(t),h.context.requestSubmit()):t()}let le={id:ie,role:g?`gridcell`:`option`,"aria-selected":S?ae:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(h.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){x||te||ce(e.nativeEvent)},onMouseUp(e){let t=h.context.pointerDownItemRef.current===e.currentTarget;h.context.pointerDownItemRef.current=null,x||te||e.button!==0||t||!re||ce(e.nativeEvent)}},k=F(`div`,t,{ref:[se,n,m.ref,D],state:O,props:[v,le,p,oe]});return(0,J.jsx)($.Provider,{value:ae,children:k})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=G(),a=t.value??null,o=Et(i,a,r);return(0,J.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,J.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=o.useState(`hasSelectionChips`),c=H.useRef([]),l=F(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Fe,{onMouseDown(e){Cn(e,o,o.state.disabled)}},a]});return(0,J.jsx)(X.Provider,{value:c,children:(0,J.jsx)(ct,{elementsRef:c,children:l})})}),Bn=H.createContext(void 0);function Vn(){let e=H.useContext(Bn);if(e===void 0)throw Error(nt(17));return e}var Hn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),l=Z(),u=He(),d=o.useState(`disabled`),f=o.useState(`readOnly`),p=o.useState(`selectedValue`),{ref:m,index:h}=s();function g(e){let t=h,[n,r]=yn(u);return e.key===n?(e.preventDefault(),t=h>0?h-1:void 0):e.key===r?(e.preventDefault(),t=h<l.current.length-1?h+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(h,p.length),c(e),Fn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Tt,event:e.nativeEvent}),o.context.setSelectedValue(p.filter((e,t)=>t!==h),N(L,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(c(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(c(e),Fn.flushSync(()=>{o.setOpen(!0,N(rt,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let _=F(`div`,e,{ref:[t,m],state:{disabled:d,readOnly:f},props:[{tabIndex:-1,"aria-disabled":d||void 0,onKeyDown(e){if(d||f)return;let t=g(e);t===void 0?o.context.inputRef.current?.focus():l.current[t]?.focus()}},a]});return(0,J.jsx)(Bn.Provider,{value:h,children:_})}),Un=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,l=W(),u=Vn(),d=l.useState(`disabled`),f=l.useState(`readOnly`),p=l.useState(`selectedValue`),m=l.useState(`isItemEqualToValue`),h=d||i,{buttonRef:g,getButtonProps:_}=T({native:a,disabled:h||f,focusableWhenDisabled:!0}),v={disabled:h};function y(e){let t=e.nativeEvent,n=N(b,t),r=l.state.activeIndex;if(r!=null){let e=Et(l.context.valuesRef.current,p[u],m);e!==-1&&r===e&&l.context.setIndices({activeIndex:null,type:he(t),event:t})}return l.context.setSelectedValue(p.filter((e,t)=>t!==u),n),l.context.inputRef.current?.focus(),n}return F(`button`,e,{ref:[t,g],state:v,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){y(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||y(e).isPropagationAllowed||c(e)}},s,_]})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=G(),c=W(),l=Kt(),u=s.length===0?a:null;return F(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...C,...be},Kn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=w(),u=W(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),h=u.useState(`selectedValue`),g=u.useState(`hasSelectionChips`),_=$t(),v=!1;v=d===`none`?_!==``:d===`single`?h!=null:g;let y=l||f||i,{buttonRef:ee,getButtonProps:b}=T({native:a,disabled:y}),{mounted:te,transitionStatus:ne,setMounted:x}=dt(v),S={disabled:y,visible:v,open:m,transitionStatus:ne};O({open:v,ref:u.context.clearRef,onComplete(){v||x(!1)}});let C=F(`button`,e,{state:S,ref:[t,ee,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(y||p)return;let t=he(e);u.context.setInputValue(``,N(ye,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(h)?[]:null,N(ye,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,b],stateAttributesMapping:Gn});return o||te?C:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,J.jsx)(ke,{children:(0,J.jsx)(un,{autoHighlight:e,...t})})}var Yn=Y;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:a,style:o,ref:s,...c}){let l=S(qn,{clear:r,open:i});return(0,J.jsx)(Q,{className:R(`ui-combobox`,a),style:o,render:(0,J.jsx)(g,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":l.clear,children:(0,J.jsx)(B,{icon:lt,size:p[e]})}),(0,J.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${x}`,"aria-label":l.open,children:(0,J.jsx)(B,{icon:Ce,size:p[e]})})]})}),children:(0,J.jsx)(Sn,{ref:jt(s),className:`ui-field-box__control`,...c})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=jt(i);return(0,J.jsx)(Q,{className:R(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(g,{size:`large`}),children:(0,J.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(Y,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Sn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=S(qn,{remove:e});return(0,J.jsxs)(Hn,{className:R(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${x}`,"aria-label":i.remove,children:(0,J.jsx)(B,{icon:lt,size:12})})]})}function $n({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,J.jsxs)(wn,{ref:jt(i),className:se(e,n),...a,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,J.jsx)(B,{icon:Ce,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:r=6,search:i,empty:a,foot:s,container:c,className:l,children:u,...d}){let f=S(qn),[p,m]=n();return(0,J.jsx)(An,{container:Ge(c),children:(0,J.jsx)(jn,{ref:m,className:R(`ui-option-positioner`,p),positionMethod:`fixed`,side:e,align:t,sideOffset:r,collisionPadding:12,children:(0,J.jsxs)(Mn,{className:D(l),...d,children:[i!==void 0&&(0,J.jsx)(g,{className:`ui-combobox-search`,leading:(0,J.jsx)(B,{icon:E}),children:(0,J.jsx)(Sn,{className:`ui-field-box__control`,placeholder:i,"aria-label":i})}),(0,J.jsx)(Wn,{className:`ui-combobox-empty`,children:a??f.empty}),(0,J.jsx)(o,{children:(0,J.jsx)(Dn,{className:`ui-option-list`,children:u})}),s!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:s})]})})})}function tr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(Rn,{className:ot(r),...a,children:(0,J.jsx)(ut,{icon:e,tag:t,description:n,text:ae(i),label:i})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=Le({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=Ft(rr);return(0,J.jsxs)(Jn,{items:e.cities,children:[(0,J.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=Ft(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=Ft(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=Ft(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,J.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,J.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,J.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,J.jsx)(er,{search:t.byName,empty:t.none,foot:(0,J.jsx)(k,{tone:`plain`,size:`small`,leading:(0,J.jsx)(B,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=Ft(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,H.useState)(t.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,J.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)(Qn,{children:e.label},e.value))}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=Ft(rr);return(0,J.jsxs)(P,{children:[(0,J.jsx)(Ue,{id:`basic`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.typing,note:e.typingNote,of:ir}),(0,J.jsx)(Ue,{id:`chosen`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.chosen,of:ar}),(0,J.jsx)(Ue,{id:`disabled`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:or}),(0,J.jsx)(Ue,{id:`owner`,code:{ja:`import { Plus } from "lucide-react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.inside,note:e.insideNote,of:sr}),(0,J.jsx)(Ue,{id:`guests`,code:{ja:`import { useState } from "react";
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