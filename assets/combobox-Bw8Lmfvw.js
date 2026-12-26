import{t as e}from"./plus-C6Cpl45x.js";import{$a as t,$o as n,$r as r,Ac as i,An as a,Ao as o,As as s,Bn as c,Bs as l,Ca as u,Ci as d,Da as f,Ds as p,Ea as m,Eo as h,Fc as g,Fo as _,Ga as v,Gs as y,Ha as b,Hs as x,Ic as S,Jo as ee,Ka as C,Ko as w,Ks as T,Lc as E,Ln as te,Ls as ne,Mn as re,Mo as ie,Ms as D,Na as ae,Nn as oe,No as O,Ns as se,Oa as ce,On as le,Os as k,Pa as A,Pc as ue,Pn as de,Po as fe,Ps as pe,Qa as me,Qs as he,Ro as ge,Sa as _e,Si as ve,So as ye,Ta as be,To as xe,Ts as Se,Uo as Ce,Us as we,Vn as Te,Vs as Ee,Wa as De,Wo as Oe,Ws as ke,Xs as j,Yi as Ae,Yo as je,Ys as Me,Zo as Ne,Zs as M,_a as Pe,_i as Fe,_o as Ie,_t as Le,ao as Re,as as ze,at as Be,ba as Ve,bi as He,bo as Ue,cc as We,co as Ge,ct as Ke,dc as qe,dt as Je,ec as Ye,eo as Xe,fc as Ze,fo as Qe,fs as N,ft as $e,go as et,gt as tt,hc as P,ho as nt,ht as rt,ic as it,io as at,ja as ot,jn as st,jo as F,kn as ct,lo as lt,lt as ut,mc as dt,mo as ft,mr as pt,mt,no as ht,ns as I,o as gt,oo as _t,ot as vt,pc as yt,po as bt,pt as xt,qo as St,qs as Ct,rc as wt,ro as Tt,rs as Et,s as L,sc as R,so as Dt,st as Ot,tc as kt,ti as At,to as jt,uc as Mt,ut as Nt,va as Pt,vi as Ft,vo as It,wa as Lt,wi as Rt,wo as zt,xa as Bt,xi as Vt,yc as z,yi as B,yo as Ht,zi as Ut,zn as Wt}from"./index-Ceqs20oN.js";var V={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};V.node;var Gt=ue(V),H=new Map;function Kt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${pt(t)}|${JSON.stringify(r)}`,a=H.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=oe(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=oe(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=oe(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return H.set(i,s),s}var U=E(S(),1),qt=`⁠`;function W(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Jt(e=!0){let t=ze(),n=U.useRef(null);return U.useEffect(()=>{if(!e||Ct)return;let r=n.current;if(r==null)return;let i=W(r);if(i==null)return;let a=i.data,o=`${a}${qt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function Yt(e,t,n,r,i,a,o,s,c,l=2){let u=Ge(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return lt(n.current,u)?void 0:u}var Xt=U.createContext(void 0),Zt=U.createContext(void 0),Qt=U.createContext(!1),$t=U.createContext(``),en=U.createContext(!1);function G(){let e=U.useContext(Xt);if(!e)throw Error(Me(22));return e}function K(){let e=U.useContext(Zt);if(!e)throw Error(Me(24));return e}function q(){return U.useContext($t)}function tn(){return U.useContext(Qt)}function nn(){return U.useContext(en)}var rn={...Ke,items:e=>e.items,hasNullItemLabel:(e,t)=>t?ct(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>ut(t,e,n)):ut(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>h.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},an=class extends Ot{interactions=on(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function on(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function J(e){return e==null?void 0:`${e}-popup`}function sn(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function cn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var ln=Kt;function un(e,t,n){let r=e.get(t);if(r!==void 0||n===Nt)return r;for(let[r,i]of e)if(ut(r,t,n))return i}var Y=wt();function dn(e){let{id:t,onOpenChangeComplete:r,defaultSelectedValue:i=null,selectedValue:s,onSelectedValueChange:c,defaultInputValue:d,inputValue:f,open:p,defaultOpen:m=!1,selectionMode:h,name:g,form:_,disabled:v=!1,readOnly:y=!1,required:b=!1,inputRef:S,grid:C=!1,items:T,filteredItems:E,filter:te,filterQuery:ne,openOnInputClick:re=!0,autoHighlight:ie=!1,keepHighlight:D=!1,highlightItemOnHover:ae=!0,loopFocus:O=!0,itemToStringLabel:se,itemToStringValue:k,isItemEqualToValue:A=Nt,virtualized:ue=!1,inline:fe=!1,fillInputOnItemPress:pe=!0,modal:me=!1,limit:ge=-1,autoComplete:ve=`list`,formAutoComplete:ye,locale:be,submitOnItemClick:Se=!1}=e,{clearErrors:De}=Pe(),{setDirty:ke,validityData:je,setFilled:Fe,name:Re,disabled:ze,setTouched:Be,setFocused:Ve,validationMode:He,validation:Ue,setValidityData:Ge}=ce(),Ke=ht(),Ye=u({id:t}),Xe=ln({locale:be}),N=Array.isArray(T)?null:T;if(N&&typeof N.label!=`function`)throw Error(Me(100));let P=N?N.data:T,rt=N?.value,it=rt?void 0:P,at=U.useMemo(()=>{if(!E||!rt)return;let e=le(E),t=e.map(rt),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return un(n,r,i)}}},[E,rt]),ot=U.useMemo(()=>N?e=>N.label(e,A,e=>{let t=at?.findItem(e,A);return t==null?oe(e,se):N.itemLabel(t)}):se,[N,se,at,A]),st=U.useMemo(()=>N?Object.assign(e=>N.itemLabel(e),{selected:e=>oe(e,ot)}):se,[N,ot,se]);function F(e){return oe(e,ot)}let[ct,lt]=U.useState(!1),[ft,pt]=U.useState(null),gt=U.useRef(ft),Ct=U.useRef([]),wt=U.useRef([]),Tt=U.useRef(null),L=U.useRef(null),R=U.useRef(null),Ot=U.useRef(null),At=U.useRef(null),jt=U.useRef(null),Ft=U.useRef(!1),Lt=U.useRef(null),Rt=U.useRef(null),Vt=U.useRef(null),z=dt(()=>({index:-1,query:null})).current,B=U.useRef(null),Ht=U.useRef([]),Ut=U.useRef(null),V=ze||v,Gt=Re??g,H=h===`multiple`,Kt=h===`single`,qt=f!==void 0||d!==void 0,W=P!==void 0,Jt=E!==void 0,G=W||Jt,K;K=ie===`always`?`always`:ie?`input-change`:!1;let[q,tn]=Bt({controlled:s,default:H?i??Mt:i,name:`Combobox`,state:`selectedValue`}),nn=U.useMemo(()=>te===null?()=>!0:te===void 0?sn(Xe,st):te,[te,Xe,st]),on=dt(()=>qt?d??``:Kt?F(q):``).current,[J,dn]=Bt({controlled:f,default:on,name:`Combobox`,state:`inputValue`}),fn={id:Ye,selectedValue:q,items:it,inline:fe,selectionMode:h,name:Gt,form:_,disabled:V,readOnly:y,required:b,grid:C,virtualized:ue,openOnInputClick:re,itemToStringLabel:ot,modal:me,autoHighlight:K,isItemEqualToValue:A,submitOnItemClick:Se,hasInputValue:qt},pn=dt(()=>({target:Tt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=It({open:p,defaultOpen:m,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:r,actionsRef:e.actionsRef},(e,t)=>new an({...zt(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:qe,id:Ye,selectionMode:h,disabled:V,readOnly:y,isItemEqualToValue:A},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:h===`none`,instantType:void 0,adaptiveOrigin:void 0},{...xe(),handleUnmount:Ze,setInputValue:Ze,setSelectedValue:Ze,setIndices:Ze,handleSelection:Ze,forceMount:Ze,requestSubmit:Ze,listRef:Ct,labelsRef:wt,popupRef:Tt,emptyRef:jt,inputRef:L,startDismissRef:Ot,endDismissRef:At,chipsContainerRef:Lt,clearRef:Rt,valuesRef:Ht,pointerDownItemRef:Ut,selectionEventRef:Vt},rn),pn),hn=a(P),gn=!Z&&ft!==null?ft:String(J).trim(),_n=Kt?F(q):``,vn=Kt&&!ct&&gn!==``&&cn(Xe,_n,gn),yn=ne??gn,bn=vn?``:yn,xn=W&&Jt&&vn&&(!N||N.hasValue(q,A)),Sn=U.useMemo(()=>P?le(P):Mt,[P]),Cn=U.useMemo(()=>{if(E&&!xn)return E;if(!P)return Mt;if(hn){let e=P,t=[],n=0;for(let r of e){if(ge>-1&&n>=ge)break;let e=ge>-1?ge-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;nn(t,bn,st)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return ge>-1?Sn.slice(0,ge):Sn;let e=[];for(let t of Sn){if(ge>-1&&e.length>=ge)break;nn(t,bn,st)&&e.push(t)}return e},[E,xn,P,hn,bn,ge,nn,st,Sn]),Q=U.useMemo(()=>{if(at&&Cn===E)return at.values;let e=le(Cn);return rt?e.map(e=>rt(e)):e},[Cn,E,at,rt]);Le(()=>{fe&&Z&&W&&h!==`none`&&X.set(`selectedIndex`,$e(Q,q,A,H))});let wn=h===`none`?J:q,Tn=U.useMemo(()=>h===`none`?wn:Array.isArray(q)?q.map(e=>de(e,k)):de(q,k),[wn,k,h,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!qt&&!Nn,In=Fn&&!ct,Ln=G&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&J===_n,zn=nt(An),{openMethod:Bn,triggerProps:Vn}=_t(Z),Hn=M(()=>Tn);Pt(Nn?zn:L,Ye,wn,Hn,!V,g);let Un=M(()=>{P?wt.current=Q.map(F):X.set(`forceMounted`,!0)});function Wn(t,r,i,a){if(r===-1&&z.index===-1)return;z.value=t,z.index=r,i!==void 0&&(z.pointer=i===n,z.query=r===-1||i===`none`?null:Ln,z.selection=q);let o=a&&i?i:Ne,s=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,Et(o,a,{index:r})),s?.(t)}let Gn=M(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ht.current[n],n??-1,e.type||`none`,e.event)}),Kn=M((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Ft.current=n.reason===Oe,n.reason===`input-change`){Z&&ft!==null&&pt(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&lt(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=Tt.current;for(let t of he(n.firstElementChild??n)){if(!kt(t)||(e?!x(e,t):t.getAttribute(`role`)===`dialog`))break;if(Ae(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=M(e=>{let t=!e&&Nn&&!$&&J!==``&&(String(J).trim()===ft||J===_n);!e&&(t||J===``||Rn)&&lt(!1),pt(null),t&&Kn(``,I(Oe))}),Jn=M((t,n)=>{if(n.reason===`escape-key`&&W&&Q.length===0&&!jt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&ft!==null&&qn(n.reason===Ce),!t&&ct&&(Kt?($||pt(gn),gn===``&&lt(!1)):H&&($||pt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,I(Oe,n.event,void 0,{isItemPress:n.reason===St})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Be(!0),Ve(!1),He===`onBlur`))){let e=h===`none`?J:q;Ue.commit(e)}}),Yn=M((e,t)=>{c?.(e,t),t.isCanceled||(tn(e),(h===`none`&&Tt.current&&pe||Kt&&!X.state.inputInsidePopup)&&Kn(F(e),I(t.reason,t.event)))}),Xn=M((e,t)=>{let n=we(e),r=Vt.current??e;Vt.current=null;let i=I(St,r),a=Ee(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(H){let e=Array.isArray(q)?q:[],n=tt(e,t,A),r=n?mt(e,t,A):[...e,t];if(Yn(r,i),i.isCanceled||!(L.current&&L.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,I(Oe,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=M(()=>{let e=R.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=M(()=>{if(lt(!1),pt(null),Gn(h===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||H&&!Ft.current){let e=Kt&&!X.state.inputInsidePopup?F(q):``;L.current&&L.current.value!==e&&Kn(e,I(e===``?Oe:Ne))}}),$n=U.useMemo(()=>$&&On?{current:Ee(On,`[role="dialog"]`)}:Tt,[$,On]);j(()=>{pn.target=$n},[pn,$n]),j(function(){let e=gt.current!==null&&ft===null;if(gt.current=ft,Z&&(!e||!W)||(Z||(Ut.current=null),h===`none`))return;let t=W?Q:Ht.current;Gn({selectedIndex:$e(t,q,A,H)})},[Z,ft,q,h,H,W,Q,A,Gn]),j(()=>{P&&(Ht.current=Q,Ct.current.length=Q.length)},[P,Q]),j(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=M(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=G?Q:Ht.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=L.current;!K||String(J).trim()===``||$&&K!==`always`&&(!t||l(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!G)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(J).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||L.current&&L.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=G?Q:Ht.current,i=Je(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?$e(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,Ne);return}let r=e[n],i=z.value,a=ut(r,i,A);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=Je(Q,i,A);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,Ne),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,Ne)});j(er,[En,K,er,z,Ln,G,Q,$,Z,$n,X,J]),j(()=>{Fe(h===`none`?String(J)!==``:H?Array.isArray(q)&&q.length>0:q!=null)},[Fe,h,J,q,H]),U.useEffect(()=>{W&&K&&Q.length===0&&Gn({activeIndex:null})},[W,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(on)&&!Rn&&lt(!0)}function nr(){Z&&ft!==null&&qn(!1)}let rr=!1;function ir(){!rr&&J!==_n&&(rr=!0,Kn(_n,I(Ne)))}function ar(){h!==`none`&&(De(Gt),ke(xt(q,je.initialValue,A)),Ue.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){h===`none`&&(De(Gt),ke(J!==je.initialValue),Ue.change(J))}Dt(gn,tr),Dt(Z,nr),Dt(q,ar),Dt(_n,or),Dt(P,or),Dt(J,sr);let cr=C?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=U.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=y?`none`:ve),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,ve,y]),pr=et(X.interactions,{enabled:!V&&re,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:w}),mr=o(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=we(e);return!x(An,t)&&!x(Rt.current,t)&&!x(Lt.current,t)&&!x(Mn,t)}}),hr=Te(X.interactions,{enabled:!V,id:Ye,listRef:Ct,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:O,allowEscape:O&&!K,focusItemOnOpen:ct||h===`none`&&!K?!1:`auto`,focusItemOnHover:ae,resetOnPointerLeave:!D,orientation:C?`horizontal`:void 0,rtl:Ke===`rtl`,disabledIndices:Mt,grid:C?Yt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(H?!xt(q,r,A):ut(q,r,A)))||Gn({activeIndex:e,type:n&&!t?ee:Wt(t),event:t?.nativeEvent})}}),gr=U.useMemo(()=>We(hr.reference,{onKeyDown(e){C&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,C,X]),_r=U.useMemo(()=>We(Ie,mr.floating),[mr.floating]),vr=U.useMemo(()=>We(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=U.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:qe,id:Ye,selectionMode:h,disabled:V,readOnly:y,isItemEqualToValue:A}},[hr.item,Ye,h,V,y,A]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Le(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};j(()=>{X.update({...xr,inputOwnsFormValue:h===`none`&&(fe||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=yt(S,Ue.inputRef,R),Cr=U.useMemo(()=>({hasItems:W,filteredItems:Cn,flatFilteredValues:Q}),[W,Cn,Q]),wr=U.useMemo(()=>Array.isArray(wn)?``:de(wn,k),[wn,k]),Tr=H&&Array.isArray(q)&&q.length>0,Er=!H&&!(h===`none`&&Pn),Dr=Er?Gt:void 0,Or=U.useMemo(()=>!H||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=de(e,k);return(0,Y.jsx)(`input`,{type:`hidden`,form:_,name:Gt,value:t,disabled:V},t)}),[H,q,_,Gt,k,V]),kr=(0,Y.jsxs)(U.Fragment,{children:[e.children,(0,Y.jsx)(`input`,{...Ue.getValidationProps(V,{onFocus(){Nn?An?.focus():(L.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||y)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=I(Ne,e.nativeEvent),i=()=>Ht.current.findIndex(e=>de(e,k).toLowerCase()===n||F(e).toLowerCase()===n);function a(){if(h===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ht.current.findIndex((e,t)=>{let r=wt.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ht.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),P&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:Ye&&Dr==null?`${Ye}-hidden-input`:void 0,form:_,name:Dr,type:vt(Ge!==Ze,Gt,ye,b,S),autoComplete:ye,disabled:V,required:b&&!Tr,readOnly:y,value:wr,ref:Sr,style:Dr?Qe:bt,onInvalid:_e,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,Y.jsx)(Xt.Provider,{value:X,children:(0,Y.jsx)(Qt.Provider,{value:W,children:(0,Y.jsx)(Zt.Provider,{value:Cr,children:(0,Y.jsx)($t.Provider,{value:J,children:(0,Y.jsx)(en.Provider,{value:V,children:kr})})})})})}function fn(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,Y.jsx)(dn,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function pn(e){let{children:t,placeholder:n}=e,r=G(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?st(a,o,i):re(a,o,i)),(0,Y.jsx)(U.Fragment,{children:d})}var X=`data-popup-side`,Z=`data-list-empty`,mn={...se,...A,popupSide:e=>e?{[X]:e}:null,listEmpty:e=>e?{[Z]:``}:null},hn=U.createContext(void 0);function gn(){return U.useContext(hn)}var _n=U.createContext(void 0);function vn(e){let t=U.useContext(_n);if(t===void 0&&!e)throw Error(Me(21));return t}var yn=U.forwardRef(function(e,t){let n=G(),{buttonRef:r,getButtonProps:i}=k({native:!1}),a=yt(t,r);function o(e){n.setOpen(!1,I(_,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,Y.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:Qe})});function bn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function xn(){return K().filteredItems.length===0}function Sn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function Cn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Q(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var wn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:a,style:o,...s}=e,{state:c,disabled:l,setTouched:u,validationMode:d,validation:p}=ce(),{labelId:h}=Lt(),g=gn(),_=!!vn(!0),v=G(),b=q(),x=ht(),S=v.useState(`required`),ee=nn(),C=v.useState(`readOnly`),w=v.useState(`name`),E=v.useState(`form`),te=v.useState(`selectionMode`),ne=v.useState(`autoHighlight`),re=v.useState(`inputProps`),ie=v.useState(`triggerProps`,!0),D=v.useState(`open`),oe=v.useState(`mounted`),O=v.useState(`selectedValue`),se=v.useState(`id`),le=v.useState(`inline`),k=v.useState(`modal`),A=!!ne,ue=bn(v),de=l||ee||i,fe=xn(),pe=be(de,v.context.inputRef),me=_||le,he=!me||k,_e=ft(a??(me?void 0:se)),ve=_?ae:c,[ye,xe]=U.useState(null),Se=U.useRef(!1),we=U.useRef(null);j(()=>{D||(we.current=null)},[D]);let Te=te===`none`&&!_,Ee=M(e=>{let t=_||v.state.inline;t&&!v.state.hasInputValue&&v.context.setInputValue(``,I(Ne)),v.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Te})}),De=_?s:p.getValidationProps(de,s);function ke(e){v.context.setIndices({activeIndex:null,selectedIndex:null,type:Wt(e),event:e})}let Ae={...ve,open:D,disabled:de,readOnly:C,popupSide:ue,listEmpty:fe},je=R(`input`,e,{state:Ae,ref:[t,v.context.inputRef,Ee],props:[re,ie,{value:ye??b,"aria-readonly":C||void 0,"aria-required":S||void 0,"aria-labelledby":h,disabled:de,readOnly:C,required:te===`none`?S:void 0,form:E,...Te&&w&&{name:w},id:_e,onFocus(){if(pe(!0),!le)return;let e=we.current;we.current=null,e!=null&&Object.hasOwn(v.context.valuesRef.current,e)&&v.context.setIndices({activeIndex:e})},onBlur(){u(!0),pe(!1);let e=v.state.activeIndex;if(le&&e!==null&&ne!==`always`&&(we.current=e,v.context.setIndices({activeIndex:null})),d===`onBlur`){let e=te===`none`?b:O;p.commit(e)}},onCompositionStart(e){T||(Se.current=!0,xe(e.currentTarget.value))},onCompositionEnd(e){Se.current=!1;let t=e.currentTarget.value;xe(null),v.context.setInputValue(t,I(Ce,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=Se.current||!r;function a(e){!C&&!de&&e&&i&&(v.setOpen(!0,I(Ce,t)),A||ke(t))}if(Se.current){let n=e.currentTarget.value;xe(n),n===``&&!v.state.openOnInputClick&&!v.state.inputInsidePopup&&v.setOpen(!1,I(Oe,t));let r=n.trim(),i=A&&r!==``;a(r),D&&v.state.activeIndex!==null&&!i&&ke(t);return}let o=I(Ce,t);if(v.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=I(Oe,t);s&&!v.state.inputInsidePopup&&(te===`single`&&v.context.setSelectedValue(null,c),v.state.openOnInputClick||v.setOpen(!1,c)),a(e.currentTarget.value.trim()),D&&v.state.activeIndex!==null&&!A&&ke(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(de||C){C&&e.key===`Enter`&&D&&v.state.activeIndex!==null&&F(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=x===`rtl`;if(e.key===`Home`){F(e);let n=y&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){F(e);let i=y&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!oe&&e.key===`Escape`){let t=te===`multiple`&&Array.isArray(O)?O.length===0:O===null,n=I(ge,e.nativeEvent),r=te===`multiple`?[]:null;v.context.setInputValue(``,n),v.context.setSelectedValue(r,n),t||v.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(O)&&O.length>0){let t=g.current.length,n=t>0?t-1:O.length-1,r=O.filter((e,t)=>t!==n);ke(e.nativeEvent),v.context.setSelectedValue(r,I(Ne,e.nativeEvent))}else if(g&&e.key===Sn(x)[0]&&(t.selectionStart??0)===0&&O.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&D&&t.value===``)F(e),v.state.activeIndex!==null&&Q(v,v.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&D){let t=v.state.activeIndex,n=e.nativeEvent;if(t===null){if(le)return;v.setOpen(!1,I(Ne,n));return}F(e),Q(v,t,n)}}}},De],stateAttributesMapping:mn}),Me=_?(0,Y.jsx)(f.Provider,{value:m,children:je}):je;return(0,Y.jsxs)(U.Fragment,{children:[D&&he&&(0,Y.jsx)(yn,{ref:v.context.startDismissRef}),Me]})});function Tn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=we(e.nativeEvent),a=Ye(i)?i:null;a&&!x(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||s(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,I(w,e.nativeEvent))))}var En=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=ce(),s=G(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=bn(s),m=l,h=xn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return R(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Tn(e,s,m,e=>x(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:mn})}),Dn=U.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:o,style:s,...l}=e,{state:d,disabled:f,setTouched:p,validationMode:m,validation:h}=ce(),{labelId:g}=Lt(),_=G(),v=_.useState(`selectionMode`),y=nn(),b=_.useState(`readOnly`),S=_.useState(`required`),ee=_.useState(`positionerElement`),C=_.useState(`listElement`),w=_.useState(`popupElementId`),T=_.useState(`triggerProps`,!0),E=_.useState(`inputInsidePopup`),ne=_.useState(`id`),re=_.useState(`labelId`),D=_.useState(`open`),ae=_.useState(`selectedValue`),oe=_.useState(`activeIndex`),O=_.useState(`selectedIndex`),se=_.useState(`hasSelectedValue`),le=q(),A=ze(),ue=f||y||a,de=xn(),fe=bn(_),pe=U.useRef(null),me=be(ue,pe);u({id:E?o:void 0});let he=E?o??ne:o,ge=Be(g,re),_e;D&&E?_e=w??J(ne):D&&(_e=C?.id);let ve=U.useRef(``);function ye(e){ve.current=e.pointerType}let{reference:xe}=c(_.interactions,{enabled:!D&&!b&&!y&&v===`single`,listRef:_.context.labelsRef,activeIndex:oe,selectedIndex:O,onMatch(e){let t=_.context.valuesRef.current[e];t!==void 0&&_.context.setSelectedValue(t,I(Ne))}}),{reference:Se}=et(_.interactions,{enabled:!y,event:`mousedown`,stickIfOpen:!1}),{buttonRef:Ce,getButtonProps:Te}=k({native:i,disabled:ue}),Ee={...d,readOnly:b,open:D,disabled:ue,popupSide:fe,listEmpty:de,placeholder:v!==`none`&&!se},De=_.useStateSetter(`triggerElement`);return R(`button`,e,{ref:[t,Ce,pe,De],state:Ee,props:[T,Se,xe,{id:he,tabIndex:E?0:-1,role:E?`combobox`:void 0,"aria-expanded":D,"aria-haspopup":E?`dialog`:`listbox`,"aria-controls":_e,"aria-required":E&&S||void 0,"aria-readonly":E&&b||void 0,"aria-labelledby":ge,onPointerDown:ye,onPointerEnter:ye,onFocus(){me(!0),ue||A.start(0,_.context.forceMount)},onBlur(e){if(!x(ee,e.relatedTarget)&&(p(!0),me(!1),m===`onBlur`)){let e=v===`none`?le:ae;h.commit(e)}},onMouseDown(e){if(ue||(E||_.interactions.set(`anchorElement`,e.currentTarget),_.context.forceMount(),ve.current!==`touch`&&(_.context.inputRef.current?.focus(),E||e.preventDefault()),D))return;let t=ke(e.currentTarget);function n(e){let t=_.state.triggerElement;if(!t)return;let n=we(e),r=_.state.positionerElement,i=_.state.listElement;x(t,n)||x(r,n)||x(i,n)||te(e,t)||_.setOpen(!1,I(ie,e))}E&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(F(e),_.setOpen(!0,I(je,e.nativeEvent)),_.context.inputRef.current?.focus())}},h.getValidationProps(ue,l),Te],stateAttributesMapping:mn})}),On=U.createContext(null);function kn(e){let{children:t}=e,{filteredItems:n}=K(),r=U.useContext(On)||n;return(0,Y.jsx)(U.Fragment,{children:r.map(t)})}var An=U.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=G(),l=!!vn(!0),{filteredItems:u,hasItems:d}=K(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,y=u.length===0,b=c.useStateSetter(`positionerElement`),x=c.useStateSetter(`listElement`),S=U.useMemo(()=>typeof o==`function`?n||=(0,Y.jsx)(kn,{children:o}):o,[o]),ee={empty:y},C=c.useState(`defaultPopupId`),w=R(`div`,e,{state:ee,ref:[t,x,l?null:b],props:[h,{children:S,tabIndex:-1,id:C,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;F(e),Q(c,t,e.nativeEvent)}}},s]});if(g)return w;let T=d&&!_?void 0:c.context.labelsRef;return(0,Y.jsx)(Ve,{elementsRef:c.context.listRef,labelsRef:T,children:w})}),jn=U.createContext(void 0);function Mn(){let e=U.useContext(jn);if(e===void 0)throw Error(Me(20));return e}var $=U.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=G(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,Y.jsx)(jn.Provider,{value:n,children:(0,Y.jsx)(Re,{ref:t,...r})}):null}),Nn=U.forwardRef(function(e,n){let r=G(),i=Mn(),a=r.useState(`modal`),o=r.useState(`openMethod`),s=r.useState(`positionerElement`),c=r.useState(`triggerElement`),l=r.useState(`inputElement`),u=r.useState(`inputGroupElement`),d=r.useState(`inputInsidePopup`),f=xn(),{element:p,positioning:m,open:h,mounted:g}=Xe(r,e,{forwardedRef:n,keepMounted:i,positioning:{anchor:e.anchor??(d?c:u??l),collisionAvoidance:e.collisionAvoidance??ye,lazyFlip:!0},state:{empty:f}});return t(h&&a,o===`touch`,s,c),j(()=>{r.set(`popupSide`,m.side)},[r,m.side]),(0,Y.jsxs)(_n.Provider,{value:m,children:[g&&a&&(0,Y.jsx)(Tt,{inert:at(!h),cutout:u??l??c}),p]})}),Pn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=G(),l=vn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),g=c.useState(`inputInsidePopup`),_=c.useState(`inputElement`),v=c.useState(`modal`),y=c.useState(`id`),b=xn(),S=s.id??(g?J(y):void 0);j(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||S),()=>{c.set(`popupElementId`,void 0)}),[c,S]),Ht({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let ee={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:b,instant:p},C=R(`div`,e,{state:ee,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:S,role:g?`dialog`:`presentation`,onFocus(e){let t=we(e.nativeEvent);f!==`touch`&&(x(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},jt(h),s],stateAttributesMapping:D}),w=a===void 0?g?e=>e===`touch`?c.context.popupRef.current:_:!1:a,T=o??(g?void 0:!1),E=!g||v;return(0,Y.jsx)(me,{store:c.interactions,disabled:!u,modal:E,openInteractionType:f,initialFocus:w,returnFocus:T,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,Y.jsxs)(U.Fragment,{children:[C,E&&(0,Y.jsx)(yn,{ref:c.context.endDismissRef})]})})}),Fn=U.createContext(void 0),In=U.createContext(!1);function Ln(){return U.useContext(In)}var Rn=E(g(),1);function zn(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=ot({guess:!0,index:l}),m=G(),h=Ln(),g=tn(),{props:_,id:v,selectionMode:y,disabled:b,readOnly:x,isItemEqualToValue:S}=m.useState(`itemRoot`),ee=b||u,C=y!==`none`,w=l??i??p.index,T=w!==-1,E=m.useState(`isActive`,w),te=m.useState(`isSelected`,c),ne=U.useRef(null),re=v!=null&&T?`${v}-${w}`:void 0,ie=!!te&&C;j(()=>{if(!T||!r&&l==null)return;let e=m.context.listRef.current;return e[w]=ne.current,()=>{delete e[w]}},[T,r,w,l,m]),j(()=>{if(!T||g)return;let e=m.context.valuesRef.current;return e[w]=c,()=>{delete e[w]}},[T,g,w,c,m]),j(()=>{if(!T||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=rt(w,c,m.context.valuesRef.current,e,S,t):ut(c,e,S)&&(t=w),m.set(`selectedIndex`,t)},[T,g,m,w,c,S]);let{getButtonProps:D,buttonRef:ae}=k({disabled:ee,focusableWhenDisabled:!0,native:d,composite:!0}),oe={disabled:ee,selected:ie,highlighted:E};function O(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(Rn.flushSync(t),m.context.requestSubmit()):t()}let se={id:re,role:h?`gridcell`:`option`,"aria-selected":C?ie:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){ee||x||O(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,ee||x||e.button!==0||t||!E||O(e.nativeEvent)}},ce=R(`div`,t,{ref:[ae,n,p.ref,ne],state:oe,props:[_,se,f,D]});return(0,Y.jsx)(Fn.Provider,{value:ie,children:ce})}function Bn(e){let{componentProps:t,forwardedRef:n}=e,r=G().useState(`isItemEqualToValue`),{flatFilteredValues:i}=K(),a=t.value??null,o=Je(i,a,r);return(0,Y.jsx)(zn,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Vn=U.memo(U.forwardRef(function(e,t){let n=G().useState(`virtualized`);return n&&e.index==null?(0,Y.jsx)(Bn,{componentProps:e,forwardedRef:t}):(0,Y.jsx)(zn,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Hn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=o.useState(`hasSelectionChips`),c=U.useRef([]),l=R(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:qe,{onMouseDown(e){Tn(e,o,o.state.disabled)}},a]});return(0,Y.jsx)(hn.Provider,{value:c,children:(0,Y.jsx)(Ve,{elementsRef:c,children:l})})}),Un=U.createContext(void 0);function Wn(){let e=U.useContext(Un);if(e===void 0)throw Error(Me(17));return e}var Gn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=gn(),c=ht(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=ot();function m(e){let t=p,[n,r]=Sn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=Cn(p,d.length),F(e),Rn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:ee,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),I(Ne,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(F(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(F(e),Rn.flushSync(()=>{o.setOpen(!0,I(je,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=R(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,Y.jsx)(Un.Provider,{value:p,children:h})}),Kn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=G(),l=Wn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=k({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function v(e){let t=e.nativeEvent,n=I(O,t),r=c.state.activeIndex;if(r!=null){let e=Je(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:Wt(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return R(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){v(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||v(e).isPropagationAllowed||F(e)}},s,g]})}),qn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=K(),c=G(),l=Jt(),u=s.length===0?a:null;return R(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Jn={...ne,...pe},Yn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=ce(),u=G(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),h=u.useState(`selectedValue`),g=u.useState(`hasSelectionChips`),_=q(),v=!1;v=d===`none`?_!==``:d===`single`?h!=null:g;let y=l||f||i,{buttonRef:b,getButtonProps:x}=k({native:a,disabled:y}),{mounted:S,transitionStatus:ee,setMounted:C}=Ue(v),w={disabled:y,visible:v,open:m,transitionStatus:ee};Ht({open:v,ref:u.context.clearRef,onComplete(){v||C(!1)}});let T=R(`button`,e,{state:w,ref:[t,b,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(y||p)return;let t=Wt(e);u.context.setInputValue(``,I(fe,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(h)?[]:null,I(fe,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,x],stateAttributesMapping:Jn});return o||S?T:null}),Xn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Zn({autoHighlight:e=!0,...t}){return(0,Y.jsx)(b,{children:(0,Y.jsx)(fn,{autoHighlight:e,...t})})}var Qn=pn;function $n({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:a,className:o,style:s,ref:c,...l}){let u=Ut(Xn,{clear:r,open:a});return(0,Y.jsx)(En,{className:it(`ui-combobox`,o),style:s,render:(0,Y.jsx)(Fe,{size:e,leading:t,trailing:(0,Y.jsxs)(Y.Fragment,{children:[n&&(0,Y.jsx)(Yn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,Y.jsx)(N,{icon:P,size:Ft[e]})}),(0,Y.jsx)(Dn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${p}`,"aria-label":u.open,children:(0,Y.jsx)(N,{icon:i,size:Ft[e]})})]})}),children:(0,Y.jsx)(wn,{ref:C(c),className:`ui-field-box__control`,...l})})}function er({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=C(i);return(0,Y.jsx)(En,{className:it(`ui-combobox-chips`,n),style:r,render:(0,Y.jsx)(Fe,{size:`large`}),children:(0,Y.jsx)(Hn,{className:`ui-combobox-chips__row`,children:(0,Y.jsx)(pn,{children:n=>(0,Y.jsxs)(Y.Fragment,{children:[e(n),(0,Y.jsx)(wn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function tr({removeLabel:e,className:t,children:n,...r}){let i=Ut(Xn,{remove:e});return(0,Y.jsxs)(Gn,{className:it(`ui-combobox-chip ui-holder`,t),...r,children:[(0,Y.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,Y.jsx)(Kn,{className:`ui-combobox-chip__remove ui-hover-fade ${p}`,"aria-label":i.remove,children:(0,Y.jsx)(N,{icon:P,size:12})})]})}function nr({size:e=`regular`,leading:t,className:n,children:r,ref:a,...o}){return(0,Y.jsxs)(Dn,{ref:C(a),className:B(e,n),...o,children:[t,(0,Y.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,Y.jsx)(N,{icon:i,className:`ui-field-trigger__icon`})]})}function rr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:s,children:c,...l}){let u=Ut(Xn),[f,p]=De();return(0,Y.jsx)($,{container:v(o),children:(0,Y.jsx)(Nn,{ref:p,className:it(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,Y.jsxs)(Pn,{className:d(s),...l,children:[r!==void 0&&(0,Y.jsx)(Fe,{className:`ui-combobox-search`,leading:(0,Y.jsx)(N,{icon:z}),children:(0,Y.jsx)(wn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,Y.jsx)(qn,{className:`ui-combobox-empty`,children:i??u.empty}),(0,Y.jsx)(Vt,{children:(0,Y.jsx)(An,{className:`ui-option-list`,children:c})}),a!==void 0&&(0,Y.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function ir({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,Y.jsx)(Vn,{className:ve(r),...a,children:(0,Y.jsx)(He,{icon:e,tag:t,description:n,text:Rt(i),label:i})})}var ar={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},or=r({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,empty:`空`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,empty:`空`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,empty:`Empty`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function sr(){let t=At(or),n=t.cities,r=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}],[i,a]=(0,U.useState)(r.slice(0,2));return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(L,{title:t.typing,note:t.typingNote,code:{ja:`import {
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
</Combobox>`},children:[(0,Y.jsx)(gt,{label:t.empty,children:(0,Y.jsxs)(Zn,{items:n,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city,placeholder:t.enterCity}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(gt,{label:t.chosen,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[4],children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(gt,{label:t.disabled,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[9],disabled:!0,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})})]}),(0,Y.jsx)(L,{title:t.inside,note:t.insideNote,code:{ja:`import { Plus, User } from "lucide-react";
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
</Combobox>`},children:(0,Y.jsxs)(Zn,{items:r,defaultValue:r[2],children:[(0,Y.jsx)(nr,{className:`pv-combobox`,"aria-label":t.owner,children:(0,Y.jsx)(Qn,{placeholder:t.chooseOwner})}),(0,Y.jsx)(rr,{search:t.byName,empty:t.none,foot:(0,Y.jsx)(Se,{tone:`plain`,size:`small`,leading:(0,Y.jsx)(N,{icon:e}),className:`pv-combobox__add`,children:t.invite}),children:e=>(0,Y.jsx)(ir,{value:e,icon:Gt,description:e.team,children:e.label},e.value)})]})}),(0,Y.jsx)(L,{title:t.scene,note:t.sceneNote,code:{ja:`import { User } from "lucide-react";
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