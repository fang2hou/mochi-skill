import{t as e}from"./plus-CGRKr0Fn.js";import{$s as t,Aa as n,Ai as r,Ao as i,Ba as a,Bn as o,Bs as s,Cc as c,Dc as l,Do as u,Ec as d,Eo as f,Fa as p,Fi as m,Fn as h,Fo as g,Go as _,Gs as v,Hn as ee,Ia as te,Ic as y,Ii as b,In as x,Jc as S,Jo as C,Ka as w,Ko as T,Ks as E,La as ne,Ln as re,Lo as ie,Mi as D,Mn as O,Mo as ae,Na as k,Nc as oe,Ni as se,Nn as ce,No as le,Oi as ue,Oo as de,Pa as fe,Pi as pe,Pn as me,Ra as A,Ro as he,Rs as ge,So as _e,Tc as ve,To as ye,Ts as be,Un as xe,Uo as Se,Us as Ce,Va as we,Vs as Te,Wa as Ee,Wn as De,Wo as j,Xs as Oe,Zi as ke,Zo as Ae,_c as je,_o as Me,_t as Ne,ac as Pe,ao as Fe,as as Ie,bc as M,bo as Le,cc as Re,cs as ze,ct as Be,dc as Ve,do as He,dt as Ue,ec as We,el as Ge,fi as Ke,fo as qe,fs as Je,ft as Ye,g as Xe,gc as N,go as P,gs as Ze,gt as Qe,h as F,ho as $e,hs as I,ht as et,ic as tt,io as nt,ja as rt,jn as it,jo as at,ki as ot,ko as st,lc as L,lt as ct,mc as lt,mo as ut,mt as dt,nc as ft,nl as pt,ns as mt,oc as ht,os as gt,pc as _t,po as vt,pt as yt,qa as bt,qo as xt,qs as St,rc as Ct,ro as wt,rs as Tt,sa as Et,ss as Dt,st as Ot,tc as R,tl as kt,to as At,uc as jt,ui as Mt,us as Nt,ut as Pt,vo as Ft,vr as It,vs as Lt,vt as Rt,wc as zt,xc as Bt,xo as z,yo as Vt,yt as Ht,za as B,zo as Ut}from"./index-C6A6cMvc.js";var Wt=new Map;function V(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${It(t)}|${JSON.stringify(r)}`,a=Wt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=x(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=x(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=x(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Wt.set(i,s),s}var H=pt(kt(),1),Gt=`⁠`;function U(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=Lt(),n=H.useRef(null);return H.useEffect(()=>{if(!e||ht)return;let r=n.current;if(r==null)return;let i=U(r);if(i==null)return;let a=i.data,o=`${a}${Gt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=z(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return _e(n.current,u)?void 0:u}var Jt=H.createContext(void 0),Yt=H.createContext(void 0),Xt=H.createContext(!1),Zt=H.createContext(``),Qt=H.createContext(!1);function W(){let e=H.useContext(Jt);if(!e)throw Error(Re(22));return e}function G(){let e=H.useContext(Yt);if(!e)throw Error(Re(24));return e}function $t(){return H.useContext(Zt)}function en(){return H.useContext(Xt)}function K(){return H.useContext(Qt)}var tn={...Pt,items:e=>e.items,hasNullItemLabel:(e,t)=>t?O(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ue(t,e,n)):Ue(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>Ut.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends ct{interactions=q(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function q(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function rn(e){return e==null?void 0:`${e}-popup`}function an(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function on(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var sn=V;function cn(e,t,n){let r=e.get(t);if(r!==void 0||n===Ye)return r;for(let[r,i]of e)if(Ue(r,t,n))return i}var J=N();function ln(e){let{id:r,onOpenChangeComplete:a,defaultSelectedValue:o=null,selectedValue:s,onSelectedValueChange:u,defaultInputValue:m,inputValue:h,open:g,defaultOpen:_=!1,selectionMode:v,name:y,form:b,disabled:S=!1,readOnly:C=!1,required:w=!1,inputRef:T,grid:E=!1,items:ne,filteredItems:D,filter:O,filterQuery:ae,openOnInputClick:k=!0,autoHighlight:oe=!1,keepHighlight:se=!1,highlightItemOnHover:le=!0,loopFocus:ue=!0,itemToStringLabel:pe,itemToStringValue:me,isItemEqualToValue:A=Ye,virtualized:ge=!1,inline:_e=!1,fillInputOnItemPress:be=!0,modal:xe=!1,limit:Ce=-1,autoComplete:Te=`list`,formAutoComplete:Ee,locale:j,submitOnItemClick:Oe=!1}=e,{clearErrors:ke}=n(),{setDirty:Ae,validityData:je,setFilled:Me,name:Ne,disabled:Pe,setTouched:Fe,setFocused:M,validationMode:ze,validation:He,setValidityData:Ge}=we(),Ke=$e(),qe=te({id:r}),Xe=sn({locale:j}),N=Array.isArray(ne)?null:ne;if(N&&typeof N.label!=`function`)throw Error(Re(100));let P=N?N.data:ne,F=N?.value,tt=F?void 0:P,nt=H.useMemo(()=>{if(!D||!F)return;let e=it(D),t=e.map(F),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return cn(n,r,i)}}},[D,F]),ot=H.useMemo(()=>N?e=>N.label(e,A,e=>{let t=nt?.findItem(e,A);return t==null?x(e,pe):N.itemLabel(t)}):pe,[N,pe,nt,A]),ct=H.useMemo(()=>N?Object.assign(e=>N.itemLabel(e),{selected:e=>x(e,ot)}):pe,[N,ot,pe]);function ut(e){return x(e,ot)}let[pt,ht]=H.useState(!1),[_t,vt]=H.useState(null),bt=H.useRef(_t),xt=H.useRef([]),St=H.useRef([]),Ct=H.useRef(null),wt=H.useRef(null),Ot=H.useRef(null),kt=H.useRef(null),At=H.useRef(null),Mt=H.useRef(null),Pt=H.useRef(!1),Ft=H.useRef(null),It=H.useRef(null),Lt=H.useRef(null),z=l(()=>({index:-1,query:null})).current,B=H.useRef(null),Ut=H.useRef([]),Wt=H.useRef(null),V=Pe||S,Gt=Ne??y,U=v===`multiple`,Kt=v===`single`,W=h!==void 0||m!==void 0,G=P!==void 0,$t=D!==void 0,en=G||$t,K;K=oe===`always`?`always`:oe?`input-change`:!1;let[q,rn]=fe({controlled:s,default:U?o??c:o,name:`Combobox`,state:`selectedValue`}),ln=H.useMemo(()=>O===null?()=>!0:O===void 0?an(Xe,ct):O,[O,Xe,ct]),un=l(()=>W?m??``:Kt?ut(q):``).current,[Y,dn]=fe({controlled:h,default:un,name:`Combobox`,state:`inputValue`}),fn={id:qe,selectedValue:q,items:tt,inline:_e,selectionMode:v,name:Gt,form:b,disabled:V,readOnly:C,required:w,grid:E,virtualized:ge,openOnInputClick:k,itemToStringLabel:ot,modal:xe,autoHighlight:K,isItemEqualToValue:A,submitOnItemClick:Oe,hasInputValue:W},pn=l(()=>({target:Ct,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=at({open:g,defaultOpen:_,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:a,actionsRef:e.actionsRef},(e,t)=>new nn({...ie(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:zt,id:qe,selectionMode:v,disabled:V,readOnly:C,isItemEqualToValue:A},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:v===`none`,instantType:void 0,adaptiveOrigin:void 0},{...he(),handleUnmount:ve,setInputValue:ve,setSelectedValue:ve,setIndices:ve,handleSelection:ve,forceMount:ve,requestSubmit:ve,listRef:xt,labelsRef:St,popupRef:Ct,emptyRef:Mt,inputRef:wt,startDismissRef:kt,endDismissRef:At,chipsContainerRef:Ft,clearRef:It,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:Lt},tn),pn),hn=ce(P),gn=!Z&&_t!==null?_t:String(Y).trim(),_n=Kt?ut(q):``,vn=Kt&&!pt&&gn!==``&&on(Xe,_n,gn),yn=ae??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!N||N.hasValue(q,A)),Sn=H.useMemo(()=>P?it(P):c,[P]),Cn=H.useMemo(()=>{if(D&&!xn)return D;if(!P)return c;if(hn){let e=P,t=[],n=0;for(let r of e){if(Ce>-1&&n>=Ce)break;let e=Ce>-1?Ce-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;ln(t,bn,ct)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return Ce>-1?Sn.slice(0,Ce):Sn;let e=[];for(let t of Sn){if(Ce>-1&&e.length>=Ce)break;ln(t,bn,ct)&&e.push(t)}return e},[D,xn,P,hn,bn,Ce,ln,ct,Sn]),Q=H.useMemo(()=>{if(nt&&Cn===D)return nt.values;let e=it(Cn);return F?e.map(e=>F(e)):e},[Cn,D,nt,F]);Ht(()=>{_e&&Z&&G&&v!==`none`&&X.set(`selectedIndex`,dt(Q,q,A,U))});let wn=v===`none`?Y:q,Tn=H.useMemo(()=>v===`none`?wn:Array.isArray(q)?q.map(e=>re(e,me)):re(q,me),[wn,me,v,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!W&&!Nn,In=Fn&&!pt,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&Y===_n,zn=de(An),{openMethod:Bn,triggerProps:Vn}=Vt(Z),Hn=jt(()=>Tn);rt(Nn?zn:wt,qe,wn,Hn,!V,y);let Un=jt(()=>{P?St.current=Q.map(ut):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===Je,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:Nt,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,Ze(a,i,{index:n})),o?.(t)}let Gn=jt(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=jt((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Pt.current=n.reason===Tt,n.reason===`input-change`){Z&&_t!==null&&vt(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&ht(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=Ct.current;for(let t of Ve(n.firstElementChild??n)){if(!lt(t)||(e?!R(e,t):t.getAttribute(`role`)===`dialog`))break;if(Et(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=jt(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===_t||Y===_n);!e&&(t||Y===``||Rn)&&ht(!1),vt(null),t&&Kn(``,I(Tt))}),Jn=jt((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Mt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&_t!==null&&qn(n.reason===mt),!t&&pt&&(Kt?($||vt(gn),gn===``&&ht(!1)):U&&($||vt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,I(Tt,n.event,void 0,{isItemPress:n.reason===gt})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Fe(!0),M(!1),ze===`onBlur`))){let e=v===`none`?Y:q;He.commit(e)}}),Yn=jt((e,t)=>{u?.(e,t),t.isCanceled||(rn(e),(v===`none`&&Ct.current&&be||Kt&&!X.state.inputInsidePopup)&&Kn(ut(e),I(t.reason,t.event)))}),Xn=jt((e,t)=>{let n=ft(e),r=Lt.current??e;Lt.current=null;let i=I(gt,r),a=We(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(U){let e=Array.isArray(q)?q:[],n=Rt(e,t,A),r=n?Qe(e,t,A):[...e,t];if(Yn(r,i),i.isCanceled||!(wt.current&&wt.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,I(Tt,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=jt(()=>{let e=Ot.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=jt(()=>{if(ht(!1),vt(null),Gn(v===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!Pt.current){let e=Kt&&!X.state.inputInsidePopup?ut(q):``;wt.current&&wt.current.value!==e&&Kn(e,I(e===``?Tt:Nt))}}),$n=H.useMemo(()=>$&&On?{current:We(On,`[role="dialog"]`)}:Ct,[$,On]);L(()=>{pn.target=$n},[pn,$n]),L(function(){let e=bt.current!==null&&_t===null;if(bt.current=_t,Z&&(!e||!G)||(Z||(Wt.current=null),v===`none`))return;let t=G?Q:Ut.current;Gn({selectedIndex:dt(t,q,A,U)})},[Z,_t,q,v,U,G,Q,A,Gn]),L(()=>{P&&(Ut.current=Q,xt.current.length=Q.length)},[P,Q]),L(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=jt(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=en?Q:Ut.current,n=B.current;if(n){let r=Z||$||X.state.positionerElement?.hidden===!1;if(n.hasQuery){let n=wt.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!n||t(n.ownerDocument)!==n)?B.current=null:r&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(Y).trim()===``&&(B.current=null,r)){let e=n.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||wt.current&&wt.current.value.trim()!==``)return;let t=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(t)?t.length>0:X.state.selectionMode!==`none`&&t!=null){let e=en?Q:Ut.current,i=yt(e,n.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?dt(e,t,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let r=X.state.activeIndex;if(r==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,Nt);return}let i=e[r],a=z.value,o=Ue(i,a,A);if(z.query!==null&&a!==void 0&&z.index===r&&!o){let e=yt(Q,a,A);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}r>=e.length?(Wn(void 0,-1,Nt),X.set(`activeIndex`,null)):z.index===r&&o||Wn(i,r,Nt)});L(er,[En,K,er,z,Ln,en,Q,$,Z,$n,X,Y]),L(()=>{Me(v===`none`?String(Y)!==``:U?Array.isArray(q)&&q.length>0:q!=null)},[Me,v,Y,q,U]),H.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&ht(!0)}function nr(){Z&&_t!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,I(Nt)))}function ar(){v!==`none`&&(ke(Gt),Ae(et(q,je.initialValue,A)),He.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){v===`none`&&(ke(Gt),Ae(Y!==je.initialValue),He.change(Y))}Le(gn,tr),Le(Z,nr),Le(q,ar),Le(_n,or),Le(P,or),Le(Y,sr);let cr=E?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=C?`none`:Te),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,Te,C]),pr=st(X.interactions,{enabled:!V&&k,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:Ie}),mr=Se(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=ft(e);return!R(An,t)&&!R(It.current,t)&&!R(Ft.current,t)&&!R(Mn,t)}}),hr=De(X.interactions,{enabled:!V,id:qe,listRef:xt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:ue,allowEscape:ue&&!K,focusItemOnOpen:pt||v===`none`&&!K?!1:`auto`,focusItemOnHover:le,resetOnPointerLeave:!se,orientation:E?`horizontal`:void 0,rtl:Ke===`rtl`,disabledIndices:c,grid:E?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(U?!et(q,r,A):Ue(q,r,A)))||Gn({activeIndex:e,type:n&&!t?Dt:ee(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>Bt(hr.reference,{onKeyDown(e){E&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,E,X]),_r=H.useMemo(()=>Bt(i,mr.floating),[mr.floating]),vr=H.useMemo(()=>Bt(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:zt,id:qe,selectionMode:v,disabled:V,readOnly:C,isItemEqualToValue:A}},[hr.item,qe,v,V,C,A]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Ht(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};L(()=>{X.update({...xr,inputOwnsFormValue:v===`none`&&(_e||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=d(T,He.inputRef,Ot),Cr=H.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:re(wn,me),[wn,me]),Tr=U&&Array.isArray(q)&&q.length>0,Er=!U&&!(v===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=re(e,me);return(0,J.jsx)(`input`,{type:`hidden`,form:b,name:Gt,value:t,disabled:V},t)}),[U,q,b,Gt,me,V]),kr=(0,J.jsxs)(H.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...He.getValidationProps(V,{onFocus(){Nn?An?.focus():(wt.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||C)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=I(Nt,e.nativeEvent),i=()=>Ut.current.findIndex(e=>re(e,me).toLowerCase()===n||ut(e).toLowerCase()===n);function a(){if(v===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=St.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),P&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:qe&&Dr==null?`${qe}-hidden-input`:void 0,form:b,name:Dr,type:Be(Ge!==ve,Gt,Ee,w,T),autoComplete:Ee,disabled:V,required:w&&!Tr,readOnly:C,value:wr,ref:Sr,style:Dr?ye:f,onInvalid:p,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:V,children:kr})})})})})}function un(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(ln,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function Y(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?me(a,o,i):h(a,o,i)),(0,J.jsx)(H.Fragment,{children:d})}var dn=`data-popup-side`,fn=`data-list-empty`,pn={...E,...bt,popupSide:e=>e?{[dn]:e}:null,listEmpty:e=>e?{[fn]:``}:null},X=H.createContext(void 0);function Z(){return H.useContext(X)}var mn=H.createContext(void 0);function hn(e){let t=H.useContext(mn);if(t===void 0&&!e)throw Error(Re(21));return t}var gn=H.forwardRef(function(e,t){let n=W(),{buttonRef:r,getButtonProps:i}=Te({native:!1}),a=d(t,r);function o(e){n.setOpen(!1,I(C,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:ye})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return G().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:o,style:s,...c}=e,{state:l,disabled:d,setTouched:f,validationMode:p,validation:m}=we(),{labelId:h}=ne(),g=Z(),_=!!hn(!0),v=W(),te=$t(),y=$e(),b=v.useState(`required`),x=K(),S=v.useState(`readOnly`),C=v.useState(`name`),T=v.useState(`form`),E=v.useState(`selectionMode`),re=v.useState(`autoHighlight`),ie=v.useState(`inputProps`),D=v.useState(`triggerProps`,!0),O=v.useState(`open`),ae=v.useState(`mounted`),k=v.useState(`selectedValue`),oe=v.useState(`id`),se=v.useState(`inline`),ce=v.useState(`modal`),le=!!re,ue=_n(v),de=d||x||i,fe=vn(),pe=A(de,v.context.inputRef),me=_||se,he=!me||ce,ge=u(o??(me?void 0:oe)),_e=_?w:l,[ve,ye]=H.useState(null),be=H.useRef(!1),xe=H.useRef(null);L(()=>{O||(xe.current=null)},[O]);let Se=E===`none`&&!_,Ce=jt(e=>{let t=_||v.state.inline;t&&!v.state.hasInputValue&&v.context.setInputValue(``,I(Nt)),v.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Se})}),Te=_?c:m.getValidationProps(de,c);function Ee(e){v.context.setIndices({activeIndex:null,selectedIndex:null,type:ee(e),event:e})}let De={..._e,open:O,disabled:de,readOnly:S,popupSide:ue,listEmpty:fe},Oe=M(`input`,e,{state:De,ref:[t,v.context.inputRef,Ce],props:[ie,D,{value:ve??te,"aria-readonly":S||void 0,"aria-required":b||void 0,"aria-labelledby":h,disabled:de,readOnly:S,required:E===`none`?b:void 0,form:T,...Se&&C&&{name:C},id:ge,onFocus(){if(pe(!0),!se)return;let e=xe.current;xe.current=null,e!=null&&Object.hasOwn(v.context.valuesRef.current,e)&&v.context.setIndices({activeIndex:e})},onBlur(){f(!0),pe(!1);let e=v.state.activeIndex;if(se&&e!==null&&re!==`always`&&(xe.current=e,v.context.setIndices({activeIndex:null})),p===`onBlur`){let e=E===`none`?te:k;m.commit(e)}},onCompositionStart(e){Pe||(be.current=!0,ye(e.currentTarget.value))},onCompositionEnd(e){be.current=!1;let t=e.currentTarget.value;ye(null),v.context.setInputValue(t,I(mt,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=be.current||!r;function a(e){!S&&!de&&e&&i&&(v.setOpen(!0,I(mt,t)),le||Ee(t))}if(be.current){let n=e.currentTarget.value;ye(n),n===``&&!v.state.openOnInputClick&&!v.state.inputInsidePopup&&v.setOpen(!1,I(Tt,t));let r=n.trim(),i=le&&r!==``;a(r),O&&v.state.activeIndex!==null&&!i&&Ee(t);return}let o=I(mt,t);if(v.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=I(Tt,t);s&&!v.state.inputInsidePopup&&(E===`single`&&v.context.setSelectedValue(null,c),v.state.openOnInputClick||v.setOpen(!1,c)),a(e.currentTarget.value.trim()),O&&v.state.activeIndex!==null&&!le&&Ee(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(de||S){S&&e.key===`Enter`&&O&&v.state.activeIndex!==null&&j(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=y===`rtl`;if(e.key===`Home`){j(e);let n=tt&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){j(e);let i=tt&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!ae&&e.key===`Escape`){let t=E===`multiple`&&Array.isArray(k)?k.length===0:k===null,n=I(Ae,e.nativeEvent),r=E===`multiple`?[]:null;v.context.setInputValue(``,n),v.context.setSelectedValue(r,n),t||v.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(k)&&k.length>0){let t=g.current.length,n=t>0?t-1:k.length-1,r=k.filter((e,t)=>t!==n);Ee(e.nativeEvent),v.context.setSelectedValue(r,I(Nt,e.nativeEvent))}else if(g&&e.key===yn(y)[0]&&(t.selectionStart??0)===0&&k.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&O&&t.value===``)j(e),v.state.activeIndex!==null&&xn(v,v.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&O){let t=v.state.activeIndex,n=e.nativeEvent;if(t===null){if(se)return;v.setOpen(!1,I(Nt,n));return}j(e),xn(v,t,n)}}}},Te],stateAttributesMapping:pn}),ke=_?(0,J.jsx)(a.Provider,{value:B,children:Oe}):Oe;return(0,J.jsxs)(H.Fragment,{children:[O&&he&&(0,J.jsx)(gn,{ref:v.context.startDismissRef}),ke]})});function Cn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=ft(e.nativeEvent),a=_t(i)?i:null;a&&!R(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||Ce(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,I(Ie,e.nativeEvent))))}var Q=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=we(),s=W(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=_n(s),m=l,h=vn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return M(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Cn(e,s,m,e=>R(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:pn})}),wn=H.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:s,style:c,...l}=e,{state:u,disabled:d,setTouched:f,validationMode:p,validation:m}=we(),{labelId:h}=ne(),g=W(),v=g.useState(`selectionMode`),ee=K(),y=g.useState(`readOnly`),b=g.useState(`required`),x=g.useState(`positionerElement`),S=g.useState(`listElement`),C=g.useState(`popupElementId`),w=g.useState(`triggerProps`,!0),T=g.useState(`inputInsidePopup`),E=g.useState(`id`),re=g.useState(`labelId`),ie=g.useState(`open`),D=g.useState(`selectedValue`),O=g.useState(`activeIndex`),ae=g.useState(`selectedIndex`),k=g.useState(`hasSelectedValue`),oe=$t(),se=Lt(),ce=d||ee||a,le=vn(),ue=_n(g),de=H.useRef(null),fe=A(ce,de);te({id:T?s:void 0});let pe=T?s??E:s,me=Ot(h,re),he;ie&&T?he=C??rn(E):ie&&(he=S?.id);let ge=H.useRef(``);function _e(e){ge.current=e.pointerType}let{reference:ve}=xe(g.interactions,{enabled:!ie&&!y&&!ee&&v===`single`,listRef:g.context.labelsRef,activeIndex:O,selectedIndex:ae,onMatch(e){let t=g.context.valuesRef.current[e];t!==void 0&&g.context.setSelectedValue(t,I(Nt))}}),{reference:ye}=st(g.interactions,{enabled:!ee,event:`mousedown`,stickIfOpen:!1}),{buttonRef:be,getButtonProps:Se}=Te({native:i,disabled:ce}),Ce={...u,readOnly:y,open:ie,disabled:ce,popupSide:ue,listEmpty:le,placeholder:v!==`none`&&!k},Ee=g.useStateSetter(`triggerElement`);return M(`button`,e,{ref:[t,be,de,Ee],state:Ce,props:[w,ye,ve,{id:pe,tabIndex:T?0:-1,role:T?`combobox`:void 0,"aria-expanded":ie,"aria-haspopup":T?`dialog`:`listbox`,"aria-controls":he,"aria-required":T&&b||void 0,"aria-readonly":T&&y||void 0,"aria-labelledby":me,onPointerDown:_e,onPointerEnter:_e,onFocus(){fe(!0),ce||se.start(0,g.context.forceMount)},onBlur(e){if(!R(x,e.relatedTarget)&&(f(!0),fe(!1),p===`onBlur`)){let e=v===`none`?oe:D;m.commit(e)}},onMouseDown(e){if(ce||(T||g.interactions.set(`anchorElement`,e.currentTarget),g.context.forceMount(),ge.current!==`touch`&&(g.context.inputRef.current?.focus(),T||e.preventDefault()),ie))return;let t=Ct(e.currentTarget);function n(e){let t=g.state.triggerElement;if(!t)return;let n=ft(e),r=g.state.positionerElement,i=g.state.listElement;R(t,n)||R(r,n)||R(i,n)||o(e,t)||g.setOpen(!1,I(_,e))}T&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(j(e),g.setOpen(!0,I(ze,e.nativeEvent)),g.context.inputRef.current?.focus())}},m.getValidationProps(ce,l),Se],stateAttributesMapping:pn})}),Tn=H.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=G(),r=H.useContext(Tn)||n;return(0,J.jsx)(H.Fragment,{children:r.map(t)})}var Dn=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=W(),l=!!hn(!0),{filteredItems:u,hasItems:d}=G(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,ee=u.length===0,te=c.useStateSetter(`positionerElement`),y=c.useStateSetter(`listElement`),b=H.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(En,{children:o}):o,[o]),x={empty:ee},S=c.useState(`defaultPopupId`),C=M(`div`,e,{state:x,ref:[t,y,l?null:te],props:[h,{children:b,tabIndex:-1,id:S,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;j(e),xn(c,t,e.nativeEvent)}}},s]});if(g)return C;let w=d&&!_?void 0:c.context.labelsRef;return(0,J.jsx)(k,{elementsRef:c.context.listRef,labelsRef:w,children:C})}),On=H.createContext(void 0);function kn(){let e=H.useContext(On);if(e===void 0)throw Error(Re(20));return e}var An=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=W(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(On.Provider,{value:n,children:(0,J.jsx)(Ft,{ref:t,...r})}):null}),jn=H.forwardRef(function(e,t){let n=W(),r=kn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=vn(),{element:f,positioning:p,open:m,mounted:h}=vt(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??g,lazyFlip:!0},state:{empty:d}});return qe(m&&i,a===`touch`,o,s),L(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(mn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(P,{inert:Me(!m),cutout:l??c??s}),f]})}),Mn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=W(),l=hn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),g=c.useState(`inputInsidePopup`),_=c.useState(`inputElement`),ee=c.useState(`modal`),te=c.useState(`id`),y=vn(),b=s.id??(g?rn(te):void 0);L(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||b),()=>{c.set(`popupElementId`,void 0)}),[c,b]),ae({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let x={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:y,instant:p},S=M(`div`,e,{state:x,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:b,role:g?`dialog`:`presentation`,onFocus(e){let t=ft(e.nativeEvent);f!==`touch`&&(R(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},ut(h),s],stateAttributesMapping:v}),C=a===void 0?g?e=>e===`touch`?c.context.popupRef.current:_:!1:a,w=o??(g?void 0:!1),T=!g||ee;return(0,J.jsx)(He,{store:c.interactions,disabled:!u,modal:T,openInteractionType:f,initialFocus:C,returnFocus:w,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(H.Fragment,{children:[S,T&&(0,J.jsx)(gn,{ref:c.context.endDismissRef})]})})}),$=H.createContext(void 0),Nn=H.createContext(!1);function Pn(){return H.useContext(Nn)}var Fn=pt(Ge(),1);function In(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=Ee({guess:!0,index:l}),m=W(),h=Pn(),g=en(),{props:_,id:v,selectionMode:ee,disabled:te,readOnly:y,isItemEqualToValue:b}=m.useState(`itemRoot`),x=te||u,S=ee!==`none`,C=l??i??p.index,w=C!==-1,T=m.useState(`isActive`,C),E=m.useState(`isSelected`,c),ne=H.useRef(null),re=v!=null&&w?`${v}-${C}`:void 0,ie=!!E&&S;L(()=>{if(!w||!r&&l==null)return;let e=m.context.listRef.current;return e[C]=ne.current,()=>{delete e[C]}},[w,r,C,l,m]),L(()=>{if(!w||g)return;let e=m.context.valuesRef.current;return e[C]=c,()=>{delete e[C]}},[w,g,C,c,m]),L(()=>{if(!w||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Ne(C,c,m.context.valuesRef.current,e,b,t):Ue(c,e,b)&&(t=C),m.set(`selectedIndex`,t)},[w,g,m,C,c,b]);let{getButtonProps:D,buttonRef:O}=Te({disabled:x,focusableWhenDisabled:!0,native:d,composite:!0}),ae={disabled:x,selected:ie,highlighted:T};function k(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(Fn.flushSync(t),m.context.requestSubmit()):t()}let oe={id:re,role:h?`gridcell`:`option`,"aria-selected":S?ie:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){x||y||k(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,x||y||e.button!==0||t||!T||k(e.nativeEvent)}},se=M(`div`,t,{ref:[O,n,p.ref,ne],state:ae,props:[_,oe,f,D]});return(0,J.jsx)($.Provider,{value:ie,children:se})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=G(),a=t.value??null,o=yt(i,a,r);return(0,J.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,J.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=o.useState(`hasSelectionChips`),c=H.useRef([]),l=M(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:zt,{onMouseDown(e){Cn(e,o,o.state.disabled)}},a]});return(0,J.jsx)(X.Provider,{value:c,children:(0,J.jsx)(k,{elementsRef:c,children:l})})}),Bn=H.createContext(void 0);function Vn(){let e=H.useContext(Bn);if(e===void 0)throw Error(Re(17));return e}var Hn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=Z(),c=$e(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=Ee();function m(e){let t=p,[n,r]=yn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(p,d.length),j(e),Fn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Dt,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),I(Nt,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(j(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(j(e),Fn.flushSync(()=>{o.setOpen(!0,I(ze,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=M(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Bn.Provider,{value:p,children:h})}),Un=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=W(),l=Vn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=Te({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function v(e){let t=e.nativeEvent,n=I(T,t),r=c.state.activeIndex;if(r!=null){let e=yt(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:ee(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return M(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){v(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||v(e).isPropagationAllowed||j(e)}},s,g]})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=G(),c=W(),l=Kt(),u=s.length===0?a:null;return M(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...Oe,...St},Kn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=we(),u=W(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),h=u.useState(`selectedValue`),g=u.useState(`hasSelectionChips`),_=$t(),v=!1;v=d===`none`?_!==``:d===`single`?h!=null:g;let te=l||f||i,{buttonRef:y,getButtonProps:b}=Te({native:a,disabled:te}),{mounted:x,transitionStatus:S,setMounted:C}=le(v),w={disabled:te,visible:v,open:m,transitionStatus:S};ae({open:v,ref:u.context.clearRef,onComplete(){v||C(!1)}});let T=M(`button`,e,{state:w,ref:[t,y,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(te||p)return;let t=ee(e);u.context.setInputValue(``,I(xt,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(h)?[]:null,I(xt,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,b],stateAttributesMapping:Gn});return o||x?T:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,J.jsx)(At,{children:(0,J.jsx)(un,{autoHighlight:e,...t})})}var Yn=Y;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:a,style:o,ref:c,...l}){let u=ke(qn,{clear:r,open:i});return(0,J.jsx)(Q,{className:je(`ui-combobox`,a),style:o,render:(0,J.jsx)(ue,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,J.jsx)(be,{icon:oe,size:ot[e]})}),(0,J.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${s}`,"aria-label":u.open,children:(0,J.jsx)(be,{icon:S,size:ot[e]})})]})}),children:(0,J.jsx)(Sn,{ref:Fe(c),className:`ui-field-box__control`,...l})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=Fe(i);return(0,J.jsx)(Q,{className:je(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(ue,{size:`large`}),children:(0,J.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(Y,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Sn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=ke(qn,{remove:e});return(0,J.jsxs)(Hn,{className:je(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${s}`,"aria-label":i.remove,children:(0,J.jsx)(be,{icon:oe,size:12})})]})}function $n({size:e=`regular`,leading:t,className:n,children:i,ref:a,...o}){return(0,J.jsxs)(wn,{ref:Fe(a),className:r(e,n),...o,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:i}),(0,J.jsx)(be,{icon:S,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:s,children:c,...l}){let u=ke(qn),[d,f]=wt();return(0,J.jsx)(An,{container:nt(o),children:(0,J.jsx)(jn,{ref:f,className:je(`ui-option-positioner`,d),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)(Mn,{className:m(s),...l,children:[r!==void 0&&(0,J.jsx)(ue,{className:`ui-combobox-search`,leading:(0,J.jsx)(be,{icon:y}),children:(0,J.jsx)(Sn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Wn,{className:`ui-combobox-empty`,children:i??u.empty}),(0,J.jsx)(se,{children:(0,J.jsx)(Dn,{className:`ui-option-list`,children:c})}),a!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function tr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(Rn,{className:pe(r),...a,children:(0,J.jsx)(D,{icon:e,tag:t,description:n,text:b(i),label:i})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=Mt({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=Ke(rr);return(0,J.jsxs)(Jn,{items:e.cities,children:[(0,J.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=Ke(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=Ke(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=Ke(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,J.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,J.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,J.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,J.jsx)(er,{search:t.byName,empty:t.none,foot:(0,J.jsx)(ge,{tone:`plain`,size:`small`,leading:(0,J.jsx)(be,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=Ke(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,H.useState)(t.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,J.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)(Qn,{children:e.label},e.value))}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=Ke(rr);return(0,J.jsxs)(Xe,{children:[(0,J.jsx)(F,{id:`basic`,code:{ja:`import {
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