import{t as e}from"./plus-Dwy70l9l.js";import{$a as t,$o as n,$s as r,Ai as i,Ao as a,As as o,Bc as s,Bi as c,Bo as l,Bs as u,Cc as d,Cs as f,Do as p,Ds as m,Ec as h,Eo as g,Fc as ee,Fn as _,Fo as v,Ga as y,Gn as b,Go as te,Hc as x,Hi as ne,Ho as re,Ic as S,In as C,Io as w,Ja as T,Jc as ie,Jo as E,Ka as ae,Ko as D,Ln as oe,Lo as O,Mc as k,Mi as se,Mn as ce,Mo as le,Nn as ue,No as de,Ns as fe,Oc as pe,Oo as me,Pn as he,Po as ge,Qa as _e,Qc as ve,Qo as ye,Rc as be,Ri as A,Rn as xe,Ss as Se,Tc as j,Ts as M,Un as Ce,Uo as we,Vc as Te,Vi as Ee,Vn as De,Vo as Oe,Wn as ke,Wo as Ae,Xa as je,Xo as Me,Ya as Ne,Za as Pe,_c as Fe,_l as Ie,_s as Le,_t as Re,ai as ze,ao as Be,as as N,ba as Ve,bc as He,bo as Ue,bs as We,cc as Ge,co as Ke,cs as qe,ct as Je,dc as Ye,dl as Xe,dt as Ze,eo as Qe,es as $e,fs as et,ft as tt,g as nt,gc as P,go as rt,gt as it,h as F,hc as at,ht as ot,ic as st,is as ct,jc as I,ji as L,jo as lt,js as ut,kc as dt,ko as ft,ls as pt,lt as mt,mc as ht,mt as gt,nc as _t,no as vt,oc as yt,os as bt,pt as xt,qo as St,sc as Ct,si as wt,so as Tt,ss as Et,st as Dt,tc as Ot,to as kt,ua as At,ut as jt,vc as Mt,vl as Nt,vo as Pt,vs as Ft,vt as It,wc as R,xc as Lt,xs as Rt,yc as zt,yl as Bt,yo as z,yr as B,yt as Vt,zc as Ht,zi as Ut}from"./index-Cam3-4Um.js";var Wt=new Map;function V(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${B(t)}|${JSON.stringify(r)}`,a=Wt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=oe(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=oe(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=oe(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Wt.set(i,s),s}var H=Bt(Nt(),1),Gt=`⁠`;function U(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=fe(),n=H.useRef(null);return H.useEffect(()=>{if(!e||Lt)return;let r=n.current;if(r==null)return;let i=U(r);if(i==null)return;let a=i.data,o=`${a}${Gt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=w(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return O(n.current,u)?void 0:u}var Jt=H.createContext(void 0),Yt=H.createContext(void 0),Xt=H.createContext(!1),Zt=H.createContext(``),Qt=H.createContext(!1);function W(){let e=H.useContext(Jt);if(!e)throw Error(d(22));return e}function G(){let e=H.useContext(Yt);if(!e)throw Error(d(24));return e}function $t(){return H.useContext(Zt)}function en(){return H.useContext(Xt)}function K(){return H.useContext(Qt)}var tn={...jt,items:e=>e.items,hasNullItemLabel:(e,t)=>t?ue(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ze(t,e,n)):Ze(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>$e.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends mt{interactions=q(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function q(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function rn(e){return e==null?void 0:`${e}-popup`}function an(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function on(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var sn=V;function cn(e,t,n){let r=e.get(t);if(r!==void 0||n===tt)return r;for(let[r,i]of e)if(Ze(r,t,n))return i}var J=I();function ln(e){let{id:t,onOpenChangeComplete:r,defaultSelectedValue:i=null,selectedValue:c,onSelectedValueChange:u,defaultInputValue:f,inputValue:p,open:g,defaultOpen:ee=!1,selectionMode:_,name:ne,form:re,disabled:C=!1,readOnly:w=!1,required:T=!1,inputRef:ie,grid:E=!1,items:O,filteredItems:k,filter:se,filterQuery:le,openOnInputClick:ue=!0,autoHighlight:de=!1,keepHighlight:fe=!1,highlightItemOnHover:pe=!0,loopFocus:me=!0,itemToStringLabel:_e,itemToStringValue:ve,isItemEqualToValue:A=tt,virtualized:Ee=!1,inline:De=!1,fillInputOnItemPress:ke=!0,modal:Me=!1,limit:Ie=-1,autoComplete:Re=`list`,formAutoComplete:ze,locale:Be,submitOnItemClick:N=!1}=e,{clearErrors:He}=y(),{setDirty:Ue,validityData:Ge,setFilled:Ke,name:qe,disabled:Ye,setTouched:Xe,setFocused:Qe,validationMode:$e,validation:et,setValidityData:nt}=vt(),rt=a(),F=Pe({id:t}),st=sn({locale:Be}),I=Array.isArray(O)?null:O;if(I&&typeof I.label!=`function`)throw Error(d(100));let L=I?I.data:O,lt=I?.value,ft=lt?void 0:L,pt=H.useMemo(()=>{if(!k||!lt)return;let e=ce(k),t=e.map(lt),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return cn(n,r,i)}}},[k,lt]),mt=H.useMemo(()=>I?e=>I.label(e,A,e=>{let t=pt?.findItem(e,A);return t==null?oe(e,_e):I.itemLabel(t)}):_e,[I,_e,pt,A]),_t=H.useMemo(()=>I?Object.assign(e=>I.itemLabel(e),{selected:e=>oe(e,mt)}):_e,[I,mt,_e]);function yt(e){return oe(e,mt)}let[bt,St]=H.useState(!1),[Ct,wt]=H.useState(null),Tt=H.useRef(Ct),Et=H.useRef([]),Dt=H.useRef([]),Ot=H.useRef(null),kt=H.useRef(null),At=H.useRef(null),jt=H.useRef(null),Mt=H.useRef(null),Nt=H.useRef(null),Pt=H.useRef(!1),Lt=H.useRef(null),zt=H.useRef(null),Bt=H.useRef(null),z=x(()=>({index:-1,query:null})).current,B=H.useRef(null),Ut=H.useRef([]),Wt=H.useRef(null),V=Ye||C,Gt=qe??ne,U=_===`multiple`,Kt=_===`single`,W=p!==void 0||f!==void 0,G=L!==void 0,$t=k!==void 0,en=G||$t,K;K=de===`always`?`always`:de?`input-change`:!1;let[q,rn]=Ne({controlled:c,default:U?i??be:i,name:`Combobox`,state:`selectedValue`}),ln=H.useMemo(()=>se===null?()=>!0:se===void 0?an(st,_t):se,[se,st,_t]),un=x(()=>W?f??``:Kt?yt(q):``).current,[Y,dn]=Ne({controlled:p,default:un,name:`Combobox`,state:`inputValue`}),fn={id:F,selectedValue:q,items:ft,inline:De,selectionMode:_,name:Gt,form:re,disabled:V,readOnly:w,required:T,grid:E,virtualized:Ee,openOnInputClick:ue,itemToStringLabel:mt,modal:Me,autoHighlight:K,isItemEqualToValue:A,submitOnItemClick:N,hasInputValue:W},pn=x(()=>({target:Ot,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=D({open:g,defaultOpen:ee,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:r,actionsRef:e.actionsRef},(e,t)=>new nn({...ye(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Ht,id:F,selectionMode:_,disabled:V,readOnly:w,isItemEqualToValue:A},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:_===`none`,instantType:void 0,adaptiveOrigin:void 0},{...n(),handleUnmount:s,setInputValue:s,setSelectedValue:s,setIndices:s,handleSelection:s,forceMount:s,requestSubmit:s,listRef:Et,labelsRef:Dt,popupRef:Ot,emptyRef:Nt,inputRef:kt,startDismissRef:jt,endDismissRef:Mt,chipsContainerRef:Lt,clearRef:zt,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:Bt},tn),pn),hn=he(L),gn=!Z&&Ct!==null?Ct:String(Y).trim(),_n=Kt?yt(q):``,vn=Kt&&!bt&&gn!==``&&on(st,_n,gn),yn=le??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!I||I.hasValue(q,A)),Sn=H.useMemo(()=>L?ce(L):be,[L]),Cn=H.useMemo(()=>{if(k&&!xn)return k;if(!L)return be;if(hn){let e=L,t=[],n=0;for(let r of e){if(Ie>-1&&n>=Ie)break;let e=Ie>-1?Ie-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;ln(t,bn,_t)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return Ie>-1?Sn.slice(0,Ie):Sn;let e=[];for(let t of Sn){if(Ie>-1&&e.length>=Ie)break;ln(t,bn,_t)&&e.push(t)}return e},[k,xn,L,hn,bn,Ie,ln,_t,Sn]),Q=H.useMemo(()=>{if(pt&&Cn===k)return pt.values;let e=ce(Cn);return lt?e.map(e=>lt(e)):e},[Cn,k,pt,lt]);Vt(()=>{De&&Z&&G&&_!==`none`&&X.set(`selectedIndex`,gt(Q,q,A,U))});let wn=_===`none`?Y:q,Tn=H.useMemo(()=>_===`none`?wn:Array.isArray(q)?q.map(e=>xe(e,ve)):xe(q,ve),[wn,ve,_,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!W&&!Nn,In=Fn&&!bt,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&Y===_n,zn=we(An),{openMethod:Bn,triggerProps:Vn}=ge(Z),Hn=j(()=>Tn);ae(Nn?zn:kt,F,wn,Hn,!V,ne);let Un=j(()=>{L?Dt.current=Q.map(yt):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===m,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:M,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,ut(a,i,{index:n})),o?.(t)}let Gn=j(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=j((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Pt.current=n.reason===Ft,n.reason===`input-change`){Z&&Ct!==null&&wt(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&St(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=Ot.current;for(let t of h(n.firstElementChild??n)){if(!dt(t)||(e?!P(e,t):t.getAttribute(`role`)===`dialog`))break;if(Ve(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=j(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===Ct||Y===_n);!e&&(t||Y===``||Rn)&&St(!1),wt(null),t&&Kn(``,o(Ft))}),Jn=j((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Nt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&Ct!==null&&qn(n.reason===Le),!t&&bt&&(Kt?($||wt(gn),gn===``&&St(!1)):U&&($||wt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,o(Ft,n.event,void 0,{isItemPress:n.reason===Rt})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Xe(!0),Qe(!1),$e===`onBlur`))){let e=_===`none`?Y:q;et.commit(e)}}),Yn=j((e,t)=>{u?.(e,t),t.isCanceled||(rn(e),(_===`none`&&Ot.current&&ke||Kt&&!X.state.inputInsidePopup)&&Kn(yt(e),o(t.reason,t.event)))}),Xn=j((e,t)=>{let n=Fe(e),r=Bt.current??e;Bt.current=null;let i=o(Rt,r),a=at(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(U){let e=Array.isArray(q)?q:[],n=It(e,t,A),r=n?it(e,t,A):[...e,t];if(Yn(r,i),i.isCanceled||!(kt.current&&kt.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,o(Ft,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=j(()=>{let e=At.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=j(()=>{if(St(!1),wt(null),Gn(_===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!Pt.current){let e=Kt&&!X.state.inputInsidePopup?yt(q):``;kt.current&&kt.current.value!==e&&Kn(e,o(e===``?Ft:M))}}),$n=H.useMemo(()=>$&&On?{current:at(On,`[role="dialog"]`)}:Ot,[$,On]);R(()=>{pn.target=$n},[pn,$n]),R(function(){let e=Tt.current!==null&&Ct===null;if(Tt.current=Ct,Z&&(!e||!G)||(Z||(Wt.current=null),_===`none`))return;let t=G?Q:Ut.current;Gn({selectedIndex:gt(t,q,A,U)})},[Z,Ct,q,_,U,G,Q,A,Gn]),R(()=>{L&&(Ut.current=Q,Et.current.length=Q.length)},[L,Q]),R(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=j(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=en?Q:Ut.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=kt.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||ht(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(Y).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||kt.current&&kt.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ut.current,i=xt(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?gt(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,M);return}let r=e[n],i=z.value,a=Ze(r,i,A);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=xt(Q,i,A);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,M),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,M)});R(er,[En,K,er,z,Ln,en,Q,$,Z,$n,X,Y]),R(()=>{Ke(_===`none`?String(Y)!==``:U?Array.isArray(q)&&q.length>0:q!=null)},[Ke,_,Y,q,U]),H.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&St(!0)}function nr(){Z&&Ct!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,o(M)))}function ar(){_!==`none`&&(He(Gt),Ue(ot(q,Ge.initialValue,A)),et.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){_===`none`&&(He(Gt),Ue(Y!==Ge.initialValue),et.change(Y))}v(gn,tr),v(Z,nr),v(q,ar),v(_n,or),v(L,or),v(Y,sr);let cr=E?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=w?`none`:Re),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,Re,w]),pr=Ae(X.interactions,{enabled:!V&&ue,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:We}),mr=ct(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Fe(e);return!P(An,t)&&!P(zt.current,t)&&!P(Lt.current,t)&&!P(Mn,t)}}),hr=b(X.interactions,{enabled:!V,id:F,listRef:Et,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:me,allowEscape:me&&!K,focusItemOnOpen:bt||_===`none`&&!K?!1:`auto`,focusItemOnHover:pe,resetOnPointerLeave:!fe,orientation:E?`horizontal`:void 0,rtl:rt===`rtl`,disabledIndices:be,grid:E?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(U?!ot(q,r,A):Ze(q,r,A)))||Gn({activeIndex:e,type:n&&!t?Se:Ce(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>S(hr.reference,{onKeyDown(e){E&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,E,X]),_r=H.useMemo(()=>S(te,mr.floating),[mr.floating]),vr=H.useMemo(()=>S(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Ht,id:F,selectionMode:_,disabled:V,readOnly:w,isItemEqualToValue:A}},[hr.item,F,_,V,w,A]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Vt(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};R(()=>{X.update({...xr,inputOwnsFormValue:_===`none`&&(De||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=Te(ie,et.inputRef,At),Cr=H.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:xe(wn,ve),[wn,ve]),Tr=U&&Array.isArray(q)&&q.length>0,Er=!U&&!(_===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=xe(e,ve);return(0,J.jsx)(`input`,{type:`hidden`,form:re,name:Gt,value:t,disabled:V},t)}),[U,q,re,Gt,ve,V]),kr=(0,J.jsxs)(H.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...et.getValidationProps(V,{onFocus(){Nn?An?.focus():(kt.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||w)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=o(M,e.nativeEvent),i=()=>Ut.current.findIndex(e=>xe(e,ve).toLowerCase()===n||yt(e).toLowerCase()===n);function a(){if(_===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=Dt.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),L&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:F&&Dr==null?`${F}-hidden-input`:void 0,form:re,name:Dr,type:Je(nt!==s,Gt,ze,T,ie),autoComplete:ze,disabled:V,required:T&&!Tr,readOnly:w,value:wr,ref:Sr,style:Dr?l:Oe,onInvalid:je,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:V,children:kr})})})})})}function un(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(ln,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function Y(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?_(a,o,i):C(a,o,i)),(0,J.jsx)(H.Fragment,{children:d})}var dn=`data-popup-side`,fn=`data-list-empty`,pn={...Ct,...Ke,popupSide:e=>e?{[dn]:e}:null,listEmpty:e=>e?{[fn]:``}:null},X=H.createContext(void 0);function Z(){return H.useContext(X)}var mn=H.createContext(void 0);function hn(e){let t=H.useContext(mn);if(t===void 0&&!e)throw Error(d(21));return t}var gn=H.forwardRef(function(e,t){let n=W(),{buttonRef:r,getButtonProps:i}=_t({native:!1}),a=Te(t,r);function s(e){n.setOpen(!1,o(pt,e.nativeEvent,e.currentTarget))}let c=i({onClick:s});return(0,J.jsx)(`span`,{ref:a,...c,"aria-label":`Dismiss`,tabIndex:void 0,style:l})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return G().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=H.forwardRef(function(e,n){let{render:r,className:i,disabled:s=!1,id:c,style:l,...u}=e,{state:d,disabled:f,setTouched:p,validationMode:m,validation:h}=vt(),{labelId:g}=_e(),_=Z(),v=!!hn(!0),y=W(),b=$t(),te=a(),x=y.useState(`required`),ne=K(),S=y.useState(`readOnly`),C=y.useState(`name`),w=y.useState(`form`),T=y.useState(`selectionMode`),ie=y.useState(`autoHighlight`),E=y.useState(`inputProps`),ae=y.useState(`triggerProps`,!0),D=y.useState(`open`),oe=y.useState(`mounted`),O=y.useState(`selectedValue`),k=y.useState(`id`),se=y.useState(`inline`),ce=y.useState(`modal`),le=!!ie,ue=_n(y),de=f||ne||s,fe=vn(),pe=t(de,y.context.inputRef),me=v||se,he=!me||ce,ge=re(c??(me?void 0:k)),ve=v?Tt:d,[ye,be]=H.useState(null),A=H.useRef(!1),xe=H.useRef(null);R(()=>{D||(xe.current=null)},[D]);let Se=T===`none`&&!v,we=j(e=>{let t=v||y.state.inline;t&&!y.state.hasInputValue&&y.context.setInputValue(``,o(M)),y.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Se})}),Te=v?u:h.getValidationProps(de,u);function Ee(e){y.context.setIndices({activeIndex:null,selectedIndex:null,type:Ce(e),event:e})}let De={...ve,open:D,disabled:de,readOnly:S,popupSide:ue,listEmpty:fe},Oe=ee(`input`,e,{state:De,ref:[n,y.context.inputRef,we],props:[E,ae,{value:ye??b,"aria-readonly":S||void 0,"aria-required":x||void 0,"aria-labelledby":g,disabled:de,readOnly:S,required:T===`none`?x:void 0,form:w,...Se&&C&&{name:C},id:ge,onFocus(){if(pe(!0),!se)return;let e=xe.current;xe.current=null,e!=null&&Object.hasOwn(y.context.valuesRef.current,e)&&y.context.setIndices({activeIndex:e})},onBlur(){p(!0),pe(!1);let e=y.state.activeIndex;if(se&&e!==null&&ie!==`always`&&(xe.current=e,y.context.setIndices({activeIndex:null})),m===`onBlur`){let e=T===`none`?b:O;h.commit(e)}},onCompositionStart(e){He||(A.current=!0,be(e.currentTarget.value))},onCompositionEnd(e){A.current=!1;let t=e.currentTarget.value;be(null),y.context.setInputValue(t,o(Le,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=A.current||!r;function a(e){!S&&!de&&e&&i&&(y.setOpen(!0,o(Le,t)),le||Ee(t))}if(A.current){let n=e.currentTarget.value;be(n),n===``&&!y.state.openOnInputClick&&!y.state.inputInsidePopup&&y.setOpen(!1,o(Ft,t));let r=n.trim(),i=le&&r!==``;a(r),D&&y.state.activeIndex!==null&&!i&&Ee(t);return}let s=o(Le,t);if(y.context.setInputValue(e.currentTarget.value,s),s.isCanceled)return;let c=e.currentTarget.value===``,l=o(Ft,t);c&&!y.state.inputInsidePopup&&(T===`single`&&y.context.setSelectedValue(null,l),y.state.openOnInputClick||y.setOpen(!1,l)),a(e.currentTarget.value.trim()),D&&y.state.activeIndex!==null&&!le&&Ee(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(de||S){S&&e.key===`Enter`&&D&&y.state.activeIndex!==null&&N(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=te===`rtl`;if(e.key===`Home`){N(e);let n=zt&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){N(e);let i=zt&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!oe&&e.key===`Escape`){let t=T===`multiple`&&Array.isArray(O)?O.length===0:O===null,n=o(et,e.nativeEvent),r=T===`multiple`?[]:null;y.context.setInputValue(``,n),y.context.setSelectedValue(r,n),t||y.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(_&&e.key===`Backspace`&&t.value===``&&Array.isArray(O)&&O.length>0){let t=_.current.length,n=t>0?t-1:O.length-1,r=O.filter((e,t)=>t!==n);Ee(e.nativeEvent),y.context.setSelectedValue(r,o(M,e.nativeEvent))}else if(_&&e.key===yn(te)[0]&&(t.selectionStart??0)===0&&O.length>0&&(e.preventDefault(),_.current[_.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&D&&t.value===``)N(e),y.state.activeIndex!==null&&xn(y,y.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&D){let t=y.state.activeIndex,n=e.nativeEvent;if(t===null){if(se)return;y.setOpen(!1,o(M,n));return}N(e),xn(y,t,n)}}}},Te],stateAttributesMapping:pn}),ke=v?(0,J.jsx)(kt.Provider,{value:Qe,children:Oe}):Oe;return(0,J.jsxs)(H.Fragment,{children:[D&&he&&(0,J.jsx)(gn,{ref:y.context.startDismissRef}),ke]})});function Cn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=Fe(e.nativeEvent),a=pe(i)?i:null;a&&!P(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||st(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,o(We,e.nativeEvent))))}var Q=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=vt(),s=W(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=_n(s),m=l,h=vn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return ee(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Cn(e,s,m,e=>P(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:pn})}),wn=H.forwardRef(function(e,n){let{render:r,className:i,nativeButton:a=!0,disabled:s=!1,id:c,style:l,...u}=e,{state:d,disabled:p,setTouched:m,validationMode:h,validation:g}=vt(),{labelId:_}=_e(),v=W(),y=v.useState(`selectionMode`),b=K(),te=v.useState(`readOnly`),x=v.useState(`required`),ne=v.useState(`positionerElement`),re=v.useState(`listElement`),S=v.useState(`popupElementId`),C=v.useState(`triggerProps`,!0),w=v.useState(`inputInsidePopup`),T=v.useState(`id`),ie=v.useState(`labelId`),E=v.useState(`open`),ae=v.useState(`selectedValue`),D=v.useState(`activeIndex`),oe=v.useState(`selectedIndex`),O=v.useState(`hasSelectedValue`),k=$t(),se=fe(),ce=p||b||s,le=vn(),ue=_n(v),de=H.useRef(null),pe=t(ce,de);Pe({id:w?c:void 0});let me=w?c??T:c,he=Dt(_,ie),ge;E&&w?ge=S??rn(T):E&&(ge=re?.id);let ve=H.useRef(``);function ye(e){ve.current=e.pointerType}let{reference:be}=ke(v.interactions,{enabled:!E&&!te&&!b&&y===`single`,listRef:v.context.labelsRef,activeIndex:D,selectedIndex:oe,onMatch(e){let t=v.context.valuesRef.current[e];t!==void 0&&v.context.setSelectedValue(t,o(M))}}),{reference:A}=Ae(v.interactions,{enabled:!b,event:`mousedown`,stickIfOpen:!1}),{buttonRef:xe,getButtonProps:Se}=_t({native:a,disabled:ce}),j={...d,readOnly:te,open:E,disabled:ce,popupSide:ue,listEmpty:le,placeholder:y!==`none`&&!O},Ce=v.useStateSetter(`triggerElement`);return ee(`button`,e,{ref:[n,xe,de,Ce],state:j,props:[C,A,be,{id:me,tabIndex:w?0:-1,role:w?`combobox`:void 0,"aria-expanded":E,"aria-haspopup":w?`dialog`:`listbox`,"aria-controls":ge,"aria-required":w&&x||void 0,"aria-readonly":w&&te||void 0,"aria-labelledby":he,onPointerDown:ye,onPointerEnter:ye,onFocus(){pe(!0),ce||se.start(0,v.context.forceMount)},onBlur(e){if(!P(ne,e.relatedTarget)&&(m(!0),pe(!1),h===`onBlur`)){let e=y===`none`?k:ae;g.commit(e)}},onMouseDown(e){if(ce||(w||v.interactions.set(`anchorElement`,e.currentTarget),v.context.forceMount(),ve.current!==`touch`&&(v.context.inputRef.current?.focus(),w||e.preventDefault()),E))return;let t=Mt(e.currentTarget);function n(e){let t=v.state.triggerElement;if(!t)return;let n=Fe(e),r=v.state.positionerElement,i=v.state.listElement;P(t,n)||P(r,n)||P(i,n)||De(e,t)||v.setOpen(!1,o(bt,e))}w&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(N(e),v.setOpen(!0,o(f,e.nativeEvent)),v.context.inputRef.current?.focus())}},g.getValidationProps(ce,u),Se],stateAttributesMapping:pn})}),Tn=H.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=G(),r=H.useContext(Tn)||n;return(0,J.jsx)(H.Fragment,{children:r.map(t)})}var Dn=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=W(),l=!!hn(!0),{filteredItems:u,hasItems:d}=G(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,y=u.length===0,b=c.useStateSetter(`positionerElement`),te=c.useStateSetter(`listElement`),x=H.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(En,{children:o}):o,[o]),ne={empty:y},re=c.useState(`defaultPopupId`),S=ee(`div`,e,{state:ne,ref:[t,te,l?null:b],props:[h,{children:x,tabIndex:-1,id:re,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;N(e),xn(c,t,e.nativeEvent)}}},s]});if(g)return S;let C=d&&!_?void 0:c.context.labelsRef;return(0,J.jsx)(T,{elementsRef:c.context.listRef,labelsRef:C,children:S})}),On=H.createContext(void 0);function kn(){let e=H.useContext(On);if(e===void 0)throw Error(d(20));return e}var An=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=W(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(On.Provider,{value:n,children:(0,J.jsx)(de,{ref:t,...r})}):null}),jn=H.forwardRef(function(e,t){let n=W(),r=kn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=vn(),{element:f,positioning:m,open:h,mounted:g}=me(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??Me,lazyFlip:!0},state:{empty:d}});return p(h&&i,a===`touch`,o,s),R(()=>{n.set(`popupSide`,m.side)},[n,m.side]),(0,J.jsxs)(mn.Provider,{value:m,children:[g&&i&&(0,J.jsx)(lt,{inert:le(!h),cutout:l??c??s}),f]})}),Mn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=W(),l=hn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),_=c.useState(`inputInsidePopup`),v=c.useState(`inputElement`),y=c.useState(`modal`),b=c.useState(`id`),te=vn(),x=s.id??(_?rn(b):void 0);R(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||x),()=>{c.set(`popupElementId`,void 0)}),[c,x]),St({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let ne={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:te,instant:p},re=ee(`div`,e,{state:ne,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:x,role:_?`dialog`:`presentation`,onFocus(e){let t=Fe(e.nativeEvent);f!==`touch`&&(P(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},ft(h),s],stateAttributesMapping:yt}),S=a===void 0?_?e=>e===`touch`?c.context.popupRef.current:v:!1:a,C=o??(_?void 0:!1),w=!_||y;return(0,J.jsx)(g,{store:c.interactions,disabled:!u,modal:w,openInteractionType:f,initialFocus:S,returnFocus:C,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(H.Fragment,{children:[re,w&&(0,J.jsx)(gn,{ref:c.context.endDismissRef})]})})}),$=H.createContext(void 0),Nn=H.createContext(!1);function Pn(){return H.useContext(Nn)}var Fn=Bt(Ie(),1);function In(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=Be({guess:!0,index:l}),m=W(),h=Pn(),g=en(),{props:_,id:v,selectionMode:y,disabled:b,readOnly:te,isItemEqualToValue:x}=m.useState(`itemRoot`),ne=b||u,re=y!==`none`,S=l??i??p.index,C=S!==-1,w=m.useState(`isActive`,S),T=m.useState(`isSelected`,c),ie=H.useRef(null),E=v!=null&&C?`${v}-${S}`:void 0,ae=!!T&&re;R(()=>{if(!C||!r&&l==null)return;let e=m.context.listRef.current;return e[S]=ie.current,()=>{delete e[S]}},[C,r,S,l,m]),R(()=>{if(!C||g)return;let e=m.context.valuesRef.current;return e[S]=c,()=>{delete e[S]}},[C,g,S,c,m]),R(()=>{if(!C||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Re(S,c,m.context.valuesRef.current,e,x,t):Ze(c,e,x)&&(t=S),m.set(`selectedIndex`,t)},[C,g,m,S,c,x]);let{getButtonProps:D,buttonRef:oe}=_t({disabled:ne,focusableWhenDisabled:!0,native:d,composite:!0}),O={disabled:ne,selected:ae,highlighted:w};function k(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(Fn.flushSync(t),m.context.requestSubmit()):t()}let se={id:E,role:h?`gridcell`:`option`,"aria-selected":re?ae:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){ne||te||k(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,ne||te||e.button!==0||t||!w||k(e.nativeEvent)}},ce=ee(`div`,t,{ref:[oe,n,p.ref,ie],state:O,props:[_,se,f,D]});return(0,J.jsx)($.Provider,{value:ae,children:ce})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=G(),a=t.value??null,o=xt(i,a,r);return(0,J.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,J.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=o.useState(`hasSelectionChips`),c=H.useRef([]),l=ee(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Ht,{onMouseDown(e){Cn(e,o,o.state.disabled)}},a]});return(0,J.jsx)(X.Provider,{value:c,children:(0,J.jsx)(T,{elementsRef:c,children:l})})}),Bn=H.createContext(void 0);function Vn(){let e=H.useContext(Bn);if(e===void 0)throw Error(d(17));return e}var Hn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...s}=e,c=W(),l=Z(),u=a(),d=c.useState(`disabled`),p=c.useState(`readOnly`),m=c.useState(`selectedValue`),{ref:h,index:g}=Be();function _(e){let t=g,[n,r]=yn(u);return e.key===n?(e.preventDefault(),t=g>0?g-1:void 0):e.key===r?(e.preventDefault(),t=g<l.current.length-1?g+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(g,m.length),N(e),Fn.flushSync(()=>{c.context.setIndices({activeIndex:null,selectedIndex:null,type:Se,event:e.nativeEvent}),c.context.setSelectedValue(m.filter((e,t)=>t!==g),o(M,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(N(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(N(e),Fn.flushSync(()=>{c.setOpen(!0,o(f,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let v=ee(`div`,e,{ref:[t,h],state:{disabled:d,readOnly:p},props:[{tabIndex:-1,"aria-disabled":d||void 0,onKeyDown(e){if(d||p)return;let t=_(e);t===void 0?c.context.inputRef.current?.focus():l.current[t]?.focus()}},s]});return(0,J.jsx)(Bn.Provider,{value:g,children:v})}),Un=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:s,...c}=e,l=W(),u=Vn(),d=l.useState(`disabled`),f=l.useState(`readOnly`),p=l.useState(`selectedValue`),m=l.useState(`isItemEqualToValue`),h=d||i,{buttonRef:g,getButtonProps:_}=_t({native:a,disabled:h||f,focusableWhenDisabled:!0}),v={disabled:h};function y(e){let t=e.nativeEvent,n=o(Et,t),r=l.state.activeIndex;if(r!=null){let e=xt(l.context.valuesRef.current,p[u],m);e!==-1&&r===e&&l.context.setIndices({activeIndex:null,type:Ce(t),event:t})}return l.context.setSelectedValue(p.filter((e,t)=>t!==u),n),l.context.inputRef.current?.focus(),n}return ee(`button`,e,{ref:[t,g],state:v,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){y(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||y(e).isPropagationAllowed||N(e)}},c,_]})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=G(),c=W(),l=Kt(),u=s.length===0?a:null;return ee(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...Ye,...Ge},Kn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:s=!1,style:c,...l}=e,{disabled:u}=vt(),d=W(),f=d.useState(`selectionMode`),p=d.useState(`disabled`),m=d.useState(`readOnly`),h=d.useState(`open`),g=d.useState(`selectedValue`),_=d.useState(`hasSelectionChips`),v=$t(),y=!1;y=f===`none`?v!==``:f===`single`?g!=null:_;let b=u||p||i,{buttonRef:te,getButtonProps:x}=_t({native:a,disabled:b}),{mounted:ne,transitionStatus:re,setMounted:S}=E(y),C={disabled:b,visible:y,open:h,transitionStatus:re};St({open:y,ref:d.context.clearRef,onComplete(){y||S(!1)}});let w=ee(`button`,e,{state:C,ref:[t,te,d.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||m)return;let t=Ce(e);d.context.setInputValue(``,o(qe,e.nativeEvent)),f===`none`?d.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(d.context.setSelectedValue(Array.isArray(g)?[]:null,o(qe,e.nativeEvent)),d.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),d.context.inputRef.current?.focus()}},l,x],stateAttributesMapping:Gn});return s||ne?w:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,J.jsx)(rt,{children:(0,J.jsx)(un,{autoHighlight:e,...t})})}var Yn=Y;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:a,className:o,style:s,ref:c,...l}){let d=At(qn,{clear:r,open:a});return(0,J.jsx)(Q,{className:k(`ui-combobox`,o),style:s,render:(0,J.jsx)(i,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":d.clear,children:(0,J.jsx)(u,{icon:ie,size:L[e]})}),(0,J.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${Ot}`,"aria-label":d.open,children:(0,J.jsx)(u,{icon:Xe,size:L[e]})})]})}),children:(0,J.jsx)(Sn,{ref:Ue(c),className:`ui-field-box__control`,...l})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:a,...o}){let s=Ue(a);return(0,J.jsx)(Q,{className:k(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(i,{size:`large`}),children:(0,J.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(Y,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Sn,{ref:s,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...o})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=At(qn,{remove:e});return(0,J.jsxs)(Hn,{className:k(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${Ot}`,"aria-label":i.remove,children:(0,J.jsx)(u,{icon:ie,size:12})})]})}function $n({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,J.jsxs)(wn,{ref:Ue(i),className:se(e,n),...a,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,J.jsx)(u,{icon:Xe,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:a,foot:o,container:s,className:c,children:l,...d}){let f=At(qn),[p,m]=Pt();return(0,J.jsx)(An,{container:z(s),children:(0,J.jsx)(jn,{ref:m,className:k(`ui-option-positioner`,p),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)(Mn,{className:Ee(c),...d,children:[r!==void 0&&(0,J.jsx)(i,{className:`ui-combobox-search`,leading:(0,J.jsx)(u,{icon:ve}),children:(0,J.jsx)(Sn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Wn,{className:`ui-combobox-empty`,children:a??f.empty}),(0,J.jsx)(Ut,{children:(0,J.jsx)(Dn,{className:`ui-option-list`,children:l})}),o!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:o})]})})})}function tr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(Rn,{className:c(r),...a,children:(0,J.jsx)(A,{icon:e,tag:t,description:n,text:ne(i),label:i})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=ze({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=wt(rr);return(0,J.jsxs)(Jn,{items:e.cities,children:[(0,J.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=wt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=wt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=wt(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,J.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,J.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,J.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,J.jsx)(er,{search:t.byName,empty:t.none,foot:(0,J.jsx)(r,{tone:`plain`,size:`small`,leading:(0,J.jsx)(u,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=wt(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,H.useState)(t.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,J.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)(Qn,{children:e.label},e.value))}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=wt(rr);return(0,J.jsxs)(nt,{children:[(0,J.jsx)(F,{id:`basic`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.typing,note:e.typingNote,of:ir}),(0,J.jsx)(F,{id:`chosen`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.chosen,of:ar}),(0,J.jsx)(F,{id:`disabled`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:or}),(0,J.jsx)(F,{id:`owner`,code:{ja:`import { Plus } from "lucide-react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.inside,note:e.insideNote,of:sr}),(0,J.jsx)(F,{id:`guests`,code:{ja:`import { useState } from "react";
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