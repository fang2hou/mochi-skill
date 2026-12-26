import{t as e}from"./plus-CYMRnhVx.js";import{$ as t,$c as n,$o as r,$s as i,Aa as a,Ac as o,Ai as s,Ao as c,Bo as l,Bs as u,Cc as d,Cn as f,Co as p,Da as m,Di as h,Do as g,Ei as _,Eo as ee,Fa as te,Fo as v,Fs as y,Gc as b,Go as x,Ho as ne,Hs as S,Ia as C,Io as w,Ji as T,Jo as E,La as re,Ls as ie,Ma as ae,Mi as D,Mo as oe,Na as O,Nc as se,Ni as ce,Oa as le,Oi as ue,Oo as de,Pa as fe,Po as pe,Q as me,Qa as k,Qc as he,Qn as ge,Qs as A,Ra as _e,Rs as ve,Sc as ye,Sn as be,So as xe,Ss as j,To as Se,Ua as Ce,Uo as we,Us as Te,Va as Ee,Vo as De,Wa as Oe,Wo as ke,Ws as Ae,Xs as je,Z as Me,Zc as Ne,Zs as Pe,_c as Fe,_n as Ie,_o as Le,ac as Re,as as ze,at as Be,bc as Ve,bn as He,cc as Ue,ci as We,co as Ge,ct as Ke,dc as qe,dn as Je,do as Ye,dr as Xe,ec as Ze,eo as Qe,es as $e,et as M,fn as N,fo as et,fr as tt,fs as P,gn as nt,go as rt,hn as it,ho as at,hs as ot,ia as st,is as ct,it as lt,ja as ut,ji as dt,ki as ft,ko as pt,lo as mt,ls as ht,lt as gt,mc as F,mn as _t,mo as vt,nc as yt,no as bt,ns as xt,nt as St,oc as I,ot as Ct,pc as wt,pn as Tt,po as Et,ps as Dt,qs as Ot,rc as kt,rs as At,rt as jt,sc as L,ss as R,st as Mt,tc as Nt,to as Pt,tt as Ft,uc as It,ui as Lt,uo as Rt,vc as zt,vo as z,wc as Bt,wn as Vt,wo as B,xc as Ht,yo as Ut}from"./index-BarDOCiV.js";var Wt=new Map;function V(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${ge(t)}|${JSON.stringify(r)}`,a=Wt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=nt(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=nt(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=nt(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Wt.set(i,s),s}var H=n(he(),1),Gt=`⁠`;function U(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=ot(),n=H.useRef(null);return H.useEffect(()=>{if(!e||kt)return;let r=n.current;if(r==null)return;let i=U(r);if(i==null)return;let a=i.data,o=`${a}${Gt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=z(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return Ut(n.current,u)?void 0:u}var Jt=H.createContext(void 0),Yt=H.createContext(void 0),Xt=H.createContext(!1),Zt=H.createContext(``),Qt=H.createContext(!1);function W(){let e=H.useContext(Jt);if(!e)throw Error(Re(22));return e}function G(){let e=H.useContext(Yt);if(!e)throw Error(Re(24));return e}function $t(){return H.useContext(Zt)}function en(){return H.useContext(Xt)}function K(){return H.useContext(Qt)}var tn={...M,items:e=>e.items,hasNullItemLabel:(e,t)=>t?N(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ft(t,e,n)):Ft(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>w.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends t{interactions=q(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function q(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function rn(e){return e==null?void 0:`${e}-popup`}function an(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function on(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var sn=V;function cn(e,t,n){let r=e.get(t);if(r!==void 0||n===St)return r;for(let[r,i]of e)if(Ft(r,t,n))return i}var J=wt();function ln(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:a=null,selectedValue:o,onSelectedValueChange:s,defaultInputValue:c,inputValue:u,open:f,defaultOpen:h=!1,selectionMode:_,name:te,form:y,disabled:b=!1,readOnly:x=!1,required:ne=!1,inputRef:S,grid:C=!1,items:w,filteredItems:T,filter:E,filterQuery:re,openOnInputClick:ie=!0,autoHighlight:D=!1,keepHighlight:oe=!1,highlightItemOnHover:se=!0,loopFocus:ce=!0,itemToStringLabel:ue,itemToStringValue:fe,isItemEqualToValue:k=St,virtualized:he=!1,inline:ge=!1,fillInputOnItemPress:ve=!0,modal:j=!1,limit:Ce=-1,autoComplete:we=`list`,formAutoComplete:Te,locale:Ee,submitOnItemClick:De=!1}=e,{clearErrors:Oe}=m(),{setDirty:ke,validityData:Ae,setFilled:Me,name:Ne,disabled:Fe,setTouched:ze,setFocused:He,validationMode:We,validation:Ge,setValidityData:Ye}=_e(),Xe=et(),Ze=O({id:t}),Qe=sn({locale:Ee}),M=Array.isArray(w)?null:w;if(M&&typeof M.label!=`function`)throw Error(Re(100));let N=M?M.data:w,tt=M?.value,it=tt?void 0:N,at=H.useMemo(()=>{if(!T||!tt)return;let e=Je(T),t=e.map(tt),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return cn(n,r,i)}}},[T,tt]),ot=H.useMemo(()=>M?e=>M.label(e,k,e=>{let t=at?.findItem(e,k);return t==null?nt(e,ue):M.itemLabel(t)}):ue,[M,ue,at,k]),dt=H.useMemo(()=>M?Object.assign(e=>M.itemLabel(e),{selected:e=>nt(e,ot)}):ue,[M,ot,ue]);function ft(e){return nt(e,ot)}let[pt,mt]=H.useState(!1),[F,_t]=H.useState(null),vt=H.useRef(F),yt=H.useRef([]),bt=H.useRef([]),wt=H.useRef(null),Et=H.useRef(null),Ot=H.useRef(null),kt=H.useRef(null),Mt=H.useRef(null),Nt=H.useRef(null),Pt=H.useRef(!1),It=H.useRef(null),Lt=H.useRef(null),Rt=H.useRef(null),z=Bt(()=>({index:-1,query:null})).current,B=H.useRef(null),Ut=H.useRef([]),Wt=H.useRef(null),V=Fe||b,Gt=Ne??te,U=_===`multiple`,Kt=_===`single`,W=u!==void 0||c!==void 0,G=N!==void 0,$t=T!==void 0,en=G||$t,K;K=D===`always`?`always`:D?`input-change`:!1;let[q,rn]=ut({controlled:o,default:U?a??Ve:a,name:`Combobox`,state:`selectedValue`}),ln=H.useMemo(()=>E===null?()=>!0:E===void 0?an(Qe,dt):E,[E,Qe,dt]),un=Bt(()=>W?c??``:Kt?ft(q):``).current,[Y,dn]=ut({controlled:u,default:un,name:`Combobox`,state:`inputValue`}),fn={id:Ze,selectedValue:q,items:it,inline:ge,selectionMode:_,name:Gt,form:y,disabled:V,readOnly:x,required:ne,grid:C,virtualized:he,openOnInputClick:ie,itemToStringLabel:ot,modal:j,autoHighlight:K,isItemEqualToValue:k,submitOnItemClick:De,hasInputValue:W},pn=Bt(()=>({target:wt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=de({open:f,defaultOpen:h,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new nn({...pe(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Ht,id:Ze,selectionMode:_,disabled:V,readOnly:x,isItemEqualToValue:k},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:_===`none`,instantType:void 0,adaptiveOrigin:void 0},{...v(),handleUnmount:ye,setInputValue:ye,setSelectedValue:ye,setIndices:ye,handleSelection:ye,forceMount:ye,requestSubmit:ye,listRef:yt,labelsRef:bt,popupRef:wt,emptyRef:Nt,inputRef:Et,startDismissRef:kt,endDismissRef:Mt,chipsContainerRef:It,clearRef:Lt,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:Rt},tn),pn),hn=Tt(N),gn=!Z&&F!==null?F:String(Y).trim(),_n=Kt?ft(q):``,vn=Kt&&!pt&&gn!==``&&on(Qe,_n,gn),yn=re??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!M||M.hasValue(q,k)),Sn=H.useMemo(()=>N?Je(N):Ve,[N]),Cn=H.useMemo(()=>{if(T&&!xn)return T;if(!N)return Ve;if(hn){let e=N,t=[],n=0;for(let r of e){if(Ce>-1&&n>=Ce)break;let e=Ce>-1?Ce-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;ln(t,bn,dt)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return Ce>-1?Sn.slice(0,Ce):Sn;let e=[];for(let t of Sn){if(Ce>-1&&e.length>=Ce)break;ln(t,bn,dt)&&e.push(t)}return e},[T,xn,N,hn,bn,Ce,ln,dt,Sn]),Q=H.useMemo(()=>{if(at&&Cn===T)return at.values;let e=Je(Cn);return tt?e.map(e=>tt(e)):e},[Cn,T,at,tt]);gt(()=>{ge&&Z&&G&&_!==`none`&&X.set(`selectedIndex`,lt(Q,q,k,U))});let wn=_===`none`?Y:q,Tn=H.useMemo(()=>_===`none`?wn:Array.isArray(q)?q.map(e=>Ie(e,fe)):Ie(q,fe),[wn,fe,_,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!W&&!Nn,In=Fn&&!pt,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&Y===_n,zn=Se(An),{openMethod:Bn,triggerProps:Vn}=rt(Z),Hn=L(()=>Tn);le(Nn?zn:Et,Ze,wn,Hn,!V,te);let Un=L(()=>{N?bt.current=Q.map(ft):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===ht,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:R,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,Dt(a,i,{index:n})),o?.(t)}let Gn=L(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=L((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Pt.current=n.reason===$e,n.reason===`input-change`){Z&&F!==null&&_t(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&mt(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=wt.current;for(let t of Ue(n.firstElementChild??n)){if(!qe(t)||(e?!A(e,t):t.getAttribute(`role`)===`dialog`))break;if(st(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=L(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===F||Y===_n);!e&&(t||Y===``||Rn)&&mt(!1),_t(null),t&&Kn(``,P($e))}),Jn=L((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Nt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&F!==null&&qn(n.reason===r),!t&&pt&&(Kt?($||_t(gn),gn===``&&mt(!1)):U&&($||_t(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,P($e,n.event,void 0,{isItemPress:n.reason===At})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(ze(!0),He(!1),We===`onBlur`))){let e=_===`none`?Y:q;Ge.commit(e)}}),Yn=L((e,t)=>{s?.(e,t),t.isCanceled||(rn(e),(_===`none`&&wt.current&&ve||Kt&&!X.state.inputInsidePopup)&&Kn(ft(e),P(t.reason,t.event)))}),Xn=L((e,t)=>{let n=i(e),r=Rt.current??e;Rt.current=null;let a=P(At,r),o=Pe(n,`a`)?.getAttribute(`href`);if(o)o.startsWith(`#`)&&X.setOpen(!1,a);else if(U){let e=Array.isArray(q)?q:[],n=Ke(e,t,k),r=n?Ct(e,t,k):[...e,t];if(Yn(r,a),a.isCanceled||!(Et.current&&Et.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,P($e,a.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,a)}else{if(Yn(t,a),a.isCanceled)return;X.setOpen(!1,a)}}),Zn=L(()=>{let e=Ot.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=L(()=>{if(mt(!1),_t(null),Gn(_===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!Pt.current){let e=Kt&&!X.state.inputInsidePopup?ft(q):``;Et.current&&Et.current.value!==e&&Kn(e,P(e===``?$e:R))}}),$n=H.useMemo(()=>$&&On?{current:Pe(On,`[role="dialog"]`)}:wt,[$,On]);I(()=>{pn.target=$n},[pn,$n]),I(function(){let e=vt.current!==null&&F===null;if(vt.current=F,Z&&(!e||!G)||(Z||(Wt.current=null),_===`none`))return;let t=G?Q:Ut.current;Gn({selectedIndex:lt(t,q,k,U)})},[Z,F,q,_,U,G,Q,k,Gn]),I(()=>{N&&(Ut.current=Q,yt.current.length=Q.length)},[N,Q]),I(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=L(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=en?Q:Ut.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=Et.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||je(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(Y).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||Et.current&&Et.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ut.current,i=jt(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?lt(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,R);return}let r=e[n],i=z.value,a=Ft(r,i,k);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=jt(Q,i,k);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,R),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,R)});I(er,[En,K,er,z,Ln,en,Q,$,Z,$n,X,Y]),I(()=>{Me(_===`none`?String(Y)!==``:U?Array.isArray(q)&&q.length>0:q!=null)},[Me,_,Y,q,U]),H.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&mt(!0)}function nr(){Z&&F!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,P(R)))}function ar(){_!==`none`&&(Oe(Gt),ke(Be(q,Ae.initialValue,k)),Ge.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){_===`none`&&(Oe(Gt),ke(Y!==Ae.initialValue),Ge.change(Y))}Le(gn,tr),Le(Z,nr),Le(q,ar),Le(_n,or),Le(N,or),Le(Y,sr);let cr=C?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=x?`none`:we),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,we,x]),pr=ee(X.interactions,{enabled:!V&&ie,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:xt}),mr=l(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=i(e);return!A(An,t)&&!A(Lt.current,t)&&!A(It.current,t)&&!A(Mn,t)}}),hr=Vt(X.interactions,{enabled:!V,id:Ze,listRef:yt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:ce,allowEscape:ce&&!K,focusItemOnOpen:pt||_===`none`&&!K?!1:`auto`,focusItemOnHover:se,resetOnPointerLeave:!oe,orientation:C?`horizontal`:void 0,rtl:Xe===`rtl`,disabledIndices:Ve,grid:C?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(U?!Be(q,r,k):Ft(q,r,k)))||Gn({activeIndex:e,type:n&&!t?ct:be(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>zt(hr.reference,{onKeyDown(e){C&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,C,X]),_r=H.useMemo(()=>zt(g,mr.floating),[mr.floating]),vr=H.useMemo(()=>zt(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Ht,id:Ze,selectionMode:_,disabled:V,readOnly:x,isItemEqualToValue:k}},[hr.item,Ze,_,V,x,k]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};gt(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};I(()=>{X.update({...xr,inputOwnsFormValue:_===`none`&&(ge||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=d(S,Ge.inputRef,Ot),Cr=H.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:Ie(wn,fe),[wn,fe]),Tr=U&&Array.isArray(q)&&q.length>0,Er=!U&&!(_===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=Ie(e,fe);return(0,J.jsx)(`input`,{type:`hidden`,form:y,name:Gt,value:t,disabled:V},t)}),[U,q,y,Gt,fe,V]),kr=(0,J.jsxs)(H.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...Ge.getValidationProps(V,{onFocus(){Nn?An?.focus():(Et.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||x)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=P(R,e.nativeEvent),i=()=>Ut.current.findIndex(e=>Ie(e,fe).toLowerCase()===n||ft(e).toLowerCase()===n);function a(){if(_===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=bt.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),N&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:Ze&&Dr==null?`${Ze}-hidden-input`:void 0,form:y,name:Dr,type:me(Ye!==ye,Gt,Te,ne,S),autoComplete:Te,disabled:V,required:ne&&!Tr,readOnly:x,value:wr,ref:Sr,style:Dr?xe:p,onInvalid:ae,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:V,children:kr})})})})})}function un(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(ln,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function Y(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?_t(a,o,i):it(a,o,i)),(0,J.jsx)(H.Fragment,{children:d})}var dn=`data-popup-side`,fn=`data-list-empty`,pn={...Te,...Oe,popupSide:e=>e?{[dn]:e}:null,listEmpty:e=>e?{[fn]:``}:null},X=H.createContext(void 0);function Z(){return H.useContext(X)}var mn=H.createContext(void 0);function hn(e){let t=H.useContext(mn);if(t===void 0&&!e)throw Error(Re(21));return t}var gn=H.forwardRef(function(e,t){let n=W(),{buttonRef:r,getButtonProps:i}=ve({native:!1}),a=d(t,r);function o(e){n.setOpen(!1,P(x,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:xe})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return G().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=H.forwardRef(function(e,t){let{render:n,className:i,disabled:a=!1,id:o,style:s,...c}=e,{state:l,disabled:u,setTouched:d,validationMode:f,validation:p}=_e(),{labelId:m}=fe(),h=Z(),g=!!hn(!0),_=W(),ee=$t(),v=et(),y=_.useState(`required`),b=K(),x=_.useState(`readOnly`),ne=_.useState(`name`),S=_.useState(`form`),w=_.useState(`selectionMode`),T=_.useState(`autoHighlight`),ie=_.useState(`inputProps`),ae=_.useState(`triggerProps`,!0),D=_.useState(`open`),oe=_.useState(`mounted`),O=_.useState(`selectedValue`),se=_.useState(`id`),ce=_.useState(`inline`),le=_.useState(`modal`),ue=!!T,de=_n(_),pe=u||b||a,me=vn(),k=te(pe,_.context.inputRef),he=g||ce,ge=!he||le,A=B(o??(he?void 0:se)),ve=g?Ce:l,[ye,xe]=H.useState(null),j=H.useRef(!1),Se=H.useRef(null);I(()=>{D||(Se.current=null)},[D]);let we=w===`none`&&!g,Te=L(e=>{let t=g||_.state.inline;t&&!_.state.hasInputValue&&_.context.setInputValue(``,P(R)),_.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:we})}),Ee=g?c:p.getValidationProps(pe,c);function Oe(e){_.context.setIndices({activeIndex:null,selectedIndex:null,type:be(e),event:e})}let ke={...ve,open:D,disabled:pe,readOnly:x,popupSide:de,listEmpty:me},Ae=Fe(`input`,e,{state:ke,ref:[t,_.context.inputRef,Te],props:[ie,ae,{value:ye??ee,"aria-readonly":x||void 0,"aria-required":y||void 0,"aria-labelledby":m,disabled:pe,readOnly:x,required:w===`none`?y:void 0,form:S,...we&&ne&&{name:ne},id:A,onFocus(){if(k(!0),!ce)return;let e=Se.current;Se.current=null,e!=null&&Object.hasOwn(_.context.valuesRef.current,e)&&_.context.setIndices({activeIndex:e})},onBlur(){d(!0),k(!1);let e=_.state.activeIndex;if(ce&&e!==null&&T!==`always`&&(Se.current=e,_.context.setIndices({activeIndex:null})),f===`onBlur`){let e=w===`none`?ee:O;p.commit(e)}},onCompositionStart(e){yt||(j.current=!0,xe(e.currentTarget.value))},onCompositionEnd(e){j.current=!1;let t=e.currentTarget.value;xe(null),_.context.setInputValue(t,P(r,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,i=!n||n===`insertReplacementText`,a=j.current||!i;function o(e){!x&&!pe&&e&&a&&(_.setOpen(!0,P(r,t)),ue||Oe(t))}if(j.current){let n=e.currentTarget.value;xe(n),n===``&&!_.state.openOnInputClick&&!_.state.inputInsidePopup&&_.setOpen(!1,P($e,t));let r=n.trim(),i=ue&&r!==``;o(r),D&&_.state.activeIndex!==null&&!i&&Oe(t);return}let s=P(r,t);if(_.context.setInputValue(e.currentTarget.value,s),s.isCanceled)return;let c=e.currentTarget.value===``,l=P($e,t);c&&!_.state.inputInsidePopup&&(w===`single`&&_.context.setSelectedValue(null,l),_.state.openOnInputClick||_.setOpen(!1,l)),o(e.currentTarget.value.trim()),D&&_.state.activeIndex!==null&&!ue&&Oe(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(pe||x){x&&e.key===`Enter`&&D&&_.state.activeIndex!==null&&De(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=v===`rtl`;if(e.key===`Home`){De(e);let n=Nt&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){De(e);let i=Nt&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!oe&&e.key===`Escape`){let t=w===`multiple`&&Array.isArray(O)?O.length===0:O===null,n=P(E,e.nativeEvent),r=w===`multiple`?[]:null;_.context.setInputValue(``,n),_.context.setSelectedValue(r,n),t||_.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(h&&e.key===`Backspace`&&t.value===``&&Array.isArray(O)&&O.length>0){let t=h.current.length,n=t>0?t-1:O.length-1,r=O.filter((e,t)=>t!==n);Oe(e.nativeEvent),_.context.setSelectedValue(r,P(R,e.nativeEvent))}else if(h&&e.key===yn(v)[0]&&(t.selectionStart??0)===0&&O.length>0&&(e.preventDefault(),h.current[h.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&D&&t.value===``)De(e),_.state.activeIndex!==null&&xn(_,_.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&D){let t=_.state.activeIndex,n=e.nativeEvent;if(t===null){if(ce)return;_.setOpen(!1,P(R,n));return}De(e),xn(_,t,n)}}}},Ee],stateAttributesMapping:pn}),je=g?(0,J.jsx)(re.Provider,{value:C,children:Ae}):Ae;return(0,J.jsxs)(H.Fragment,{children:[D&&ge&&(0,J.jsx)(gn,{ref:_.context.startDismissRef}),je]})});function Cn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let a=i(e.nativeEvent),o=It(a)?a:null;o&&!A(e.currentTarget,o)||o!==e.currentTarget&&(r?.(o)||u(o,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,P(xt,e.nativeEvent))))}var Q=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=_e(),s=W(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=_n(s),m=l,h=vn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},ee=s.useStateSetter(`inputGroupElement`);return Fe(`div`,e,{ref:[t,ee],props:[{role:`group`,onMouseDown(e){Cn(e,s,m,e=>A(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:pn})}),wn=H.forwardRef(function(e,t){let{render:n,className:r,nativeButton:a=!0,disabled:o=!1,id:s,style:c,...l}=e,{state:u,disabled:d,setTouched:p,validationMode:m,validation:h}=_e(),{labelId:g}=fe(),_=W(),v=_.useState(`selectionMode`),y=K(),b=_.useState(`readOnly`),x=_.useState(`required`),S=_.useState(`positionerElement`),C=_.useState(`listElement`),w=_.useState(`popupElementId`),T=_.useState(`triggerProps`,!0),E=_.useState(`inputInsidePopup`),re=_.useState(`id`),ie=_.useState(`labelId`),ae=_.useState(`open`),D=_.useState(`selectedValue`),oe=_.useState(`activeIndex`),se=_.useState(`selectedIndex`),ce=_.useState(`hasSelectedValue`),le=$t(),ue=ot(),de=d||y||o,pe=vn(),me=_n(_),k=H.useRef(null),he=te(de,k);O({id:E?s:void 0});let ge=E?s??re:s,ye=Me(g,ie),be;ae&&E?be=w??rn(re):ae&&(be=C?.id);let xe=H.useRef(``);function j(e){xe.current=e.pointerType}let{reference:Se}=f(_.interactions,{enabled:!ae&&!b&&!y&&v===`single`,listRef:_.context.labelsRef,activeIndex:oe,selectedIndex:se,onMatch(e){let t=_.context.valuesRef.current[e];t!==void 0&&_.context.setSelectedValue(t,P(R))}}),{reference:Ce}=ee(_.interactions,{enabled:!y,event:`mousedown`,stickIfOpen:!1}),{buttonRef:we,getButtonProps:Te}=ve({native:a,disabled:de}),Ee={...u,readOnly:b,open:ae,disabled:de,popupSide:me,listEmpty:pe,placeholder:v!==`none`&&!ce},Oe=_.useStateSetter(`triggerElement`);return Fe(`button`,e,{ref:[t,we,k,Oe],state:Ee,props:[T,Ce,Se,{id:ge,tabIndex:E?0:-1,role:E?`combobox`:void 0,"aria-expanded":ae,"aria-haspopup":E?`dialog`:`listbox`,"aria-controls":be,"aria-required":E&&x||void 0,"aria-readonly":E&&b||void 0,"aria-labelledby":ye,onPointerDown:j,onPointerEnter:j,onFocus(){he(!0),de||ue.start(0,_.context.forceMount)},onBlur(e){if(!A(S,e.relatedTarget)&&(p(!0),he(!1),m===`onBlur`)){let e=v===`none`?le:D;h.commit(e)}},onMouseDown(e){if(de||(E||_.interactions.set(`anchorElement`,e.currentTarget),_.context.forceMount(),xe.current!==`touch`&&(_.context.inputRef.current?.focus(),E||e.preventDefault()),ae))return;let t=Ze(e.currentTarget);function n(e){let t=_.state.triggerElement;if(!t)return;let n=i(e),r=_.state.positionerElement,a=_.state.listElement;A(t,n)||A(r,n)||A(a,n)||He(e,t)||_.setOpen(!1,P(ne,e))}E&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(De(e),_.setOpen(!0,P(ze,e.nativeEvent)),_.context.inputRef.current?.focus())}},h.getValidationProps(de,l),Te],stateAttributesMapping:pn})}),Tn=H.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=G(),r=H.useContext(Tn)||n;return(0,J.jsx)(H.Fragment,{children:r.map(t)})}var Dn=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:o,children:s,...c}=e,l=W(),u=!!hn(!0),{filteredItems:d,hasItems:f}=G(),p=l.useState(`selectionMode`),m=l.useState(`grid`),h=l.useState(`readOnly`),g=l.useState(`listProps`),_=l.useState(`virtualized`),ee=l.useState(`forceMounted`),te=p===`multiple`,v=d.length===0,y=l.useStateSetter(`positionerElement`),b=l.useStateSetter(`listElement`),x=H.useMemo(()=>typeof s==`function`?n||=(0,J.jsx)(En,{children:s}):s,[s]),ne={empty:v},S=l.useState(`defaultPopupId`),C=Fe(`div`,e,{state:ne,ref:[t,b,u?null:y],props:[g,{children:x,tabIndex:-1,id:S,role:m?`grid`:`listbox`,"aria-multiselectable":te?`true`:void 0,"aria-readonly":!m&&h?!0:void 0,onKeyDown(e){if(!(l.state.disabled||l.state.readOnly)&&e.key===`Enter`){let t=l.state.activeIndex;if(t==null)return;De(e),xn(l,t,e.nativeEvent)}}},c]});if(_)return C;let w=f&&!ee?void 0:l.context.labelsRef;return(0,J.jsx)(a,{elementsRef:l.context.listRef,labelsRef:w,children:C})}),On=H.createContext(void 0);function kn(){let e=H.useContext(On);if(e===void 0)throw Error(Re(20));return e}var An=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=W(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(On.Provider,{value:n,children:(0,J.jsx)(at,{ref:t,...r})}):null}),jn=H.forwardRef(function(e,t){let n=W(),r=kn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=vn(),{element:f,positioning:p,open:m,mounted:h}=Rt(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??oe,lazyFlip:!0},state:{empty:d}});return mt(m&&i,a===`touch`,o,s),I(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(mn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(Et,{inert:vt(!m),cutout:l??c??s}),f]})}),Mn=H.forwardRef(function(e,t){let{render:n,className:r,style:a,initialFocus:o,finalFocus:s,...c}=e,l=W(),u=hn(),d=l.useState(`mounted`),f=l.useState(`open`),p=l.useState(`openMethod`),m=l.useState(`instantType`),h=l.useState(`popupProps`),g=l.useState(`transitionStatus`),_=l.useState(`inputInsidePopup`),ee=l.useState(`inputElement`),te=l.useState(`modal`),v=l.useState(`id`),y=vn(),b=c.id??(_?rn(v):void 0);I(()=>(l.set(`popupElementId`,l.context.popupRef.current?.id||b),()=>{l.set(`popupElementId`,void 0)}),[l,b]),pt({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}});let x={open:f,side:u.side,align:u.align,anchorHidden:u.anchorHidden,transitionStatus:g,empty:y,instant:m},ne=Fe(`div`,e,{state:x,ref:[t,l.context.popupRef,l.useStateSetter(`popupElement`)],props:[h,{id:b,role:_?`dialog`:`presentation`,onFocus(e){let t=i(e.nativeEvent);p!==`touch`&&(A(l.state.listElement,t)||t===e.currentTarget)&&l.context.inputRef.current?.focus()}},Ye(g),c],stateAttributesMapping:S}),C=o===void 0?_?e=>e===`touch`?l.context.popupRef.current:ee:!1:o,w=s??(_?void 0:!1),T=!_||te;return(0,J.jsx)(Ge,{store:l.interactions,disabled:!d,modal:T,openInteractionType:p,initialFocus:C,returnFocus:w,getInsideElements:()=>[l.context.startDismissRef.current,l.context.endDismissRef.current],children:(0,J.jsxs)(H.Fragment,{children:[ne,T&&(0,J.jsx)(gn,{ref:l.context.endDismissRef})]})})}),$=H.createContext(void 0),Nn=H.createContext(!1);function Pn(){return H.useContext(Nn)}var Fn=n(Ne(),1);function In(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=Ee({guess:!0,index:l}),m=W(),h=Pn(),g=en(),{props:_,id:ee,selectionMode:te,disabled:v,readOnly:y,isItemEqualToValue:b}=m.useState(`itemRoot`),x=v||u,ne=te!==`none`,S=l??i??p.index,C=S!==-1,w=m.useState(`isActive`,S),T=m.useState(`isSelected`,c),E=H.useRef(null),re=ee!=null&&C?`${ee}-${S}`:void 0,ie=!!T&&ne;I(()=>{if(!C||!r&&l==null)return;let e=m.context.listRef.current;return e[S]=E.current,()=>{delete e[S]}},[C,r,S,l,m]),I(()=>{if(!C||g)return;let e=m.context.valuesRef.current;return e[S]=c,()=>{delete e[S]}},[C,g,S,c,m]),I(()=>{if(!C||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Mt(S,c,m.context.valuesRef.current,e,b,t):Ft(c,e,b)&&(t=S),m.set(`selectedIndex`,t)},[C,g,m,S,c,b]);let{getButtonProps:ae,buttonRef:D}=ve({disabled:x,focusableWhenDisabled:!0,native:d,composite:!0}),oe={disabled:x,selected:ie,highlighted:w};function O(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(Fn.flushSync(t),m.context.requestSubmit()):t()}let se={id:re,role:h?`gridcell`:`option`,"aria-selected":ne?ie:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){x||y||O(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,x||y||e.button!==0||t||!w||O(e.nativeEvent)}},ce=Fe(`div`,t,{ref:[D,n,p.ref,E],state:oe,props:[_,se,f,ae]});return(0,J.jsx)($.Provider,{value:ie,children:ce})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=G(),a=t.value??null,o=jt(i,a,r);return(0,J.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,J.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...o}=e,s=W(),c=s.useState(`hasSelectionChips`),l=H.useRef([]),u=Fe(`div`,e,{ref:[t,s.context.chipsContainerRef],props:[c?{role:`toolbar`}:Ht,{onMouseDown(e){Cn(e,s,s.state.disabled)}},o]});return(0,J.jsx)(X.Provider,{value:l,children:(0,J.jsx)(a,{elementsRef:l,children:u})})}),Bn=H.createContext(void 0);function Vn(){let e=H.useContext(Bn);if(e===void 0)throw Error(Re(17));return e}var Hn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=Z(),c=et(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=Ee();function m(e){let t=p,[n,r]=yn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(p,d.length),De(e),Fn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:ct,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),P(R,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(De(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(De(e),Fn.flushSync(()=>{o.setOpen(!0,P(ze,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=Fe(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Bn.Provider,{value:p,children:h})}),Un=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=W(),l=Vn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=ve({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function ee(e){let t=e.nativeEvent,n=P(we,t),r=c.state.activeIndex;if(r!=null){let e=jt(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:be(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return Fe(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){ee(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||ee(e).isPropagationAllowed||De(e)}},s,g]})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=G(),c=W(),l=Kt(),u=s.length===0?a:null;return Fe(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...Ot,...Ae},Kn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...l}=e,{disabled:u}=_e(),d=W(),f=d.useState(`selectionMode`),p=d.useState(`disabled`),m=d.useState(`readOnly`),h=d.useState(`open`),g=d.useState(`selectedValue`),_=d.useState(`hasSelectionChips`),ee=$t(),te=!1;te=f===`none`?ee!==``:f===`single`?g!=null:_;let v=u||p||i,{buttonRef:y,getButtonProps:b}=ve({native:a,disabled:v}),{mounted:x,transitionStatus:ne,setMounted:S}=c(te),C={disabled:v,visible:te,open:h,transitionStatus:ne};pt({open:te,ref:d.context.clearRef,onComplete(){te||S(!1)}});let w=Fe(`button`,e,{state:C,ref:[t,y,d.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(v||m)return;let t=be(e);d.context.setInputValue(``,P(ke,e.nativeEvent)),f===`none`?d.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(d.context.setSelectedValue(Array.isArray(g)?[]:null,P(ke,e.nativeEvent)),d.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),d.context.inputRef.current?.focus()}},l,b],stateAttributesMapping:Gn});return o||x?w:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,J.jsx)(k,{children:(0,J.jsx)(un,{autoHighlight:e,...t})})}var Yn=Y;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:a,style:s,ref:c,...l}){let u=T(qn,{clear:r,open:i});return(0,J.jsx)(Q,{className:F(`ui-combobox`,a),style:s,render:(0,J.jsx)(_,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,J.jsx)(j,{icon:o,size:h[e]})}),(0,J.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${ie}`,"aria-label":u.open,children:(0,J.jsx)(j,{icon:b,size:h[e]})})]})}),children:(0,J.jsx)(Sn,{ref:bt(c),className:`ui-field-box__control`,...l})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=bt(i);return(0,J.jsx)(Q,{className:F(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(_,{size:`large`}),children:(0,J.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(Y,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Sn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=T(qn,{remove:e});return(0,J.jsxs)(Hn,{className:F(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${ie}`,"aria-label":i.remove,children:(0,J.jsx)(j,{icon:o,size:12})})]})}function $n({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,J.jsxs)(wn,{ref:bt(i),className:ue(e,n),...a,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,J.jsx)(j,{icon:b,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:c,children:l,...u}){let d=T(qn),[f,p]=Qe();return(0,J.jsx)(An,{container:Pt(o),children:(0,J.jsx)(jn,{ref:p,className:F(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)(Mn,{className:D(c),...u,children:[r!==void 0&&(0,J.jsx)(_,{className:`ui-combobox-search`,leading:(0,J.jsx)(j,{icon:se}),children:(0,J.jsx)(Sn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Wn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,J.jsx)(s,{children:(0,J.jsx)(Dn,{className:`ui-option-list`,children:l})}),a!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function tr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(Rn,{className:dt(r),...a,children:(0,J.jsx)(ft,{icon:e,tag:t,description:n,text:ce(i),label:i})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=We({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=Lt(rr);return(0,J.jsxs)(Jn,{items:e.cities,children:[(0,J.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=Lt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=Lt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=Lt(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,J.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,J.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,J.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,J.jsx)(er,{search:t.byName,empty:t.none,foot:(0,J.jsx)(y,{tone:`plain`,size:`small`,leading:(0,J.jsx)(j,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=Lt(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,H.useState)(t.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,J.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)(Qn,{children:e.label},e.value))}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=Lt(rr);return(0,J.jsxs)(tt,{children:[(0,J.jsx)(Xe,{id:`basic`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.typing,note:e.typingNote,of:ir}),(0,J.jsx)(Xe,{id:`chosen`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.chosen,of:ar}),(0,J.jsx)(Xe,{id:`disabled`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:or}),(0,J.jsx)(Xe,{id:`owner`,code:{ja:`import { Plus } from "lucide-react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.inside,note:e.insideNote,of:sr}),(0,J.jsx)(Xe,{id:`guests`,code:{ja:`import { useState } from "react";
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