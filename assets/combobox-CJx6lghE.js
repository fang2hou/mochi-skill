import{t as e}from"./plus-BhTKuuCZ.js";import{t}from"./user-DMEv7tBN.js";import{$ as n,$i as r,$o as i,$s as a,Aa as o,Ao as s,Cc as c,Ci as l,Cn as u,Co as d,Da as f,Di as p,Ea as m,Ei as h,Eo as g,Fa as _,Fo as v,Gs as y,Hc as b,Ho as ee,Io as te,Is as x,Ja as S,Jo as C,Js as w,Ka as T,Ks as E,La as ne,Lo as D,Ls as re,Ma as ie,Ms as ae,Oa as oe,Oi as O,Oo as se,Pc as k,Po as ce,Ps as A,Q as le,Qo as ue,Ra as j,Ro as M,Rs as de,Sa as fe,Si as pe,Sn as me,So as he,Ta as ge,Ti as _e,Uc as ve,Ui as ye,Vc as be,Vs as xe,Ws as Se,Xa as Ce,Xo as we,Xs as Te,Ya as Ee,Ys as De,Z as Oe,Zn as ke,Zo as Ae,Zs as je,_c as Me,_o as Ne,ac as Pe,ai as Fe,ao as Ie,at as Le,bo as Re,cc as ze,co as Be,cr as Ve,ct as He,dc as N,dn as Ue,do as We,ec as P,et as F,fc as Ge,fn as Ke,fo as I,gc as qe,gn as Je,go as Ye,gs as L,hc as Xe,hn as Ze,ic as Qe,io as $e,it as et,ja as tt,js as nt,ka as rt,ko as it,ks as at,lo as ot,ls as R,lt as st,mc as ct,mn as lt,nc as ut,no as dt,nt as ft,oo as pt,os as z,ot as mt,pn as ht,po as gt,qo as _t,qs as vt,ri as yt,ro as bt,rs as xt,rt as St,sc as Ct,so as wt,sr as Tt,ss as Et,st as Dt,tc as Ot,ts as kt,tt as At,un as jt,uo as Mt,vc as Nt,vo as Pt,wa as Ft,wi as It,wo as Lt,xa as Rt,xi as B,xn as zt,xo as Bt,yc as V,yn as Vt,yo as Ht,zo as Ut}from"./index-6cQKwXtY.js";var H=new Map;function Wt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${ke(t)}|${JSON.stringify(r)}`,a=H.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=Ze(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=Ze(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=Ze(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return H.set(i,s),s}var U=ve(b(),1),W=`⁠`;function Gt(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=R(),n=U.useRef(null);return U.useEffect(()=>{if(!e||je)return;let r=n.current;if(r==null)return;let i=Gt(r);if(i==null)return;let a=i.data,o=`${a}${W}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=I(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return gt(n.current,u)?void 0:u}var Jt=U.createContext(void 0),Yt=U.createContext(void 0),Xt=U.createContext(!1),Zt=U.createContext(``),Qt=U.createContext(!1);function G(){let e=U.useContext(Jt);if(!e)throw Error(a(22));return e}function $t(){let e=U.useContext(Yt);if(!e)throw Error(a(24));return e}function en(){return U.useContext(Zt)}function K(){return U.useContext(Xt)}function q(){return U.useContext(Qt)}var tn={...F,items:e=>e.items,hasNullItemLabel:(e,t)=>t?Ue(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>At(t,e,n)):At(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>s.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends n{interactions=rn(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function rn(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function an(e){return e==null?void 0:`${e}-popup`}function on(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function sn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var cn=Wt;function ln(e,t,n){let r=e.get(t);if(r!==void 0||n===ft)return r;for(let[r,i]of e)if(At(r,t,n))return i}var J=Ct();function un(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:i=null,selectedValue:o,onSelectedValueChange:s,defaultInputValue:c,inputValue:l,open:d,defaultOpen:p=!1,selectionMode:h,name:g,form:_,disabled:v=!1,readOnly:b=!1,required:ee=!1,inputRef:te,grid:x=!1,items:S,filteredItems:w,filter:T,filterQuery:ne,openOnInputClick:D=!0,autoHighlight:re=!1,keepHighlight:ae=!1,highlightItemOnHover:oe=!0,loopFocus:O=!0,itemToStringLabel:k,itemToStringValue:A,isItemEqualToValue:j=ft,virtualized:M=!1,inline:de=!1,fillInputOnItemPress:pe=!0,modal:me=!1,limit:_e=-1,autoComplete:ve=`list`,formAutoComplete:ye,locale:be,submitOnItemClick:xe=!1}=e,{clearErrors:Ce}=Rt(),{setDirty:Te,validityData:Ee,setFilled:De,name:Oe,disabled:ke,setTouched:je,setFocused:Fe,validationMode:Ie,validation:ze,setValidityData:Be}=ie(),Ve=pt(),N=f({id:t}),Ue=cn({locale:be}),F=Array.isArray(S)?null:S;if(F&&typeof F.label!=`function`)throw Error(a(100));let I=F?F.data:S,L=F?.value,Qe=L?void 0:I,$e=U.useMemo(()=>{if(!w||!L)return;let e=jt(w),t=e.map(L),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return ln(n,r,i)}}},[w,L]),tt=U.useMemo(()=>F?e=>F.label(e,j,e=>{let t=$e?.findItem(e,j);return t==null?Ze(e,k):F.itemLabel(t)}):k,[F,k,$e,j]),nt=U.useMemo(()=>F?Object.assign(e=>F.itemLabel(e),{selected:e=>Ze(e,tt)}):k,[F,tt,k]);function rt(e){return Ze(e,tt)}let[at,ot]=U.useState(!1),[R,lt]=U.useState(null),dt=U.useRef(R),ht=U.useRef([]),gt=U.useRef([]),yt=U.useRef(null),bt=U.useRef(null),Ct=U.useRef(null),wt=U.useRef(null),Tt=U.useRef(null),Dt=U.useRef(null),Pt=U.useRef(!1),Ft=U.useRef(null),It=U.useRef(null),Lt=U.useRef(null),B=Nt(()=>({index:-1,query:null})).current,V=U.useRef(null),Vt=U.useRef([]),Ut=U.useRef(null),H=ke||v,Wt=Oe??g,W=h===`multiple`,Gt=h===`single`,Kt=l!==void 0||c!==void 0,G=I!==void 0,$t=w!==void 0,en=G||$t,K;K=re===`always`?`always`:re?`input-change`:!1;let[q,rn]=ge({controlled:o,default:W?i??ct:i,name:`Combobox`,state:`selectedValue`}),an=U.useMemo(()=>T===null?()=>!0:T===void 0?on(Ue,nt):T,[T,Ue,nt]),un=Nt(()=>Kt?c??``:Gt?rt(q):``).current,[Y,dn]=ge({controlled:l,default:un,name:`Combobox`,state:`inputValue`}),fn={id:N,selectedValue:q,items:Qe,inline:de,selectionMode:h,name:Wt,form:_,disabled:H,readOnly:b,required:ee,grid:x,virtualized:M,openOnInputClick:D,itemToStringLabel:tt,modal:me,autoHighlight:K,isItemEqualToValue:j,submitOnItemClick:xe,hasInputValue:Kt},pn=Nt(()=>({target:yt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=he({open:d,defaultOpen:p,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new nn({...se(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Xe,id:N,selectionMode:h,disabled:H,readOnly:b,isItemEqualToValue:j},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:h===`none`,instantType:void 0,adaptiveOrigin:void 0},{...it(),handleUnmount:qe,setInputValue:qe,setSelectedValue:qe,setIndices:qe,handleSelection:qe,forceMount:qe,requestSubmit:qe,listRef:ht,labelsRef:gt,popupRef:yt,emptyRef:Dt,inputRef:bt,startDismissRef:wt,endDismissRef:Tt,chipsContainerRef:Ft,clearRef:It,valuesRef:Vt,pointerDownItemRef:Ut,selectionEventRef:Lt},tn),pn),hn=Ke(I),gn=!Z&&R!==null?R:String(Y).trim(),_n=Gt?rt(q):``,vn=Gt&&!at&&gn!==``&&sn(Ue,_n,gn),yn=ne??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!F||F.hasValue(q,j)),Sn=U.useMemo(()=>I?jt(I):ct,[I]),Cn=U.useMemo(()=>{if(w&&!xn)return w;if(!I)return ct;if(hn){let e=I,t=[],n=0;for(let r of e){if(_e>-1&&n>=_e)break;let e=_e>-1?_e-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;an(t,bn,nt)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return _e>-1?Sn.slice(0,_e):Sn;let e=[];for(let t of Sn){if(_e>-1&&e.length>=_e)break;an(t,bn,nt)&&e.push(t)}return e},[w,xn,I,hn,bn,_e,an,nt,Sn]),Q=U.useMemo(()=>{if($e&&Cn===w)return $e.values;let e=jt(Cn);return L?e.map(e=>L(e)):e},[Cn,w,$e,L]);st(()=>{de&&Z&&G&&h!==`none`&&X.set(`selectedIndex`,et(Q,q,j,W))});let wn=h===`none`?Y:q,Tn=U.useMemo(()=>h===`none`?wn:Array.isArray(q)?q.map(e=>Je(e,A)):Je(q,A),[wn,A,h,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Gt&&!Kt&&!Nn,In=Fn&&!at,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Gt&&!Nn&&Y===_n,zn=Ht(An),{openMethod:Bn,triggerProps:Vn}=Mt(Z),Hn=Ot(()=>Tn);fe(Nn?zn:bt,N,wn,Hn,!H,g);let Un=Ot(()=>{I?gt.current=Q.map(rt):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&B.index===-1)return;B.value=t,B.index=n,r!==void 0&&(B.pointer=r===xt,B.query=n===-1||r===`none`?null:Ln,B.selection=q);let a=i&&r?r:kt,o=B.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,Et(a,i,{index:n})),o?.(t)}let Gn=Ot(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Vt.current[n],n??-1,e.type||`none`,e.event)}),Kn=Ot((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Pt.current=n.reason===C,n.reason===`input-change`){Z&&R!==null&&lt(null);let e=n.event,i=e.inputType;if(e.type===`compositionend`||i!=null&&i!==``&&i!==`insertReplacementText`){let e=t.trim()!==``;e&&ot(!0),V.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=yt.current;for(let t of ut(n.firstElementChild??n)){if(!Pe(t)||(e?!E(e,t):t.getAttribute(`role`)===`dialog`))break;if(r(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(V.current={hasQuery:!1,selection:!0});dn(t)}}),qn=Ot(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===R||Y===_n);!e&&(t||Y===``||Rn)&&ot(!1),lt(null),t&&Kn(``,z(C))}),Jn=Ot((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Dt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),V.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(V.current=null),!n.isCanceled&&(B.openedByKey=t&&n.reason===`list-navigation`,t&&R!==null&&qn(n.reason===_t),!t&&at&&(Gt?($||lt(gn),gn===``&&ot(!1)):W&&($||lt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,z(C,n.event,void 0,{isItemPress:n.reason===Ae})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(je(!0),Fe(!1),Ie===`onBlur`))){let e=h===`none`?Y:q;ze.commit(e)}}),Yn=Ot((e,t)=>{s?.(e,t),t.isCanceled||(rn(e),(h===`none`&&yt.current&&pe||Gt&&!X.state.inputInsidePopup)&&Kn(rt(e),z(t.reason,t.event)))}),Xn=Ot((e,t)=>{let n=vt(e),r=Lt.current??e;Lt.current=null;let i=z(Ae,r),a=y(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(W){let e=Array.isArray(q)?q:[],n=He(e,t,j),r=n?mt(e,t,j):[...e,t];if(Yn(r,i),i.isCanceled||!(bt.current&&bt.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,z(C,i.event,void 0,{isItemPress:!0}));let e=V.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=Ot(()=>{let e=Ct.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=Ot(()=>{if(ot(!1),lt(null),Gn(h===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Gt||W&&!Pt.current){let e=Gt&&!X.state.inputInsidePopup?rt(q):``;bt.current&&bt.current.value!==e&&Kn(e,z(e===``?C:kt))}}),$n=U.useMemo(()=>$&&On?{current:y(On,`[role="dialog"]`)}:yt,[$,On]);P(()=>{pn.target=$n},[pn,$n]),P(function(){let e=dt.current!==null&&R===null;if(dt.current=R,Z&&(!e||!G)||(Z||(Ut.current=null),h===`none`))return;let t=G?Q:Vt.current;Gn({selectedIndex:et(t,q,j,W)})},[Z,R,q,h,W,G,Q,j,Gn]),P(()=>{I&&(Vt.current=Q,ht.current.length=Q.length)},[I,Q]),P(()=>{!Z&&V.current?.hasQuery&&(V.current=null)},[Z]);let er=Ot(()=>{if((B.query!==Ln||V.current)&&(B.query=null),!Z&&$&&$n.current){B.query=null,V.current=null;return}let e=en?Q:Vt.current,t=V.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=bt.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||Se(t.ownerDocument)!==t)?V.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),V.current=null)}else if(String(Y).trim()===``&&(V.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||bt.current&&bt.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Vt.current,i=St(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?et(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,kt);return}let r=e[n],i=B.value,a=At(r,i,j);if(B.query!==null&&i!==void 0&&B.index===n&&!a){let e=St(Q,i,j);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,kt),X.set(`activeIndex`,null)):B.index===n&&a||Wn(r,n,kt)});P(er,[En,K,er,B,Ln,en,Q,$,Z,$n,X,Y]),P(()=>{De(h===`none`?String(Y)!==``:W?Array.isArray(q)&&q.length>0:q!=null)},[De,h,Y,q,W]),U.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&ot(!0)}function nr(){Z&&R!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,z(kt)))}function ar(){h!==`none`&&(Ce(Wt),Te(Le(q,Ee.initialValue,j)),ze.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){h===`none`&&(Ce(Wt),Te(Y!==Ee.initialValue),ze.change(Y))}We(gn,tr),We(Z,nr),We(q,ar),We(_n,or),We(I,or),We(Y,sr);let cr=x?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=U.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=b?`none`:ve),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,ve,b]),pr=Re(X.interactions,{enabled:!H&&D,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:we}),mr=ce(X.interactions,{enabled:!H&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=vt(e);return!E(An,t)&&!E(It.current,t)&&!E(Ft.current,t)&&!E(Mn,t)}}),hr=u(X.interactions,{enabled:!H,id:N,listRef:ht,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:O,allowEscape:O&&!K,focusItemOnOpen:at||h===`none`&&!K?!1:`auto`,focusItemOnHover:oe,resetOnPointerLeave:!ae,orientation:x?`horizontal`:void 0,rtl:Ve===`rtl`,disabledIndices:ct,grid:x?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=B.openedByKey;B.openedByKey=!1;let r=B.selection;!t&&e!==null&&B.query!==null&&(Object.is(r,q)||(W?!Le(q,r,j):At(q,r,j)))||Gn({activeIndex:e,type:n&&!t?ue:zt(t),event:t?.nativeEvent})}}),gr=U.useMemo(()=>Ge(hr.reference,{onKeyDown(e){x&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,x,X]),_r=U.useMemo(()=>Ge(Bt,mr.floating),[mr.floating]),vr=U.useMemo(()=>Ge(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=U.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Xe,id:N,selectionMode:h,disabled:H,readOnly:b,isItemEqualToValue:j}},[hr.item,N,h,H,b,j]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};st(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};P(()=>{X.update({...xr,inputOwnsFormValue:h===`none`&&(de||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=Me(te,ze.inputRef,Ct),Cr=U.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=U.useMemo(()=>Array.isArray(wn)?``:Je(wn,A),[wn,A]),Tr=W&&Array.isArray(q)&&q.length>0,Er=!W&&!(h===`none`&&Pn),Dr=Er?Wt:void 0,Or=U.useMemo(()=>!W||!Array.isArray(q)||!Wt?null:q.map(e=>{let t=Je(e,A);return(0,J.jsx)(`input`,{type:`hidden`,form:_,name:Wt,value:t,disabled:H},t)}),[W,q,_,Wt,A,H]),kr=(0,J.jsxs)(U.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...ze.getValidationProps(H,{onFocus(){Nn?An?.focus():(bt.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||H||b)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=z(kt,e.nativeEvent),i=()=>Vt.current.findIndex(e=>Je(e,A).toLowerCase()===n||rt(e).toLowerCase()===n);function a(){if(h===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Vt.current.findIndex((e,t)=>{let r=gt.current[t];return r!=null&&r.toLowerCase()===n}));let a=Vt.current[e];a!=null&&Yn(a,r)}Gt&&(Un(),I&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:N&&Dr==null?`${N}-hidden-input`:void 0,form:_,name:Dr,type:le(Be!==qe,Wt,ye,ee,te),autoComplete:ye,disabled:H,required:ee&&!Tr,readOnly:b,value:wr,ref:Sr,style:Dr?Ye:Ne,onInvalid:m,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:H,children:kr})})})})})}function Y(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(un,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function dn(e){let{children:t,placeholder:n}=e,r=G(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?ht(a,o,i):lt(a,o,i)),(0,J.jsx)(U.Fragment,{children:d})}var fn=`data-popup-side`,pn=`data-list-empty`,X={...re,...j,popupSide:e=>e?{[fn]:e}:null,listEmpty:e=>e?{[pn]:``}:null},Z=U.createContext(void 0);function mn(){return U.useContext(Z)}var hn=U.createContext(void 0);function gn(e){let t=U.useContext(hn);if(t===void 0&&!e)throw Error(a(21));return t}var _n=U.forwardRef(function(e,t){let n=G(),{buttonRef:r,getButtonProps:i}=ae({native:!1}),a=Me(t,r);function o(e){n.setOpen(!1,z(Ut,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:Ye})});function vn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function yn(){return $t().filteredItems.length===0}function bn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function xn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Sn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Cn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:a,style:s,...c}=e,{state:l,disabled:u,setTouched:d,validationMode:f,validation:p}=ie(),{labelId:m}=oe(),h=mn(),g=!!gn(!0),_=G(),y=en(),b=pt(),te=_.useState(`required`),x=q(),S=_.useState(`readOnly`),w=_.useState(`name`),T=_.useState(`form`),E=_.useState(`selectionMode`),D=_.useState(`autoHighlight`),re=_.useState(`inputProps`),ae=_.useState(`triggerProps`,!0),O=_.useState(`open`),se=_.useState(`mounted`),k=_.useState(`selectedValue`),ce=_.useState(`id`),A=_.useState(`inline`),le=_.useState(`modal`),ue=!!D,j=vn(_),M=u||x||i,de=yn(),fe=rt(M,_.context.inputRef),pe=g||A,me=!pe||le,he=Pt(a??(pe?void 0:ce)),ge=g?ne:l,[_e,ve]=U.useState(null),ye=U.useRef(!1),be=U.useRef(null);P(()=>{O||(be.current=null)},[O]);let xe=E===`none`&&!g,Se=Ot(e=>{let t=g||_.state.inline;t&&!_.state.hasInputValue&&_.context.setInputValue(``,z(kt)),_.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:xe})}),Ce=g?c:p.getValidationProps(M,c);function we(e){_.context.setIndices({activeIndex:null,selectedIndex:null,type:zt(e),event:e})}let Ee={...ge,open:O,disabled:M,readOnly:S,popupSide:j,listEmpty:de},Oe=N(`input`,e,{state:Ee,ref:[t,_.context.inputRef,Se],props:[re,ae,{value:_e??y,"aria-readonly":S||void 0,"aria-required":te||void 0,"aria-labelledby":m,disabled:M,readOnly:S,required:E===`none`?te:void 0,form:T,...xe&&w&&{name:w},id:he,onFocus(){if(fe(!0),!A)return;let e=be.current;be.current=null,e!=null&&Object.hasOwn(_.context.valuesRef.current,e)&&_.context.setIndices({activeIndex:e})},onBlur(){d(!0),fe(!1);let e=_.state.activeIndex;if(A&&e!==null&&D!==`always`&&(be.current=e,_.context.setIndices({activeIndex:null})),f===`onBlur`){let e=E===`none`?y:k;p.commit(e)}},onCompositionStart(e){Te||(ye.current=!0,ve(e.currentTarget.value))},onCompositionEnd(e){ye.current=!1;let t=e.currentTarget.value;ve(null),_.context.setInputValue(t,z(_t,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=ye.current||!r;function a(e){!S&&!M&&e&&i&&(_.setOpen(!0,z(_t,t)),ue||we(t))}if(ye.current){let n=e.currentTarget.value;ve(n),n===``&&!_.state.openOnInputClick&&!_.state.inputInsidePopup&&_.setOpen(!1,z(C,t));let r=n.trim(),i=ue&&r!==``;a(r),O&&_.state.activeIndex!==null&&!i&&we(t);return}let o=z(_t,t);if(_.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=z(C,t);s&&!_.state.inputInsidePopup&&(E===`single`&&_.context.setSelectedValue(null,c),_.state.openOnInputClick||_.setOpen(!1,c)),a(e.currentTarget.value.trim()),O&&_.state.activeIndex!==null&&!ue&&we(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(M||S){S&&e.key===`Enter`&&O&&_.state.activeIndex!==null&&v(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=b===`rtl`;if(e.key===`Home`){v(e);let n=De&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){v(e);let i=De&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!se&&e.key===`Escape`){let t=E===`multiple`&&Array.isArray(k)?k.length===0:k===null,n=z(ee,e.nativeEvent),r=E===`multiple`?[]:null;_.context.setInputValue(``,n),_.context.setSelectedValue(r,n),t||_.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(h&&e.key===`Backspace`&&t.value===``&&Array.isArray(k)&&k.length>0){let t=h.current.length,n=t>0?t-1:k.length-1,r=k.filter((e,t)=>t!==n);we(e.nativeEvent),_.context.setSelectedValue(r,z(kt,e.nativeEvent))}else if(h&&e.key===bn(b)[0]&&(t.selectionStart??0)===0&&k.length>0&&(e.preventDefault(),h.current[h.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&O&&t.value===``)v(e),_.state.activeIndex!==null&&Sn(_,_.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&O){let t=_.state.activeIndex,n=e.nativeEvent;if(t===null){if(A)return;_.setOpen(!1,z(kt,n));return}v(e),Sn(_,t,n)}}}},Ce],stateAttributesMapping:X}),ke=g?(0,J.jsx)(tt.Provider,{value:o,children:Oe}):Oe;return(0,J.jsxs)(U.Fragment,{children:[O&&me&&(0,J.jsx)(_n,{ref:_.context.startDismissRef}),ke]})});function Q(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=vt(e.nativeEvent),a=Qe(i)?i:null;a&&!E(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||A(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,z(we,e.nativeEvent))))}var wn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=ie(),s=G(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=vn(s),m=l,h=yn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return N(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Q(e,s,m,e=>E(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:X})}),Tn=U.forwardRef(function(e,t){let{render:n,className:r,nativeButton:a=!0,disabled:o=!1,id:s,style:c,...l}=e,{state:u,disabled:d,setTouched:p,validationMode:m,validation:h}=ie(),{labelId:g}=oe(),_=G(),y=_.useState(`selectionMode`),b=q(),ee=_.useState(`readOnly`),x=_.useState(`required`),S=_.useState(`positionerElement`),C=_.useState(`listElement`),T=_.useState(`popupElementId`),ne=_.useState(`triggerProps`,!0),D=_.useState(`inputInsidePopup`),re=_.useState(`id`),O=_.useState(`labelId`),se=_.useState(`open`),k=_.useState(`selectedValue`),ce=_.useState(`activeIndex`),A=_.useState(`selectedIndex`),le=_.useState(`hasSelectedValue`),ue=en(),j=R(),M=d||b||o,de=yn(),fe=vn(_),pe=U.useRef(null),he=rt(M,pe);f({id:D?s:void 0});let ge=D?s??re:s,_e=Oe(g,O),ve;se&&D?ve=T??an(re):se&&(ve=C?.id);let ye=U.useRef(``);function be(e){ye.current=e.pointerType}let{reference:xe}=me(_.interactions,{enabled:!se&&!ee&&!b&&y===`single`,listRef:_.context.labelsRef,activeIndex:ce,selectedIndex:A,onMatch(e){let t=_.context.valuesRef.current[e];t!==void 0&&_.context.setSelectedValue(t,z(kt))}}),{reference:Se}=Re(_.interactions,{enabled:!b,event:`mousedown`,stickIfOpen:!1}),{buttonRef:Ce,getButtonProps:we}=ae({native:a,disabled:M}),Te={...u,readOnly:ee,open:se,disabled:M,popupSide:fe,listEmpty:de,placeholder:y!==`none`&&!le},Ee=_.useStateSetter(`triggerElement`);return N(`button`,e,{ref:[t,Ce,pe,Ee],state:Te,props:[ne,Se,xe,{id:ge,tabIndex:D?0:-1,role:D?`combobox`:void 0,"aria-expanded":se,"aria-haspopup":D?`dialog`:`listbox`,"aria-controls":ve,"aria-required":D&&x||void 0,"aria-readonly":D&&ee||void 0,"aria-labelledby":_e,onPointerDown:be,onPointerEnter:be,onFocus(){he(!0),M||j.start(0,_.context.forceMount)},onBlur(e){if(!E(S,e.relatedTarget)&&(p(!0),he(!1),m===`onBlur`)){let e=y===`none`?ue:k;h.commit(e)}},onMouseDown(e){if(M||(D||_.interactions.set(`anchorElement`,e.currentTarget),_.context.forceMount(),ye.current!==`touch`&&(_.context.inputRef.current?.focus(),D||e.preventDefault()),se))return;let t=w(e.currentTarget);function n(e){let t=_.state.triggerElement;if(!t)return;let n=vt(e),r=_.state.positionerElement,i=_.state.listElement;E(t,n)||E(r,n)||E(i,n)||Vt(e,t)||_.setOpen(!1,z(te,e))}D&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(v(e),_.setOpen(!0,z(i,e.nativeEvent)),_.context.inputRef.current?.focus())}},h.getValidationProps(M,l),we],stateAttributesMapping:X})}),En=U.createContext(null);function Dn(e){let{children:t}=e,{filteredItems:n}=$t(),r=U.useContext(En)||n;return(0,J.jsx)(U.Fragment,{children:r.map(t)})}var On=U.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=G(),l=!!gn(!0),{filteredItems:u,hasItems:d}=$t(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),y=f===`multiple`,b=u.length===0,ee=c.useStateSetter(`positionerElement`),te=c.useStateSetter(`listElement`),x=U.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(Dn,{children:o}):o,[o]),S={empty:b},C=c.useState(`defaultPopupId`),w=N(`div`,e,{state:S,ref:[t,te,l?null:ee],props:[h,{children:x,tabIndex:-1,id:C,role:p?`grid`:`listbox`,"aria-multiselectable":y?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;v(e),Sn(c,t,e.nativeEvent)}}},s]});if(g)return w;let T=d&&!_?void 0:c.context.labelsRef;return(0,J.jsx)(Ft,{elementsRef:c.context.listRef,labelsRef:T,children:w})}),kn=U.createContext(void 0);function An(){let e=U.useContext(kn);if(e===void 0)throw Error(a(20));return e}var jn=U.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=G(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(kn.Provider,{value:n,children:(0,J.jsx)(ot,{ref:t,...r})}):null}),Mn=U.forwardRef(function(e,t){let n=G(),r=An(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=yn(),{element:f,positioning:p,open:m,mounted:h}=$e(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??g,lazyFlip:!0},state:{empty:d}});return bt(m&&i,a===`touch`,o,s),P(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(hn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(wt,{inert:Be(!m),cutout:l??c??s}),f]})}),$=U.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=G(),l=gn(),u=c.useState(`mounted`),f=c.useState(`open`),p=c.useState(`openMethod`),m=c.useState(`instantType`),h=c.useState(`popupProps`),g=c.useState(`transitionStatus`),_=c.useState(`inputInsidePopup`),v=c.useState(`inputElement`),y=c.useState(`modal`),b=c.useState(`id`),ee=yn(),te=s.id??(_?an(b):void 0);P(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||te),()=>{c.set(`popupElementId`,void 0)}),[c,te]),d({open:f,ref:c.context.popupRef,onComplete(){f&&c.context.onOpenChangeComplete?.(!0)}});let S={open:f,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:g,empty:ee,instant:m},C=N(`div`,e,{state:S,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[h,{id:te,role:_?`dialog`:`presentation`,onFocus(e){let t=vt(e.nativeEvent);p!==`touch`&&(E(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},Ie(g),s],stateAttributesMapping:x}),w=a===void 0?_?e=>e===`touch`?c.context.popupRef.current:v:!1:a,T=o??(_?void 0:!1),ne=!_||y;return(0,J.jsx)(dt,{store:c.interactions,disabled:!u,modal:ne,openInteractionType:p,initialFocus:w,returnFocus:T,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(U.Fragment,{children:[C,ne&&(0,J.jsx)(_n,{ref:c.context.endDismissRef})]})})}),Nn=U.createContext(void 0),Pn=U.createContext(!1);function Fn(){return U.useContext(Pn)}var In=ve(be(),1);function Ln(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=_({guess:!0,index:l}),m=G(),h=Fn(),g=K(),{props:v,id:y,selectionMode:b,disabled:ee,readOnly:te,isItemEqualToValue:x}=m.useState(`itemRoot`),S=ee||u,C=b!==`none`,w=l??i??p.index,T=w!==-1,E=m.useState(`isActive`,w),ne=m.useState(`isSelected`,c),D=U.useRef(null),re=y!=null&&T?`${y}-${w}`:void 0,ie=!!ne&&C;P(()=>{if(!T||!r&&l==null)return;let e=m.context.listRef.current;return e[w]=D.current,()=>{delete e[w]}},[T,r,w,l,m]),P(()=>{if(!T||g)return;let e=m.context.valuesRef.current;return e[w]=c,()=>{delete e[w]}},[T,g,w,c,m]),P(()=>{if(!T||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Dt(w,c,m.context.valuesRef.current,e,x,t):At(c,e,x)&&(t=w),m.set(`selectedIndex`,t)},[T,g,m,w,c,x]);let{getButtonProps:oe,buttonRef:O}=ae({disabled:S,focusableWhenDisabled:!0,native:d,composite:!0}),se={disabled:S,selected:ie,highlighted:E};function k(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(In.flushSync(t),m.context.requestSubmit()):t()}let ce={id:re,role:h?`gridcell`:`option`,"aria-selected":C?ie:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){S||te||k(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,S||te||e.button!==0||t||!E||k(e.nativeEvent)}},A=N(`div`,t,{ref:[O,n,p.ref,D],state:se,props:[v,ce,f,oe]});return(0,J.jsx)(Nn.Provider,{value:ie,children:A})}function Rn(e){let{componentProps:t,forwardedRef:n}=e,r=G().useState(`isItemEqualToValue`),{flatFilteredValues:i}=$t(),a=t.value??null,o=St(i,a,r);return(0,J.jsx)(Ln,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var zn=U.memo(U.forwardRef(function(e,t){let n=G().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Rn,{componentProps:e,forwardedRef:t}):(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Bn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=o.useState(`hasSelectionChips`),c=U.useRef([]),l=N(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Xe,{onMouseDown(e){Q(e,o,o.state.disabled)}},a]});return(0,J.jsx)(Z.Provider,{value:c,children:(0,J.jsx)(Ft,{elementsRef:c,children:l})})}),Vn=U.createContext(void 0);function Hn(){let e=U.useContext(Vn);if(e===void 0)throw Error(a(17));return e}var Un=U.forwardRef(function(e,t){let{render:n,className:r,style:a,...o}=e,s=G(),c=mn(),l=pt(),u=s.useState(`disabled`),d=s.useState(`readOnly`),f=s.useState(`selectedValue`),{ref:p,index:m}=_();function h(e){let t=m,[n,r]=bn(l);return e.key===n?(e.preventDefault(),t=m>0?m-1:void 0):e.key===r?(e.preventDefault(),t=m<c.current.length-1?m+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=xn(m,f.length),v(e),In.flushSync(()=>{s.context.setIndices({activeIndex:null,selectedIndex:null,type:ue,event:e.nativeEvent}),s.context.setSelectedValue(f.filter((e,t)=>t!==m),z(kt,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(v(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(v(e),In.flushSync(()=>{s.setOpen(!0,z(i,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let g=N(`div`,e,{ref:[t,p],state:{disabled:u,readOnly:d},props:[{tabIndex:-1,"aria-disabled":u||void 0,onKeyDown(e){if(u||d)return;let t=h(e);t===void 0?s.context.inputRef.current?.focus():c.current[t]?.focus()}},o]});return(0,J.jsx)(Vn.Provider,{value:m,children:g})}),Wn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=G(),l=Hn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=ae({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function y(e){let t=e.nativeEvent,n=z(D,t),r=c.state.activeIndex;if(r!=null){let e=St(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:zt(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return N(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){y(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||y(e).isPropagationAllowed||v(e)}},s,g]})}),Gn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=$t(),c=G(),l=Kt(),u=s.length===0?a:null;return N(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Kn={...xe,...de},qn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=ie(),u=G(),f=u.useState(`selectionMode`),p=u.useState(`disabled`),m=u.useState(`readOnly`),h=u.useState(`open`),g=u.useState(`selectedValue`),_=u.useState(`hasSelectionChips`),v=en(),y=!1;y=f===`none`?v!==``:f===`single`?g!=null:_;let b=l||p||i,{buttonRef:ee,getButtonProps:te}=ae({native:a,disabled:b}),{mounted:x,transitionStatus:S,setMounted:C}=Lt(y),w={disabled:b,visible:y,open:h,transitionStatus:S};d({open:y,ref:u.context.clearRef,onComplete(){y||C(!1)}});let T=N(`button`,e,{state:w,ref:[t,ee,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||m)return;let t=zt(e);u.context.setInputValue(``,z(M,e.nativeEvent)),f===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(g)?[]:null,z(M,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,te],stateAttributesMapping:Kn});return o||x?T:null}),Jn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Yn({autoHighlight:e=!0,...t}){return(0,J.jsx)(T,{children:(0,J.jsx)(Y,{autoHighlight:e,...t})})}var Xn=dn;function Zn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:a,style:o,ref:s,...c}){let l=ye(Jn,{clear:r,open:i});return(0,J.jsx)(wn,{className:ze(`ui-combobox`,a),style:o,render:(0,J.jsx)(B,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(qn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":l.clear,children:(0,J.jsx)(L,{icon:V,size:pe[e]})}),(0,J.jsx)(Tn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${nt}`,"aria-label":l.open,children:(0,J.jsx)(L,{icon:k,size:pe[e]})})]})}),children:(0,J.jsx)(Cn,{ref:Ce(s),className:`ui-field-box__control`,...c})})}function Qn({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=Ce(i);return(0,J.jsx)(wn,{className:ze(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(B,{size:`large`}),children:(0,J.jsx)(Bn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(dn,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Cn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function $n({removeLabel:e,className:t,children:n,...r}){let i=ye(Jn,{remove:e});return(0,J.jsxs)(Un,{className:ze(`ui-combobox-chip ui-holder`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Wn,{className:`ui-combobox-chip__remove ui-hover-fade ${nt}`,"aria-label":i.remove,children:(0,J.jsx)(L,{icon:V,size:12})})]})}function er({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,J.jsxs)(Tn,{ref:Ce(i),className:l(e,n),...a,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,J.jsx)(L,{icon:k,className:`ui-field-trigger__icon`})]})}function tr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:s,children:l,...u}){let d=ye(Jn),[f,m]=S();return(0,J.jsx)(jn,{container:Ee(o),children:(0,J.jsx)(Mn,{ref:m,className:ze(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)($,{className:p(s),...u,children:[r!==void 0&&(0,J.jsx)(B,{className:`ui-combobox-search`,leading:(0,J.jsx)(L,{icon:c}),children:(0,J.jsx)(Cn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Gn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,J.jsx)(_e,{children:(0,J.jsx)(On,{className:`ui-option-list`,children:l})}),a!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function nr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(zn,{className:h(r),...a,children:(0,J.jsx)(It,{icon:e,tag:t,description:n,text:O(i),label:i})})}var rr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},ir=yt({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ar(){let e=Fe(ir);return(0,J.jsxs)(Yn,{items:e.cities,children:[(0,J.jsx)(Zn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}function or(){let e=Fe(ir);return(0,J.jsxs)(Yn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Zn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}function sr(){let e=Fe(ir);return(0,J.jsxs)(Yn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Zn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}function cr(){let n=Fe(ir),r=[{value:`sato`,label:n.sato,team:n.sales},{value:`suzuki`,label:n.suzuki,team:n.dev},{value:`takahashi`,label:n.takahashi,team:n.design},{value:`tanaka`,label:n.tanaka,team:n.dev},{value:`ito`,label:n.ito,team:n.hr},{value:`watanabe`,label:n.watanabe,team:n.sales}];return(0,J.jsxs)(Yn,{items:r,defaultValue:r[2],children:[(0,J.jsx)(er,{"aria-label":n.owner,style:{width:260},children:(0,J.jsx)(Xn,{placeholder:n.chooseOwner})}),(0,J.jsx)(tr,{search:n.byName,empty:n.none,foot:(0,J.jsx)(at,{tone:`plain`,size:`small`,leading:(0,J.jsx)(L,{icon:e}),style:{width:`100%`},children:n.invite}),children:e=>(0,J.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]})}function lr(){let e=Fe(ir),n=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[r,i]=(0,U.useState)(n.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Yn,{multiple:!0,items:n,value:r,onValueChange:i,children:[(0,J.jsx)(Qn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)($n,{children:e.label},e.value))}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(r.length)})]})}function ur(){let e=Fe(ir);return(0,J.jsxs)(Ve,{children:[(0,J.jsx)(Tt,{id:`basic`,code:{ja:`import {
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
}`},needs:[],title:e.typing,note:e.typingNote,of:ar}),(0,J.jsx)(Tt,{id:`chosen`,code:{ja:`import {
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
}`},needs:[],title:e.chosen,of:or}),(0,J.jsx)(Tt,{id:`disabled`,code:{ja:`import {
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
}`},needs:[],title:e.disabled,of:sr}),(0,J.jsx)(Tt,{id:`owner`,code:{ja:`import { Plus, User } from "lucide-react";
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
}`},needs:[`button`],title:e.inside,note:e.insideNote,of:cr}),(0,J.jsx)(Tt,{id:`guests`,code:{ja:`import { User } from "lucide-react";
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