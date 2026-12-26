import{t as e}from"./plus-BjoVxGRa.js";import{$a as t,$o as n,Ac as r,Ai as i,Ao as a,Bc as o,Bi as s,Cs as c,Dc as l,Do as u,Ec as d,Es as f,Fn as p,Fo as m,Gn as h,Go as g,Hc as _,Hi as v,Ho as y,Ic as ee,In as te,Io as b,Jo as x,Ka as ne,Ko as S,Lc as C,Ln as w,Lo as T,Mc as re,Mi as ie,Mn as ae,Mo as E,Ms as oe,Nc as D,Nn as se,No as O,Oo as ce,Os as le,Pn as ue,Po as k,Ps as de,Qa as fe,Ri as pe,Rn as me,Ro as he,Sc as ge,Sl as _e,Ss as ve,Tc as A,Uc as ye,Un as be,Uo as xe,Vc as j,Vi as Se,Vn as Ce,Vo as we,Vs as M,Wn as N,Wo as Te,Xa as Ee,Ya as De,Yc as Oe,Yo as ke,Za as Ae,Zo as je,_c as P,_o as Me,_t as Ne,ac as Pe,ai as Fe,as as Ie,bc as Le,bl as Re,bo as ze,cc as Be,co as Ve,cs as He,ct as Ue,da as We,dt as Ge,ec as Ke,el as qe,eo as Je,es as Ye,fc as Xe,ft as Ze,g as Qe,gc as $e,gt as et,h as tt,hc as nt,ht as rt,ji as it,jo as at,js as F,kc as ot,ko as I,lc as L,lo as st,ls as ct,lt,ml as ut,mt as dt,nc as ft,no as pt,oo as mt,os as R,ps as ht,pt as gt,qa as _t,qo as vt,rc as yt,ro as bt,sc as xt,si as St,ss as Ct,st as wt,to as Tt,ts as Et,us as Dt,ut as Ot,vc as kt,vs as At,vt as jt,wc as Mt,ws as Nt,xa as Pt,xc as Ft,xl as It,xo as Lt,xs as Rt,yc as zt,yo as z,yr as B,ys as Bt,yt as Vt,zc as Ht,zi as Ut}from"./index-BUsSEMs5.js";var Wt=new Map;function V(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${B(t)}|${JSON.stringify(r)}`,a=Wt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=w(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=w(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=w(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Wt.set(i,s),s}var H=_e(It(),1),Gt=`⁠`;function U(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=de(),n=H.useRef(null);return H.useEffect(()=>{if(!e||ge)return;let r=n.current;if(r==null)return;let i=U(r);if(i==null)return;let a=i.data,o=`${a}${Gt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=T(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return he(n.current,u)?void 0:u}var Jt=H.createContext(void 0),Yt=H.createContext(void 0),Xt=H.createContext(!1),Zt=H.createContext(``),Qt=H.createContext(!1);function W(){let e=H.useContext(Jt);if(!e)throw Error(Mt(22));return e}function G(){let e=H.useContext(Yt);if(!e)throw Error(Mt(24));return e}function $t(){return H.useContext(Zt)}function en(){return H.useContext(Xt)}function K(){return H.useContext(Qt)}var tn={...Ot,items:e=>e.items,hasNullItemLabel:(e,t)=>t?se(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ge(t,e,n)):Ge(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>Et.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends lt{interactions=q(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function q(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function rn(e){return e==null?void 0:`${e}-popup`}function an(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function on(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var sn=V;function cn(e,t,n){let r=e.get(t);if(r!==void 0||n===Ze)return r;for(let[r,i]of e)if(Ge(r,t,n))return i}var J=re();function ln(e){let{id:t,onOpenChangeComplete:i,defaultSelectedValue:a=null,selectedValue:s,onSelectedValueChange:u,defaultInputValue:p,inputValue:v,open:ee,defaultOpen:te=!1,selectionMode:x,name:T,form:re,disabled:ie=!1,readOnly:E=!1,required:D=!1,inputRef:se,grid:O=!1,items:ce,filteredItems:k,filter:de,filterQuery:pe,openOnInputClick:he=!0,autoHighlight:ge=!1,keepHighlight:_e=!1,highlightItemOnHover:xe=!0,loopFocus:Se=!0,itemToStringLabel:Ce,itemToStringValue:M,isItemEqualToValue:N=Ze,virtualized:De=!1,inline:Oe=!1,fillInputOnItemPress:ke=!0,modal:je=!1,limit:Me=-1,autoComplete:Ne=`list`,formAutoComplete:Pe,locale:Fe,submitOnItemClick:Le=!1}=e,{clearErrors:Re}=ne(),{setDirty:ze,validityData:Be,setFilled:Ve,name:He,disabled:We,setTouched:Ke,setFocused:qe,validationMode:Je,validation:Xe,setValidityData:Qe}=bt(),tt=at(),it=fe({id:t}),ot=sn({locale:Fe}),I=Array.isArray(ce)?null:ce;if(I&&typeof I.label!=`function`)throw Error(Mt(100));let L=I?I.data:ce,st=I?.value,ct=st?void 0:L,lt=H.useMemo(()=>{if(!k||!st)return;let e=ae(k),t=e.map(st),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return cn(n,r,i)}}},[k,st]),ut=H.useMemo(()=>I?e=>I.label(e,N,e=>{let t=lt?.findItem(e,N);return t==null?w(e,Ce):I.itemLabel(t)}):Ce,[I,Ce,lt,N]),ft=H.useMemo(()=>I?Object.assign(e=>I.itemLabel(e),{selected:e=>w(e,ut)}):Ce,[I,ut,Ce]);function pt(e){return w(e,ut)}let[mt,R]=H.useState(!1),[ht,yt]=H.useState(null),xt=H.useRef(ht),St=H.useRef([]),Ct=H.useRef([]),wt=H.useRef(null),Tt=H.useRef(null),Et=H.useRef(null),Dt=H.useRef(null),Ot=H.useRef(null),Nt=H.useRef(null),Ft=H.useRef(!1),It=H.useRef(null),Lt=H.useRef(null),zt=H.useRef(null),z=ye(()=>({index:-1,query:null})).current,B=H.useRef(null),Ut=H.useRef([]),Wt=H.useRef(null),V=We||ie,Gt=He??T,U=x===`multiple`,Kt=x===`single`,W=v!==void 0||p!==void 0,G=L!==void 0,$t=k!==void 0,en=G||$t,K;K=ge===`always`?`always`:ge?`input-change`:!1;let[q,rn]=Ee({controlled:s,default:U?a??Ht:a,name:`Combobox`,state:`selectedValue`}),ln=H.useMemo(()=>de===null?()=>!0:de===void 0?an(ot,ft):de,[de,ot,ft]),un=ye(()=>W?p??``:Kt?pt(q):``).current,[Y,dn]=Ee({controlled:v,default:un,name:`Combobox`,state:`inputValue`}),fn={id:it,selectedValue:q,items:ct,inline:Oe,selectionMode:x,name:Gt,form:re,disabled:V,readOnly:E,required:D,grid:O,virtualized:De,openOnInputClick:he,itemToStringLabel:ut,modal:je,autoHighlight:K,isItemEqualToValue:N,submitOnItemClick:Le,hasInputValue:W},pn=ye(()=>({target:wt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=vt({open:ee,defaultOpen:te,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:i,actionsRef:e.actionsRef},(e,t)=>new nn({...n(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:o,id:it,selectionMode:x,disabled:V,readOnly:E,isItemEqualToValue:N},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:x===`none`,instantType:void 0,adaptiveOrigin:void 0},{...Ye(),handleUnmount:j,setInputValue:j,setSelectedValue:j,setIndices:j,handleSelection:j,forceMount:j,requestSubmit:j,listRef:St,labelsRef:Ct,popupRef:wt,emptyRef:Nt,inputRef:Tt,startDismissRef:Dt,endDismissRef:Ot,chipsContainerRef:It,clearRef:Lt,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:zt},tn),pn),hn=ue(L),gn=!Z&&ht!==null?ht:String(Y).trim(),_n=Kt?pt(q):``,vn=Kt&&!mt&&gn!==``&&on(ot,_n,gn),yn=pe??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!I||I.hasValue(q,N)),Sn=H.useMemo(()=>L?ae(L):Ht,[L]),Cn=H.useMemo(()=>{if(k&&!xn)return k;if(!L)return Ht;if(hn){let e=L,t=[],n=0;for(let r of e){if(Me>-1&&n>=Me)break;let e=Me>-1?Me-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;ln(t,bn,ft)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return Me>-1?Sn.slice(0,Me):Sn;let e=[];for(let t of Sn){if(Me>-1&&e.length>=Me)break;ln(t,bn,ft)&&e.push(t)}return e},[k,xn,L,hn,bn,Me,ln,ft,Sn]),Q=H.useMemo(()=>{if(lt&&Cn===k)return lt.values;let e=ae(Cn);return st?e.map(e=>st(e)):e},[Cn,k,lt,st]);Vt(()=>{Oe&&Z&&G&&x!==`none`&&X.set(`selectedIndex`,dt(Q,q,N,U))});let wn=x===`none`?Y:q,Tn=H.useMemo(()=>x===`none`?wn:Array.isArray(q)?q.map(e=>me(e,M)):me(q,M),[wn,M,x,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!W&&!Nn,In=Fn&&!mt,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&Y===_n,zn=Te(An),{openMethod:Bn,triggerProps:Vn}=m(Z),Hn=d(()=>Tn);_t(Nn?zn:Tt,it,wn,Hn,!V,T);let Un=d(()=>{L?Ct.current=Q.map(pt):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===le,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:f,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,oe(a,i,{index:n})),o?.(t)}let Gn=d(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=d((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Ft.current=n.reason===Bt,n.reason===`input-change`){Z&&ht!==null&&yt(null);let e=n.event,i=e.inputType;if(e.type===`compositionend`||i!=null&&i!==``&&i!==`insertReplacementText`){let e=t.trim()!==``;e&&R(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=wt.current;for(let t of l(n.firstElementChild??n)){if(!r(t)||(e?!P(e,t):t.getAttribute(`role`)===`dialog`))break;if(Pt(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=d(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===ht||Y===_n);!e&&(t||Y===``||Rn)&&R(!1),yt(null),t&&Kn(``,F(Bt))}),Jn=d((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Nt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&ht!==null&&qn(n.reason===At),!t&&mt&&(Kt?($||yt(gn),gn===``&&R(!1)):U&&($||yt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,F(Bt,n.event,void 0,{isItemPress:n.reason===ve})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Ke(!0),qe(!1),Je===`onBlur`))){let e=x===`none`?Y:q;Xe.commit(e)}}),Yn=d((e,t)=>{u?.(e,t),t.isCanceled||(rn(e),(x===`none`&&wt.current&&ke||Kt&&!X.state.inputInsidePopup)&&Kn(pt(e),F(t.reason,t.event)))}),Xn=d((e,t)=>{let n=kt(e),r=zt.current??e;zt.current=null;let i=F(ve,r),a=$e(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(U){let e=Array.isArray(q)?q:[],n=jt(e,t,N),r=n?et(e,t,N):[...e,t];if(Yn(r,i),i.isCanceled||!(Tt.current&&Tt.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,F(Bt,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=d(()=>{let e=Et.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=d(()=>{if(R(!1),yt(null),Gn(x===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!Ft.current){let e=Kt&&!X.state.inputInsidePopup?pt(q):``;Tt.current&&Tt.current.value!==e&&Kn(e,F(e===``?Bt:f))}}),$n=H.useMemo(()=>$&&On?{current:$e(On,`[role="dialog"]`)}:wt,[$,On]);A(()=>{pn.target=$n},[pn,$n]),A(function(){let e=xt.current!==null&&ht===null;if(xt.current=ht,Z&&(!e||!G)||(Z||(Wt.current=null),x===`none`))return;let t=G?Q:Ut.current;Gn({selectedIndex:dt(t,q,N,U)})},[Z,ht,q,x,U,G,Q,N,Gn]),A(()=>{L&&(Ut.current=Q,St.current.length=Q.length)},[L,Q]),A(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=d(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=en?Q:Ut.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=Tt.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||nt(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(Y).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||Tt.current&&Tt.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ut.current,i=gt(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?dt(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,f);return}let r=e[n],i=z.value,a=Ge(r,i,N);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=gt(Q,i,N);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,f),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,f)});A(er,[En,K,er,z,Ln,en,Q,$,Z,$n,X,Y]),A(()=>{Ve(x===`none`?String(Y)!==``:U?Array.isArray(q)&&q.length>0:q!=null)},[Ve,x,Y,q,U]),H.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&R(!0)}function nr(){Z&&ht!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,F(f)))}function ar(){x!==`none`&&(Re(Gt),ze(rt(q,Be.initialValue,N)),Xe.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){x===`none`&&(Re(Gt),ze(Y!==Be.initialValue),Xe.change(Y))}b(gn,tr),b(Z,nr),b(q,ar),b(_n,or),b(L,or),b(Y,sr);let cr=O?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=E?`none`:Ne),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,Ne,E]),pr=g(X.interactions,{enabled:!V&&he,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:Rt}),mr=Ie(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=kt(e);return!P(An,t)&&!P(Lt.current,t)&&!P(It.current,t)&&!P(Mn,t)}}),hr=h(X.interactions,{enabled:!V,id:it,listRef:St,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:Se,allowEscape:Se&&!K,focusItemOnOpen:mt||x===`none`&&!K?!1:`auto`,focusItemOnHover:xe,resetOnPointerLeave:!_e,orientation:O?`horizontal`:void 0,rtl:tt===`rtl`,disabledIndices:Ht,grid:O?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(U?!rt(q,r,N):Ge(q,r,N)))||Gn({activeIndex:e,type:n&&!t?c:be(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>C(hr.reference,{onKeyDown(e){O&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,O,X]),_r=H.useMemo(()=>C(S,mr.floating),[mr.floating]),vr=H.useMemo(()=>C(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:o,id:it,selectionMode:x,disabled:V,readOnly:E,isItemEqualToValue:N}},[hr.item,it,x,V,E,N]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Vt(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};A(()=>{X.update({...xr,inputOwnsFormValue:x===`none`&&(Oe||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=_(se,Xe.inputRef,Et),Cr=H.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:me(wn,M),[wn,M]),Tr=U&&Array.isArray(q)&&q.length>0,Er=!U&&!(x===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=me(e,M);return(0,J.jsx)(`input`,{type:`hidden`,form:re,name:Gt,value:t,disabled:V},t)}),[U,q,re,Gt,M,V]),kr=(0,J.jsxs)(H.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...Xe.getValidationProps(V,{onFocus(){Nn?An?.focus():(Tt.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||E)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=F(f,e.nativeEvent),i=()=>Ut.current.findIndex(e=>me(e,M).toLowerCase()===n||pt(e).toLowerCase()===n);function a(){if(x===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=Ct.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),L&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:it&&Dr==null?`${it}-hidden-input`:void 0,form:re,name:Dr,type:Ue(Qe!==j,Gt,Pe,D,se),autoComplete:Pe,disabled:V,required:D&&!Tr,readOnly:E,value:wr,ref:Sr,style:Dr?we:y,onInvalid:Ae,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:V,children:kr})})})})})}function un(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(ln,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function Y(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?p(a,o,i):te(a,o,i)),(0,J.jsx)(H.Fragment,{children:d})}var dn=`data-popup-side`,fn=`data-list-empty`,pn={...Be,...st,popupSide:e=>e?{[dn]:e}:null,listEmpty:e=>e?{[fn]:``}:null},X=H.createContext(void 0);function Z(){return H.useContext(X)}var mn=H.createContext(void 0);function hn(e){let t=H.useContext(mn);if(t===void 0&&!e)throw Error(Mt(21));return t}var gn=H.forwardRef(function(e,t){let n=W(),{buttonRef:r,getButtonProps:i}=yt({native:!1}),a=_(t,r);function o(e){n.setOpen(!1,F(Dt,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:we})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return G().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=H.forwardRef(function(e,n){let{render:r,className:i,disabled:a=!1,id:o,style:s,...c}=e,{state:l,disabled:u,setTouched:p,validationMode:m,validation:h}=bt(),{labelId:g}=t(),_=Z(),v=!!hn(!0),y=W(),te=$t(),b=at(),x=y.useState(`required`),ne=K(),S=y.useState(`readOnly`),C=y.useState(`name`),w=y.useState(`form`),T=y.useState(`selectionMode`),re=y.useState(`autoHighlight`),ie=y.useState(`inputProps`),ae=y.useState(`triggerProps`,!0),E=y.useState(`open`),oe=y.useState(`mounted`),D=y.useState(`selectedValue`),se=y.useState(`id`),O=y.useState(`inline`),ce=y.useState(`modal`),le=!!re,ue=_n(y),k=u||ne||a,de=vn(),fe=Je(k,y.context.inputRef),pe=v||O,me=!pe||ce,he=xe(o??(pe?void 0:se)),ge=v?Ve:l,[_e,ve]=H.useState(null),ye=H.useRef(!1),j=H.useRef(null);A(()=>{E||(j.current=null)},[E]);let Se=T===`none`&&!v,Ce=d(e=>{let t=v||y.state.inline;t&&!y.state.hasInputValue&&y.context.setInputValue(``,F(f)),y.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Se})}),we=v?c:h.getValidationProps(k,c);function M(e){y.context.setIndices({activeIndex:null,selectedIndex:null,type:be(e),event:e})}let N={...ge,open:E,disabled:k,readOnly:S,popupSide:ue,listEmpty:de},Te=ee(`input`,e,{state:N,ref:[n,y.context.inputRef,Ce],props:[ie,ae,{value:_e??te,"aria-readonly":S||void 0,"aria-required":x||void 0,"aria-labelledby":g,disabled:k,readOnly:S,required:T===`none`?x:void 0,form:w,...Se&&C&&{name:C},id:he,onFocus(){if(fe(!0),!O)return;let e=j.current;j.current=null,e!=null&&Object.hasOwn(y.context.valuesRef.current,e)&&y.context.setIndices({activeIndex:e})},onBlur(){p(!0),fe(!1);let e=y.state.activeIndex;if(O&&e!==null&&re!==`always`&&(j.current=e,y.context.setIndices({activeIndex:null})),m===`onBlur`){let e=T===`none`?te:D;h.commit(e)}},onCompositionStart(e){Ft||(ye.current=!0,ve(e.currentTarget.value))},onCompositionEnd(e){ye.current=!1;let t=e.currentTarget.value;ve(null),y.context.setInputValue(t,F(At,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=ye.current||!r;function a(e){!S&&!k&&e&&i&&(y.setOpen(!0,F(At,t)),le||M(t))}if(ye.current){let n=e.currentTarget.value;ve(n),n===``&&!y.state.openOnInputClick&&!y.state.inputInsidePopup&&y.setOpen(!1,F(Bt,t));let r=n.trim(),i=le&&r!==``;a(r),E&&y.state.activeIndex!==null&&!i&&M(t);return}let o=F(At,t);if(y.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=F(Bt,t);s&&!y.state.inputInsidePopup&&(T===`single`&&y.context.setSelectedValue(null,c),y.state.openOnInputClick||y.setOpen(!1,c)),a(e.currentTarget.value.trim()),E&&y.state.activeIndex!==null&&!le&&M(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(k||S){S&&e.key===`Enter`&&E&&y.state.activeIndex!==null&&R(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=b===`rtl`;if(e.key===`Home`){R(e);let n=Le&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){R(e);let i=Le&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!oe&&e.key===`Escape`){let t=T===`multiple`&&Array.isArray(D)?D.length===0:D===null,n=F(ht,e.nativeEvent),r=T===`multiple`?[]:null;y.context.setInputValue(``,n),y.context.setSelectedValue(r,n),t||y.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(_&&e.key===`Backspace`&&t.value===``&&Array.isArray(D)&&D.length>0){let t=_.current.length,n=t>0?t-1:D.length-1,r=D.filter((e,t)=>t!==n);M(e.nativeEvent),y.context.setSelectedValue(r,F(f,e.nativeEvent))}else if(_&&e.key===yn(b)[0]&&(t.selectionStart??0)===0&&D.length>0&&(e.preventDefault(),_.current[_.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&E&&t.value===``)R(e),y.state.activeIndex!==null&&xn(y,y.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&E){let t=y.state.activeIndex,n=e.nativeEvent;if(t===null){if(O)return;y.setOpen(!1,F(f,n));return}R(e),xn(y,t,n)}}}},we],stateAttributesMapping:pn}),Ee=v?(0,J.jsx)(pt.Provider,{value:Tt,children:Te}):Te;return(0,J.jsxs)(H.Fragment,{children:[E&&me&&(0,J.jsx)(gn,{ref:y.context.startDismissRef}),Ee]})});function Cn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=kt(e.nativeEvent),a=ot(i)?i:null;a&&!P(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||Pe(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,F(Rt,e.nativeEvent))))}var Q=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=bt(),s=W(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=_n(s),m=l,h=vn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return ee(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Cn(e,s,m,e=>P(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:pn})}),wn=H.forwardRef(function(e,n){let{render:r,className:i,nativeButton:a=!0,disabled:o=!1,id:s,style:c,...l}=e,{state:u,disabled:d,setTouched:p,validationMode:m,validation:h}=bt(),{labelId:_}=t(),v=W(),y=v.useState(`selectionMode`),te=K(),b=v.useState(`readOnly`),x=v.useState(`required`),ne=v.useState(`positionerElement`),S=v.useState(`listElement`),C=v.useState(`popupElementId`),w=v.useState(`triggerProps`,!0),T=v.useState(`inputInsidePopup`),re=v.useState(`id`),ie=v.useState(`labelId`),ae=v.useState(`open`),E=v.useState(`selectedValue`),oe=v.useState(`activeIndex`),D=v.useState(`selectedIndex`),se=v.useState(`hasSelectedValue`),O=$t(),ce=de(),le=d||te||o,ue=vn(),k=_n(v),pe=H.useRef(null),me=Je(le,pe);fe({id:T?s:void 0});let he=T?s??re:s,ge=wt(_,ie),_e;ae&&T?_e=C??rn(re):ae&&(_e=S?.id);let ve=H.useRef(``);function A(e){ve.current=e.pointerType}let{reference:ye}=N(v.interactions,{enabled:!ae&&!b&&!te&&y===`single`,listRef:v.context.labelsRef,activeIndex:oe,selectedIndex:D,onMatch(e){let t=v.context.valuesRef.current[e];t!==void 0&&v.context.setSelectedValue(t,F(f))}}),{reference:be}=g(v.interactions,{enabled:!te,event:`mousedown`,stickIfOpen:!1}),{buttonRef:xe,getButtonProps:j}=yt({native:a,disabled:le}),Se={...u,readOnly:b,open:ae,disabled:le,popupSide:k,listEmpty:ue,placeholder:y!==`none`&&!se},we=v.useStateSetter(`triggerElement`);return ee(`button`,e,{ref:[n,xe,pe,we],state:Se,props:[w,be,ye,{id:he,tabIndex:T?0:-1,role:T?`combobox`:void 0,"aria-expanded":ae,"aria-haspopup":T?`dialog`:`listbox`,"aria-controls":_e,"aria-required":T&&x||void 0,"aria-readonly":T&&b||void 0,"aria-labelledby":ge,onPointerDown:A,onPointerEnter:A,onFocus(){me(!0),le||ce.start(0,v.context.forceMount)},onBlur(e){if(!P(ne,e.relatedTarget)&&(p(!0),me(!1),m===`onBlur`)){let e=y===`none`?O:E;h.commit(e)}},onMouseDown(e){if(le||(T||v.interactions.set(`anchorElement`,e.currentTarget),v.context.forceMount(),ve.current!==`touch`&&(v.context.inputRef.current?.focus(),T||e.preventDefault()),ae))return;let t=zt(e.currentTarget);function n(e){let t=v.state.triggerElement;if(!t)return;let n=kt(e),r=v.state.positionerElement,i=v.state.listElement;P(t,n)||P(r,n)||P(i,n)||Ce(e,t)||v.setOpen(!1,F(Ct,e))}T&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(R(e),v.setOpen(!0,F(Nt,e.nativeEvent)),v.context.inputRef.current?.focus())}},h.getValidationProps(le,l),j],stateAttributesMapping:pn})}),Tn=H.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=G(),r=H.useContext(Tn)||n;return(0,J.jsx)(H.Fragment,{children:r.map(t)})}var Dn=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=W(),l=!!hn(!0),{filteredItems:u,hasItems:d}=G(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,y=u.length===0,te=c.useStateSetter(`positionerElement`),b=c.useStateSetter(`listElement`),x=H.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(En,{children:o}):o,[o]),ne={empty:y},S=c.useState(`defaultPopupId`),C=ee(`div`,e,{state:ne,ref:[t,b,l?null:te],props:[h,{children:x,tabIndex:-1,id:S,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;R(e),xn(c,t,e.nativeEvent)}}},s]});if(g)return C;let w=d&&!_?void 0:c.context.labelsRef;return(0,J.jsx)(De,{elementsRef:c.context.listRef,labelsRef:w,children:C})}),On=H.createContext(void 0);function kn(){let e=H.useContext(On);if(e===void 0)throw Error(Mt(20));return e}var An=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=W(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(On.Provider,{value:n,children:(0,J.jsx)(k,{ref:t,...r})}):null}),jn=H.forwardRef(function(e,t){let n=W(),r=kn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=vn(),{element:f,positioning:p,open:m,mounted:h}=I(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??je,lazyFlip:!0},state:{empty:d}});return ce(m&&i,a===`touch`,o,s),A(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(mn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(E,{inert:O(!m),cutout:l??c??s}),f]})}),Mn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:o,finalFocus:s,...c}=e,l=W(),d=hn(),f=l.useState(`mounted`),p=l.useState(`open`),m=l.useState(`openMethod`),h=l.useState(`instantType`),g=l.useState(`popupProps`),_=l.useState(`transitionStatus`),v=l.useState(`inputInsidePopup`),y=l.useState(`inputElement`),te=l.useState(`modal`),b=l.useState(`id`),ne=vn(),S=c.id??(v?rn(b):void 0);A(()=>(l.set(`popupElementId`,l.context.popupRef.current?.id||S),()=>{l.set(`popupElementId`,void 0)}),[l,S]),x({open:p,ref:l.context.popupRef,onComplete(){p&&l.context.onOpenChangeComplete?.(!0)}});let C={open:p,side:d.side,align:d.align,anchorHidden:d.anchorHidden,transitionStatus:_,empty:ne,instant:h},w=ee(`div`,e,{state:C,ref:[t,l.context.popupRef,l.useStateSetter(`popupElement`)],props:[g,{id:S,role:v?`dialog`:`presentation`,onFocus(e){let t=kt(e.nativeEvent);m!==`touch`&&(P(l.state.listElement,t)||t===e.currentTarget)&&l.context.inputRef.current?.focus()}},a(_),c],stateAttributesMapping:xt}),T=o===void 0?v?e=>e===`touch`?l.context.popupRef.current:y:!1:o,re=s??(v?void 0:!1),ie=!v||te;return(0,J.jsx)(u,{store:l.interactions,disabled:!f,modal:ie,openInteractionType:m,initialFocus:T,returnFocus:re,getInsideElements:()=>[l.context.startDismissRef.current,l.context.endDismissRef.current],children:(0,J.jsxs)(H.Fragment,{children:[w,ie&&(0,J.jsx)(gn,{ref:l.context.endDismissRef})]})})}),$=H.createContext(void 0),Nn=H.createContext(!1);function Pn(){return H.useContext(Nn)}var Fn=_e(Re(),1);function In(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=mt({guess:!0,index:l}),m=W(),h=Pn(),g=en(),{props:_,id:v,selectionMode:y,disabled:te,readOnly:b,isItemEqualToValue:x}=m.useState(`itemRoot`),ne=te||u,S=y!==`none`,C=l??i??p.index,w=C!==-1,T=m.useState(`isActive`,C),re=m.useState(`isSelected`,c),ie=H.useRef(null),ae=v!=null&&w?`${v}-${C}`:void 0,E=!!re&&S;A(()=>{if(!w||!r&&l==null)return;let e=m.context.listRef.current;return e[C]=ie.current,()=>{delete e[C]}},[w,r,C,l,m]),A(()=>{if(!w||g)return;let e=m.context.valuesRef.current;return e[C]=c,()=>{delete e[C]}},[w,g,C,c,m]),A(()=>{if(!w||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Ne(C,c,m.context.valuesRef.current,e,x,t):Ge(c,e,x)&&(t=C),m.set(`selectedIndex`,t)},[w,g,m,C,c,x]);let{getButtonProps:oe,buttonRef:D}=yt({disabled:ne,focusableWhenDisabled:!0,native:d,composite:!0}),se={disabled:ne,selected:E,highlighted:T};function O(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(Fn.flushSync(t),m.context.requestSubmit()):t()}let ce={id:ae,role:h?`gridcell`:`option`,"aria-selected":S?E:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){ne||b||O(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,ne||b||e.button!==0||t||!T||O(e.nativeEvent)}},le=ee(`div`,t,{ref:[D,n,p.ref,ie],state:se,props:[_,ce,f,oe]});return(0,J.jsx)($.Provider,{value:E,children:le})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=G(),a=t.value??null,o=gt(i,a,r);return(0,J.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,J.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,s=W(),c=s.useState(`hasSelectionChips`),l=H.useRef([]),u=ee(`div`,e,{ref:[t,s.context.chipsContainerRef],props:[c?{role:`toolbar`}:o,{onMouseDown(e){Cn(e,s,s.state.disabled)}},a]});return(0,J.jsx)(X.Provider,{value:l,children:(0,J.jsx)(De,{elementsRef:l,children:u})})}),Bn=H.createContext(void 0);function Vn(){let e=H.useContext(Bn);if(e===void 0)throw Error(Mt(17));return e}var Hn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=Z(),l=at(),u=o.useState(`disabled`),d=o.useState(`readOnly`),p=o.useState(`selectedValue`),{ref:m,index:h}=mt();function g(e){let t=h,[n,r]=yn(l);return e.key===n?(e.preventDefault(),t=h>0?h-1:void 0):e.key===r?(e.preventDefault(),t=h<s.current.length-1?h+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(h,p.length),R(e),Fn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:c,event:e.nativeEvent}),o.context.setSelectedValue(p.filter((e,t)=>t!==h),F(f,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(R(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(R(e),Fn.flushSync(()=>{o.setOpen(!0,F(Nt,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let _=ee(`div`,e,{ref:[t,m],state:{disabled:u,readOnly:d},props:[{tabIndex:-1,"aria-disabled":u||void 0,onKeyDown(e){if(u||d)return;let t=g(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Bn.Provider,{value:h,children:_})}),Un=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=W(),l=Vn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=yt({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function v(e){let t=e.nativeEvent,n=F(He,t),r=c.state.activeIndex;if(r!=null){let e=gt(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:be(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return ee(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){v(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||v(e).isPropagationAllowed||R(e)}},s,g]})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=G(),c=W(),l=Kt(),u=s.length===0?a:null;return ee(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...Xe,...L},Kn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=bt(),u=W(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),h=u.useState(`selectedValue`),g=u.useState(`hasSelectionChips`),_=$t(),v=!1;v=d===`none`?_!==``:d===`single`?h!=null:g;let y=l||f||i,{buttonRef:te,getButtonProps:b}=yt({native:a,disabled:y}),{mounted:ne,transitionStatus:S,setMounted:C}=ke(v),w={disabled:y,visible:v,open:m,transitionStatus:S};x({open:v,ref:u.context.clearRef,onComplete(){v||C(!1)}});let T=ee(`button`,e,{state:w,ref:[t,te,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(y||p)return;let t=be(e);u.context.setInputValue(``,F(ct,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(h)?[]:null,F(ct,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,b],stateAttributesMapping:Gn});return o||ne?T:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,J.jsx)(Me,{children:(0,J.jsx)(un,{autoHighlight:e,...t})})}var Yn=Y;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:a,className:o,style:s,ref:c,...l}){let u=We(qn,{clear:r,open:a});return(0,J.jsx)(Q,{className:D(`ui-combobox`,o),style:s,render:(0,J.jsx)(i,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,J.jsx)(M,{icon:Oe,size:it[e]})}),(0,J.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${ft}`,"aria-label":u.open,children:(0,J.jsx)(M,{icon:ut,size:it[e]})})]})}),children:(0,J.jsx)(Sn,{ref:Lt(c),className:`ui-field-box__control`,...l})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:a,...o}){let s=Lt(a);return(0,J.jsx)(Q,{className:D(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(i,{size:`large`}),children:(0,J.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(Y,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Sn,{ref:s,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...o})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=We(qn,{remove:e});return(0,J.jsxs)(Hn,{className:D(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${ft}`,"aria-label":i.remove,children:(0,J.jsx)(M,{icon:Oe,size:12})})]})}function $n({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,J.jsxs)(wn,{ref:Lt(i),className:ie(e,n),...a,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,J.jsx)(M,{icon:ut,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:a,foot:o,container:s,className:c,children:l,...u}){let d=We(qn),[f,p]=z();return(0,J.jsx)(An,{container:ze(s),children:(0,J.jsx)(jn,{ref:p,className:D(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)(Mn,{className:Se(c),...u,children:[r!==void 0&&(0,J.jsx)(i,{className:`ui-combobox-search`,leading:(0,J.jsx)(M,{icon:qe}),children:(0,J.jsx)(Sn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Wn,{className:`ui-combobox-empty`,children:a??d.empty}),(0,J.jsx)(Ut,{children:(0,J.jsx)(Dn,{className:`ui-option-list`,children:l})}),o!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:o})]})})})}function tr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(Rn,{className:s(r),...a,children:(0,J.jsx)(pe,{icon:e,tag:t,description:n,text:v(i),label:i})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=Fe({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=St(rr);return(0,J.jsxs)(Jn,{items:e.cities,children:[(0,J.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=St(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=St(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=St(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,J.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,J.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,J.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,J.jsx)(er,{search:t.byName,empty:t.none,foot:(0,J.jsx)(Ke,{tone:`plain`,size:`small`,leading:(0,J.jsx)(M,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=St(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,H.useState)(t.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,J.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)(Qn,{children:e.label},e.value))}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=St(rr);return(0,J.jsxs)(Qe,{children:[(0,J.jsx)(tt,{id:`basic`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.typing,note:e.typingNote,of:ir}),(0,J.jsx)(tt,{id:`chosen`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.chosen,of:ar}),(0,J.jsx)(tt,{id:`disabled`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:or}),(0,J.jsx)(tt,{id:`owner`,code:{ja:`import { Plus } from "lucide-react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.inside,note:e.insideNote,of:sr}),(0,J.jsx)(tt,{id:`guests`,code:{ja:`import { useState } from "react";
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