import{t as e}from"./plus-BNzk0gFl.js";import{t}from"./user-BQnETdel.js";import{$ as n,$a as r,$o as i,$s as a,Aa as o,Ai as s,Ba as c,Bo as l,Bs as u,Co as d,Da as f,Di as p,Do as m,Ec as h,Ei as g,Eo as _,Fa as ee,Fs as v,Gc as y,Go as b,Ho as x,Js as S,Kc as C,Ki as w,Lc as T,Lo as E,Ls as D,Ma as te,Mo as ne,Ms as re,Na as ie,No as ae,Oa as O,Oi as oe,Pa as se,Ps as k,Q as ce,Qa as le,Qs as ue,Ra as de,Ro as fe,Sc as A,Sn as pe,So as me,Ta as he,Ti as ge,To as _e,Va as ve,Vo as ye,Vs as be,Wc as xe,Ws as Se,Xn as Ce,Xo as we,Xs as Te,Ya as Ee,Ys as j,Z as De,Za as Oe,Zo as ke,Zs as Ae,_c as je,ac as Me,ao as Ne,at as Pe,bc as Fe,bn as Ie,bo as Le,cc as Re,ci as ze,co as Be,ct as Ve,dc as He,dn as Ue,do as We,ec as Ge,es as Ke,et as qe,fn as M,fo as N,fs as Je,go as Ye,hc as Xe,hn as Ze,ho as Qe,ic as P,is as F,it as $e,ja as et,ji as tt,jo as nt,ka as rt,ki as it,ko as at,ln as ot,lo as st,ls as I,lt as ct,mc as L,mn as lt,mo as ut,mr as R,na as dt,nc as ft,ns as pt,nt as mt,oi as ht,oo as gt,os as _t,ot as vt,pn as yt,po as bt,pr as xt,qs as St,rc as z,rt as Ct,sc as wt,so as Tt,st as Et,ts as Dt,tt as Ot,uc as kt,un as At,uo as jt,us as Mt,vc as Nt,vn as Pt,wa as Ft,wi as It,wo as Lt,xc as Rt,xn as zt,xo as B,yc as Bt,yo as Vt,ys as V,zo as Ht,zs as Ut}from"./index-DxttYhgb.js";var H=new Map;function Wt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${Ce(t)}|${JSON.stringify(r)}`,a=H.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=lt(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=lt(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=lt(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return H.set(i,s),s}var U=C(y(),1),W=`⁠`;function Gt(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=Je(),n=U.useRef(null);return U.useEffect(()=>{if(!e||Ge)return;let r=n.current;if(r==null)return;let i=Gt(r);if(i==null)return;let a=i.data,o=`${a}${W}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=Qe(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return Ye(n.current,u)?void 0:u}var Jt=U.createContext(void 0),Yt=U.createContext(void 0),Xt=U.createContext(!1),Zt=U.createContext(``),Qt=U.createContext(!1);function G(){let e=U.useContext(Jt);if(!e)throw Error(ft(22));return e}function $t(){let e=U.useContext(Yt);if(!e)throw Error(ft(24));return e}function en(){return U.useContext(Zt)}function K(){return U.useContext(Xt)}function q(){return U.useContext(Qt)}var tn={...qe,items:e=>e.items,hasNullItemLabel:(e,t)=>t?At(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ot(t,e,n)):Ot(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>ae.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends n{interactions=rn(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function rn(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function an(e){return e==null?void 0:`${e}-popup`}function on(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function sn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var cn=Wt;function ln(e,t,n){let r=e.get(t);if(r!==void 0||n===mt)return r;for(let[r,i]of e)if(Ot(r,t,n))return i}var J=kt();function un(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:r=null,selectedValue:a,onSelectedValueChange:s,defaultInputValue:c,inputValue:l,open:u,defaultOpen:f=!1,selectionMode:p,name:m,form:h,disabled:g=!1,readOnly:_=!1,required:v=!1,inputRef:y,grid:b=!1,items:x,filteredItems:C,filter:w,filterQuery:T,openOnInputClick:D=!0,autoHighlight:te=!1,keepHighlight:re=!1,highlightItemOnHover:ie=!0,loopFocus:ae=!0,itemToStringLabel:oe,itemToStringValue:se,isItemEqualToValue:k=mt,virtualized:le=!1,inline:ue=!1,fillInputOnItemPress:de=!0,modal:fe=!1,limit:A=-1,autoComplete:ge=`list`,formAutoComplete:ve,locale:ye,submitOnItemClick:be=!1}=e,{clearErrors:xe}=Ft(),{setDirty:Se,validityData:Ce,setFilled:Ee,name:De,disabled:Oe,setTouched:Ae,setFocused:Ne,validationMode:ze,validation:Be,setValidityData:He}=ee(),We=st(),Ge=o({id:t}),qe=cn({locale:ye}),M=Array.isArray(x)?null:x;if(M&&typeof M.label!=`function`)throw Error(ft(100));let N=M?M.data:x,Je=M?.value,Ye=Je?void 0:N,Qe=U.useMemo(()=>{if(!C||!Je)return;let e=ot(C),t=e.map(Je),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return ln(n,r,i)}}},[C,Je]),et=U.useMemo(()=>M?e=>M.label(e,k,e=>{let t=Qe?.findItem(e,k);return t==null?lt(e,oe):M.itemLabel(t)}):oe,[M,oe,Qe,k]),tt=U.useMemo(()=>M?Object.assign(e=>M.itemLabel(e),{selected:e=>lt(e,et)}):oe,[M,et,oe]);function it(e){return lt(e,et)}let[at,L]=U.useState(!1),[R,pt]=U.useState(null),ht=U.useRef(R),gt=U.useRef([]),yt=U.useRef([]),xt=U.useRef(null),wt=U.useRef(null),Tt=U.useRef(null),Et=U.useRef(null),kt=U.useRef(null),At=U.useRef(null),jt=U.useRef(!1),Pt=U.useRef(null),It=U.useRef(null),zt=U.useRef(null),B=Rt(()=>({index:-1,query:null})).current,V=U.useRef(null),Ht=U.useRef([]),Ut=U.useRef(null),H=Oe||g,Wt=De??m,W=p===`multiple`,Gt=p===`single`,Kt=l!==void 0||c!==void 0,G=N!==void 0,$t=C!==void 0,en=G||$t,K;K=te===`always`?`always`:te?`input-change`:!1;let[q,rn]=O({controlled:a,default:W?r??je:r,name:`Combobox`,state:`selectedValue`}),an=U.useMemo(()=>w===null?()=>!0:w===void 0?on(qe,tt):w,[w,qe,tt]),un=Rt(()=>Kt?c??``:Gt?it(q):``).current,[Y,dn]=O({controlled:l,default:un,name:`Combobox`,state:`inputValue`}),fn={id:Ge,selectedValue:q,items:Ye,inline:ue,selectionMode:p,name:Wt,form:h,disabled:H,readOnly:_,required:v,grid:b,virtualized:le,openOnInputClick:D,itemToStringLabel:et,modal:fe,autoHighlight:K,isItemEqualToValue:k,submitOnItemClick:be,hasInputValue:Kt},pn=Rt(()=>({target:xt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=_e({open:u,defaultOpen:f,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new nn({...nt(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Nt,id:Ge,selectionMode:p,disabled:H,readOnly:_,isItemEqualToValue:k},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:p===`none`,instantType:void 0,adaptiveOrigin:void 0},{...ne(),handleUnmount:Bt,setInputValue:Bt,setSelectedValue:Bt,setIndices:Bt,handleSelection:Bt,forceMount:Bt,requestSubmit:Bt,listRef:gt,labelsRef:yt,popupRef:xt,emptyRef:At,inputRef:wt,startDismissRef:Et,endDismissRef:kt,chipsContainerRef:Pt,clearRef:It,valuesRef:Ht,pointerDownItemRef:Ut,selectionEventRef:zt},tn),pn),hn=Ue(N),gn=!Z&&R!==null?R:String(Y).trim(),_n=Gt?it(q):``,vn=Gt&&!at&&gn!==``&&sn(qe,_n,gn),yn=T??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!M||M.hasValue(q,k)),Sn=U.useMemo(()=>N?ot(N):je,[N]),Cn=U.useMemo(()=>{if(C&&!xn)return C;if(!N)return je;if(hn){let e=N,t=[],n=0;for(let r of e){if(A>-1&&n>=A)break;let e=A>-1?A-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;an(t,bn,tt)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return A>-1?Sn.slice(0,A):Sn;let e=[];for(let t of Sn){if(A>-1&&e.length>=A)break;an(t,bn,tt)&&e.push(t)}return e},[C,xn,N,hn,bn,A,an,tt,Sn]),Q=U.useMemo(()=>{if(Qe&&Cn===C)return Qe.values;let e=ot(Cn);return Je?e.map(e=>Je(e)):e},[Cn,C,Qe,Je]);ct(()=>{ue&&Z&&G&&p!==`none`&&X.set(`selectedIndex`,$e(Q,q,k,W))});let wn=p===`none`?Y:q,Tn=U.useMemo(()=>p===`none`?wn:Array.isArray(q)?q.map(e=>Ze(e,se)):Ze(q,se),[wn,se,p,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Gt&&!Kt&&!Nn,In=Fn&&!at,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Gt&&!Nn&&Y===_n,zn=me(An),{openMethod:Bn,triggerProps:Vn}=bt(Z),Hn=P(()=>Tn);he(Nn?zn:wt,Ge,wn,Hn,!H,m);let Un=P(()=>{N?yt.current=Q.map(it):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&B.index===-1)return;B.value=t,B.index=n,r!==void 0&&(B.pointer=r===_t,B.query=n===-1||r===`none`?null:Ln,B.selection=q);let a=i&&r?r:F,o=B.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,Mt(a,i,{index:n})),o?.(t)}let Gn=P(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ht.current[n],n??-1,e.type||`none`,e.event)}),Kn=P((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(jt.current=n.reason===ke,n.reason===`input-change`){Z&&R!==null&&pt(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&L(!0),V.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=xt.current;for(let t of Me(n.firstElementChild??n)){if(!Re(t)||(e?!j(e,t):t.getAttribute(`role`)===`dialog`))break;if(dt(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(V.current={hasQuery:!1,selection:!0});dn(t)}}),qn=P(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===R||Y===_n);!e&&(t||Y===``||Rn)&&L(!1),pt(null),t&&Kn(``,I(ke))}),Jn=P((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!At.current&&n.allowPropagation(),e.onOpenChange?.(t,n),V.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(V.current=null),!n.isCanceled&&(B.openedByKey=t&&n.reason===`list-navigation`,t&&R!==null&&qn(n.reason===we),!t&&at&&(Gt?($||pt(gn),gn===``&&L(!1)):W&&($||pt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,I(ke,n.event,void 0,{isItemPress:n.reason===Ke})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Ae(!0),Ne(!1),ze===`onBlur`))){let e=p===`none`?Y:q;Be.commit(e)}}),Yn=P((e,t)=>{s?.(e,t),t.isCanceled||(rn(e),(p===`none`&&xt.current&&de||Gt&&!X.state.inputInsidePopup)&&Kn(it(e),I(t.reason,t.event)))}),Xn=P((e,t)=>{let n=Te(e),r=zt.current??e;zt.current=null;let i=I(Ke,r),a=S(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(W){let e=Array.isArray(q)?q:[],n=Ve(e,t,k),r=n?vt(e,t,k):[...e,t];if(Yn(r,i),i.isCanceled||!(wt.current&&wt.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,I(ke,i.event,void 0,{isItemPress:!0}));let e=V.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=P(()=>{let e=Tt.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=P(()=>{if(L(!1),pt(null),Gn(p===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Gt||W&&!jt.current){let e=Gt&&!X.state.inputInsidePopup?it(q):``;wt.current&&wt.current.value!==e&&Kn(e,I(e===``?ke:F))}}),$n=U.useMemo(()=>$&&On?{current:S(On,`[role="dialog"]`)}:xt,[$,On]);z(()=>{pn.target=$n},[pn,$n]),z(function(){let e=ht.current!==null&&R===null;if(ht.current=R,Z&&(!e||!G)||(Z||(Ut.current=null),p===`none`))return;let t=G?Q:Ht.current;Gn({selectedIndex:$e(t,q,k,W)})},[Z,R,q,p,W,G,Q,k,Gn]),z(()=>{N&&(Ht.current=Q,gt.current.length=Q.length)},[N,Q]),z(()=>{!Z&&V.current?.hasQuery&&(V.current=null)},[Z]);let er=P(()=>{if((B.query!==Ln||V.current)&&(B.query=null),!Z&&$&&$n.current){B.query=null,V.current=null;return}let e=en?Q:Ht.current,t=V.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=wt.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||St(t.ownerDocument)!==t)?V.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),V.current=null)}else if(String(Y).trim()===``&&(V.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||wt.current&&wt.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ht.current,i=Ct(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?$e(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,F);return}let r=e[n],i=B.value,a=Ot(r,i,k);if(B.query!==null&&i!==void 0&&B.index===n&&!a){let e=Ct(Q,i,k);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,F),X.set(`activeIndex`,null)):B.index===n&&a||Wn(r,n,F)});z(er,[En,K,er,B,Ln,en,Q,$,Z,$n,X,Y]),z(()=>{Ee(p===`none`?String(Y)!==``:W?Array.isArray(q)&&q.length>0:q!=null)},[Ee,p,Y,q,W]),U.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&L(!0)}function nr(){Z&&R!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,I(F)))}function ar(){p!==`none`&&(xe(Wt),Se(Pe(q,Ce.initialValue,k)),Be.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){p===`none`&&(xe(Wt),Se(Y!==Ce.initialValue),Be.change(Y))}ut(gn,tr),ut(Z,nr),ut(q,ar),ut(_n,or),ut(N,or),ut(Y,sr);let cr=b?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=U.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=_?`none`:ge),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,ge,_]),pr=d(X.interactions,{enabled:!H&&D,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:i}),mr=E(X.interactions,{enabled:!H&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Te(e);return!j(An,t)&&!j(It.current,t)&&!j(Pt.current,t)&&!j(Mn,t)}}),hr=pe(X.interactions,{enabled:!H,id:Ge,listRef:gt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:ae,allowEscape:ae&&!K,focusItemOnOpen:at||p===`none`&&!K?!1:`auto`,focusItemOnHover:ie,resetOnPointerLeave:!re,orientation:b?`horizontal`:void 0,rtl:We===`rtl`,disabledIndices:je,grid:b?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=B.openedByKey;B.openedByKey=!1;let r=B.selection;!t&&e!==null&&B.query!==null&&(Object.is(r,q)||(W?!Pe(q,r,k):Ot(q,r,k)))||Gn({activeIndex:e,type:n&&!t?Dt:Ie(t),event:t?.nativeEvent})}}),gr=U.useMemo(()=>Xe(hr.reference,{onKeyDown(e){b&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,b,X]),_r=U.useMemo(()=>Xe(Lt,mr.floating),[mr.floating]),vr=U.useMemo(()=>Xe(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=U.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Nt,id:Ge,selectionMode:p,disabled:H,readOnly:_,isItemEqualToValue:k}},[hr.item,Ge,p,H,_,k]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};ct(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};z(()=>{X.update({...xr,inputOwnsFormValue:p===`none`&&(ue||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=Fe(y,Be.inputRef,Tt),Cr=U.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=U.useMemo(()=>Array.isArray(wn)?``:Ze(wn,se),[wn,se]),Tr=W&&Array.isArray(q)&&q.length>0,Er=!W&&!(p===`none`&&Pn),Dr=Er?Wt:void 0,Or=U.useMemo(()=>!W||!Array.isArray(q)||!Wt?null:q.map(e=>{let t=Ze(e,se);return(0,J.jsx)(`input`,{type:`hidden`,form:h,name:Wt,value:t,disabled:H},t)}),[W,q,h,Wt,se,H]),kr=(0,J.jsxs)(U.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...Be.getValidationProps(H,{onFocus(){Nn?An?.focus():(wt.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||H||_)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=I(F,e.nativeEvent),i=()=>Ht.current.findIndex(e=>Ze(e,se).toLowerCase()===n||it(e).toLowerCase()===n);function a(){if(p===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ht.current.findIndex((e,t)=>{let r=yt.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ht.current[e];a!=null&&Yn(a,r)}Gt&&(Un(),N&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:Ge&&Dr==null?`${Ge}-hidden-input`:void 0,form:h,name:Dr,type:ce(He!==Bt,Wt,ve,v,y),autoComplete:ve,disabled:H,required:v&&!Tr,readOnly:_,value:wr,ref:Sr,style:Dr?Vt:Le,onInvalid:rt,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:H,children:kr})})})})})}function Y(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(un,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function dn(e){let{children:t,placeholder:n}=e,r=G(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?M(a,o,i):yt(a,o,i)),(0,J.jsx)(U.Fragment,{children:d})}var fn=`data-popup-side`,pn=`data-list-empty`,X={...u,...ve,popupSide:e=>e?{[fn]:e}:null,listEmpty:e=>e?{[pn]:``}:null},Z=U.createContext(void 0);function mn(){return U.useContext(Z)}var hn=U.createContext(void 0);function gn(e){let t=U.useContext(hn);if(t===void 0&&!e)throw Error(ft(21));return t}var _n=U.forwardRef(function(e,t){let n=G(),{buttonRef:r,getButtonProps:i}=v({native:!1}),a=Fe(t,r);function o(e){n.setOpen(!1,I(x,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:Vt})});function vn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function yn(){return $t().filteredItems.length===0}function bn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function xn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Sn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Cn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:o,style:s,...l}=e,{state:u,disabled:d,setTouched:f,validationMode:p,validation:m}=ee(),{labelId:h}=et(),g=mn(),_=!!gn(!0),v=G(),y=en(),x=st(),S=v.useState(`required`),C=q(),w=v.useState(`readOnly`),T=v.useState(`name`),E=v.useState(`form`),D=v.useState(`selectionMode`),ne=v.useState(`autoHighlight`),re=v.useState(`inputProps`),ae=v.useState(`triggerProps`,!0),O=v.useState(`open`),oe=v.useState(`mounted`),k=v.useState(`selectedValue`),ce=v.useState(`id`),le=v.useState(`inline`),de=v.useState(`modal`),A=!!ne,pe=vn(v),me=d||C||i,he=yn(),ge=te(me,v.context.inputRef),_e=_||le,ve=!_e||de,ye=B(o??(_e?void 0:ce)),be=_?c:u,[xe,Se]=U.useState(null),Ce=U.useRef(!1),Te=U.useRef(null);z(()=>{O||(Te.current=null)},[O]);let Ee=D===`none`&&!_,j=P(e=>{let t=_||v.state.inline;t&&!v.state.hasInputValue&&v.context.setInputValue(``,I(F)),v.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Ee})}),De=_?l:m.getValidationProps(me,l);function Oe(e){v.context.setIndices({activeIndex:null,selectedIndex:null,type:Ie(e),event:e})}let Ae={...be,open:O,disabled:me,readOnly:w,popupSide:pe,listEmpty:he},je=L(`input`,e,{state:Ae,ref:[t,v.context.inputRef,j],props:[re,ae,{value:xe??y,"aria-readonly":w||void 0,"aria-required":S||void 0,"aria-labelledby":h,disabled:me,readOnly:w,required:D===`none`?S:void 0,form:E,...Ee&&T&&{name:T},id:ye,onFocus(){if(ge(!0),!le)return;let e=Te.current;Te.current=null,e!=null&&Object.hasOwn(v.context.valuesRef.current,e)&&v.context.setIndices({activeIndex:e})},onBlur(){f(!0),ge(!1);let e=v.state.activeIndex;if(le&&e!==null&&ne!==`always`&&(Te.current=e,v.context.setIndices({activeIndex:null})),p===`onBlur`){let e=D===`none`?y:k;m.commit(e)}},onCompositionStart(e){a||(Ce.current=!0,Se(e.currentTarget.value))},onCompositionEnd(e){Ce.current=!1;let t=e.currentTarget.value;Se(null),v.context.setInputValue(t,I(we,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=Ce.current||!r;function a(e){!w&&!me&&e&&i&&(v.setOpen(!0,I(we,t)),A||Oe(t))}if(Ce.current){let n=e.currentTarget.value;Se(n),n===``&&!v.state.openOnInputClick&&!v.state.inputInsidePopup&&v.setOpen(!1,I(ke,t));let r=n.trim(),i=A&&r!==``;a(r),O&&v.state.activeIndex!==null&&!i&&Oe(t);return}let o=I(we,t);if(v.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=I(ke,t);s&&!v.state.inputInsidePopup&&(D===`single`&&v.context.setSelectedValue(null,c),v.state.openOnInputClick||v.setOpen(!1,c)),a(e.currentTarget.value.trim()),O&&v.state.activeIndex!==null&&!A&&Oe(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(me||w){w&&e.key===`Enter`&&O&&v.state.activeIndex!==null&&fe(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=x===`rtl`;if(e.key===`Home`){fe(e);let n=ue&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){fe(e);let i=ue&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!oe&&e.key===`Escape`){let t=D===`multiple`&&Array.isArray(k)?k.length===0:k===null,n=I(b,e.nativeEvent),r=D===`multiple`?[]:null;v.context.setInputValue(``,n),v.context.setSelectedValue(r,n),t||v.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(k)&&k.length>0){let t=g.current.length,n=t>0?t-1:k.length-1,r=k.filter((e,t)=>t!==n);Oe(e.nativeEvent),v.context.setSelectedValue(r,I(F,e.nativeEvent))}else if(g&&e.key===bn(x)[0]&&(t.selectionStart??0)===0&&k.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&O&&t.value===``)fe(e),v.state.activeIndex!==null&&Sn(v,v.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&O){let t=v.state.activeIndex,n=e.nativeEvent;if(t===null){if(le)return;v.setOpen(!1,I(F,n));return}fe(e),Sn(v,t,n)}}}},De],stateAttributesMapping:X}),Me=_?(0,J.jsx)(se.Provider,{value:ie,children:je}):je;return(0,J.jsxs)(U.Fragment,{children:[O&&ve&&(0,J.jsx)(_n,{ref:v.context.startDismissRef}),Me]})});function Q(e,t,n,r){if(e.baseUIHandlerPrevented)return;let a=Te(e.nativeEvent),o=wt(a)?a:null;o&&!j(e.currentTarget,o)||o!==e.currentTarget&&(r?.(o)||D(o,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,I(i,e.nativeEvent))))}var wn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=ee(),s=G(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=vn(s),m=l,h=yn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return L(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Q(e,s,m,e=>j(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:X})}),Tn=U.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:s,style:c,...l}=e,{state:u,disabled:f,setTouched:p,validationMode:m,validation:h}=ee(),{labelId:g}=et(),_=G(),y=_.useState(`selectionMode`),b=q(),x=_.useState(`readOnly`),S=_.useState(`required`),C=_.useState(`positionerElement`),w=_.useState(`listElement`),T=_.useState(`popupElementId`),E=_.useState(`triggerProps`,!0),D=_.useState(`inputInsidePopup`),ne=_.useState(`id`),re=_.useState(`labelId`),ie=_.useState(`open`),ae=_.useState(`selectedValue`),O=_.useState(`activeIndex`),oe=_.useState(`selectedIndex`),se=_.useState(`hasSelectedValue`),k=en(),ce=Je(),le=f||b||a,ue=yn(),de=vn(_),A=U.useRef(null),pe=te(le,A);o({id:D?s:void 0});let me=D?s??ne:s,he=De(g,re),ge;ie&&D?ge=T??an(ne):ie&&(ge=w?.id);let _e=U.useRef(``);function ve(e){_e.current=e.pointerType}let{reference:ye}=zt(_.interactions,{enabled:!ie&&!x&&!b&&y===`single`,listRef:_.context.labelsRef,activeIndex:O,selectedIndex:oe,onMatch(e){let t=_.context.valuesRef.current[e];t!==void 0&&_.context.setSelectedValue(t,I(F))}}),{reference:be}=d(_.interactions,{enabled:!b,event:`mousedown`,stickIfOpen:!1}),{buttonRef:xe,getButtonProps:Se}=v({native:i,disabled:le}),Ce={...u,readOnly:x,open:ie,disabled:le,popupSide:de,listEmpty:ue,placeholder:y!==`none`&&!se},we=_.useStateSetter(`triggerElement`);return L(`button`,e,{ref:[t,xe,A,we],state:Ce,props:[E,be,ye,{id:me,tabIndex:D?0:-1,role:D?`combobox`:void 0,"aria-expanded":ie,"aria-haspopup":D?`dialog`:`listbox`,"aria-controls":ge,"aria-required":D&&S||void 0,"aria-readonly":D&&x||void 0,"aria-labelledby":he,onPointerDown:ve,onPointerEnter:ve,onFocus(){pe(!0),le||ce.start(0,_.context.forceMount)},onBlur(e){if(!j(C,e.relatedTarget)&&(p(!0),pe(!1),m===`onBlur`)){let e=y===`none`?k:ae;h.commit(e)}},onMouseDown(e){if(le||(D||_.interactions.set(`anchorElement`,e.currentTarget),_.context.forceMount(),_e.current!==`touch`&&(_.context.inputRef.current?.focus(),D||e.preventDefault()),ie))return;let t=Ae(e.currentTarget);function n(e){let t=_.state.triggerElement;if(!t)return;let n=Te(e),r=_.state.positionerElement,i=_.state.listElement;j(t,n)||j(r,n)||j(i,n)||Pt(e,t)||_.setOpen(!1,I(Ht,e))}D&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(fe(e),_.setOpen(!0,I(pt,e.nativeEvent)),_.context.inputRef.current?.focus())}},h.getValidationProps(le,l),Se],stateAttributesMapping:X})}),En=U.createContext(null);function Dn(e){let{children:t}=e,{filteredItems:n}=$t(),r=U.useContext(En)||n;return(0,J.jsx)(U.Fragment,{children:r.map(t)})}var On=U.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=G(),l=!!gn(!0),{filteredItems:u,hasItems:d}=$t(),p=c.useState(`selectionMode`),m=c.useState(`grid`),h=c.useState(`readOnly`),g=c.useState(`listProps`),_=c.useState(`virtualized`),ee=c.useState(`forceMounted`),v=p===`multiple`,y=u.length===0,b=c.useStateSetter(`positionerElement`),x=c.useStateSetter(`listElement`),S=U.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(Dn,{children:o}):o,[o]),C={empty:y},w=c.useState(`defaultPopupId`),T=L(`div`,e,{state:C,ref:[t,x,l?null:b],props:[g,{children:S,tabIndex:-1,id:w,role:m?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!m&&h?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;fe(e),Sn(c,t,e.nativeEvent)}}},s]});if(_)return T;let E=d&&!ee?void 0:c.context.labelsRef;return(0,J.jsx)(f,{elementsRef:c.context.listRef,labelsRef:E,children:T})}),kn=U.createContext(void 0);function An(){let e=U.useContext(kn);if(e===void 0)throw Error(ft(20));return e}var jn=U.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=G(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(kn.Provider,{value:n,children:(0,J.jsx)(N,{ref:t,...r})}):null}),Mn=U.forwardRef(function(e,t){let n=G(),r=An(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=yn(),{element:f,positioning:p,open:m,mounted:h}=Tt(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??at,lazyFlip:!0},state:{empty:d}});return gt(m&&i,a===`touch`,o,s),z(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(hn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(jt,{inert:We(!m),cutout:l??c??s}),f]})}),$=U.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=G(),l=gn(),u=c.useState(`mounted`),d=c.useState(`open`),f=c.useState(`openMethod`),p=c.useState(`instantType`),m=c.useState(`popupProps`),h=c.useState(`transitionStatus`),g=c.useState(`inputInsidePopup`),ee=c.useState(`inputElement`),v=c.useState(`modal`),y=c.useState(`id`),b=yn(),x=s.id??(g?an(y):void 0);z(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||x),()=>{c.set(`popupElementId`,void 0)}),[c,x]),_({open:d,ref:c.context.popupRef,onComplete(){d&&c.context.onOpenChangeComplete?.(!0)}});let S={open:d,side:l.side,align:l.align,anchorHidden:l.anchorHidden,transitionStatus:h,empty:b,instant:p},C=L(`div`,e,{state:S,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[m,{id:x,role:g?`dialog`:`presentation`,onFocus(e){let t=Te(e.nativeEvent);f!==`touch`&&(j(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},Be(h),s],stateAttributesMapping:Ut}),w=a===void 0?g?e=>e===`touch`?c.context.popupRef.current:ee:!1:a,T=o??(g?void 0:!1),E=!g||v;return(0,J.jsx)(Ne,{store:c.interactions,disabled:!u,modal:E,openInteractionType:f,initialFocus:w,returnFocus:T,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(U.Fragment,{children:[C,E&&(0,J.jsx)(_n,{ref:c.context.endDismissRef})]})})}),Nn=U.createContext(void 0),Pn=U.createContext(!1);function Fn(){return U.useContext(Pn)}var In=C(xe(),1);function Ln(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=de({guess:!0,index:l}),m=G(),h=Fn(),g=K(),{props:_,id:ee,selectionMode:y,disabled:b,readOnly:x,isItemEqualToValue:S}=m.useState(`itemRoot`),C=b||u,w=y!==`none`,T=l??i??p.index,E=T!==-1,D=m.useState(`isActive`,T),te=m.useState(`isSelected`,c),ne=U.useRef(null),re=ee!=null&&E?`${ee}-${T}`:void 0,ie=!!te&&w;z(()=>{if(!E||!r&&l==null)return;let e=m.context.listRef.current;return e[T]=ne.current,()=>{delete e[T]}},[E,r,T,l,m]),z(()=>{if(!E||g)return;let e=m.context.valuesRef.current;return e[T]=c,()=>{delete e[T]}},[E,g,T,c,m]),z(()=>{if(!E||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Et(T,c,m.context.valuesRef.current,e,S,t):Ot(c,e,S)&&(t=T),m.set(`selectedIndex`,t)},[E,g,m,T,c,S]);let{getButtonProps:ae,buttonRef:O}=v({disabled:C,focusableWhenDisabled:!0,native:d,composite:!0}),oe={disabled:C,selected:ie,highlighted:D};function se(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(In.flushSync(t),m.context.requestSubmit()):t()}let k={id:re,role:h?`gridcell`:`option`,"aria-selected":w?ie:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){C||x||se(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,C||x||e.button!==0||t||!D||se(e.nativeEvent)}},ce=L(`div`,t,{ref:[O,n,p.ref,ne],state:oe,props:[_,k,f,ae]});return(0,J.jsx)(Nn.Provider,{value:ie,children:ce})}function Rn(e){let{componentProps:t,forwardedRef:n}=e,r=G().useState(`isItemEqualToValue`),{flatFilteredValues:i}=$t(),a=t.value??null,o=Ct(i,a,r);return(0,J.jsx)(Ln,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var zn=U.memo(U.forwardRef(function(e,t){let n=G().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Rn,{componentProps:e,forwardedRef:t}):(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Bn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=o.useState(`hasSelectionChips`),c=U.useRef([]),l=L(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Nt,{onMouseDown(e){Q(e,o,o.state.disabled)}},a]});return(0,J.jsx)(Z.Provider,{value:c,children:(0,J.jsx)(f,{elementsRef:c,children:l})})}),Vn=U.createContext(void 0);function Hn(){let e=U.useContext(Vn);if(e===void 0)throw Error(ft(17));return e}var Un=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=mn(),c=st(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=de();function m(e){let t=p,[n,r]=bn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=xn(p,d.length),fe(e),In.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Dt,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),I(F,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(fe(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(fe(e),In.flushSync(()=>{o.setOpen(!0,I(pt,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=L(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Vn.Provider,{value:p,children:h})}),Wn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=G(),u=Hn(),d=c.useState(`disabled`),f=c.useState(`readOnly`),p=c.useState(`selectedValue`),m=c.useState(`isItemEqualToValue`),h=d||i,{buttonRef:g,getButtonProps:_}=v({native:a,disabled:h||f,focusableWhenDisabled:!0}),ee={disabled:h};function y(e){let t=e.nativeEvent,n=I(l,t),r=c.state.activeIndex;if(r!=null){let e=Ct(c.context.valuesRef.current,p[u],m);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:Ie(t),event:t})}return c.context.setSelectedValue(p.filter((e,t)=>t!==u),n),c.context.inputRef.current?.focus(),n}return L(`button`,e,{ref:[t,g],state:ee,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){y(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||y(e).isPropagationAllowed||fe(e)}},s,_]})}),Gn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=$t(),c=G(),l=Kt(),u=s.length===0?a:null;return L(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Kn={...Se,...be},qn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=ee(),u=G(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),h=u.useState(`open`),g=u.useState(`selectedValue`),y=u.useState(`hasSelectionChips`),b=en(),x=!1;x=d===`none`?b!==``:d===`single`?g!=null:y;let S=l||f||i,{buttonRef:C,getButtonProps:w}=v({native:a,disabled:S}),{mounted:T,transitionStatus:E,setMounted:D}=m(x),te={disabled:S,visible:x,open:h,transitionStatus:E};_({open:x,ref:u.context.clearRef,onComplete(){x||D(!1)}});let ne=L(`button`,e,{state:te,ref:[t,C,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(S||p)return;let t=Ie(e);u.context.setInputValue(``,I(ye,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(g)?[]:null,I(ye,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,w],stateAttributesMapping:Kn});return o||T?ne:null}),Jn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Yn({autoHighlight:e=!0,...t}){return(0,J.jsx)(Ee,{children:(0,J.jsx)(Y,{autoHighlight:e,...t})})}var Xn=dn;function Zn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:i,openLabel:a,className:o,style:s,ref:c,...l}){let u=w(Jn,{clear:i,open:a});return(0,J.jsx)(wn,{className:He(`ui-combobox`,o),style:s,render:(0,J.jsx)(It,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(qn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,J.jsx)(V,{icon:A,size:ge[e]})}),(0,J.jsx)(Tn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${k}`,"aria-label":u.open,children:(0,J.jsx)(V,{icon:T,size:ge[e]})})]})}),children:(0,J.jsx)(Cn,{ref:r(c),className:`ui-field-box__control`,...l})})}function Qn({children:e,placeholder:t,className:n,style:i,ref:a,...o}){let s=r(a);return(0,J.jsx)(wn,{className:He(`ui-combobox-chips`,n),style:i,render:(0,J.jsx)(It,{size:`large`}),children:(0,J.jsx)(Bn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(dn,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Cn,{ref:s,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...o})]})})})})}function $n({removeLabel:e,className:t,children:n,...r}){let i=w(Jn,{remove:e});return(0,J.jsxs)(Un,{className:He(`ui-combobox-chip ui-holder`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Wn,{className:`ui-combobox-chip__remove ui-hover-fade ${k}`,"aria-label":i.remove,children:(0,J.jsx)(V,{icon:A,size:12})})]})}function er({size:e=`regular`,leading:t,className:n,children:i,ref:a,...o}){return(0,J.jsxs)(Tn,{ref:r(a),className:g(e,n),...o,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:i}),(0,J.jsx)(V,{icon:T,className:`ui-field-trigger__icon`})]})}function tr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:o,className:c,children:l,...u}){let d=w(Jn),[f,p]=Oe();return(0,J.jsx)(jn,{container:le(o),children:(0,J.jsx)(Mn,{ref:p,className:He(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)($,{className:s(c),...u,children:[r!==void 0&&(0,J.jsx)(It,{className:`ui-combobox-search`,leading:(0,J.jsx)(V,{icon:h}),children:(0,J.jsx)(Cn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Gn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,J.jsx)(oe,{children:(0,J.jsx)(On,{className:`ui-option-list`,children:l})}),a!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function nr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(zn,{className:it(r),...a,children:(0,J.jsx)(p,{icon:e,tag:t,description:n,text:tt(i),label:i})})}var rr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},ir=ht({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,empty:`空`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,empty:`空`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,empty:`Empty`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ar(){let n=ze(ir),r=n.cities,i=[{value:`sato`,label:n.sato,team:n.sales},{value:`suzuki`,label:n.suzuki,team:n.dev},{value:`takahashi`,label:n.takahashi,team:n.design},{value:`tanaka`,label:n.tanaka,team:n.dev},{value:`ito`,label:n.ito,team:n.hr},{value:`watanabe`,label:n.watanabe,team:n.sales}],[a,o]=(0,U.useState)(i.slice(0,2));return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(R,{title:n.typing,note:n.typingNote,code:{ja:`import {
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
</Combobox>`},children:[(0,J.jsx)(xt,{label:n.empty,children:(0,J.jsxs)(Yn,{items:r,children:[(0,J.jsx)(Zn,{className:`pv-combobox`,"aria-label":n.city,placeholder:n.enterCity}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}),(0,J.jsx)(xt,{label:n.chosen,children:(0,J.jsxs)(Yn,{items:r,defaultValue:n.cities[4],children:[(0,J.jsx)(Zn,{className:`pv-combobox`,"aria-label":n.city}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})}),(0,J.jsx)(xt,{label:n.disabled,children:(0,J.jsxs)(Yn,{items:r,defaultValue:n.cities[9],disabled:!0,children:[(0,J.jsx)(Zn,{className:`pv-combobox`,"aria-label":n.city}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,children:e},e)})]})})]}),(0,J.jsx)(R,{title:n.inside,note:n.insideNote,code:{ja:`import { Plus, User } from "lucide-react";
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
</Combobox>`},children:(0,J.jsxs)(Yn,{items:i,defaultValue:i[2],children:[(0,J.jsx)(er,{className:`pv-combobox`,"aria-label":n.owner,children:(0,J.jsx)(Xn,{placeholder:n.chooseOwner})}),(0,J.jsx)(tr,{search:n.byName,empty:n.none,foot:(0,J.jsx)(re,{tone:`plain`,size:`small`,leading:(0,J.jsx)(V,{icon:e}),className:`pv-combobox__add`,children:n.invite}),children:e=>(0,J.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]})}),(0,J.jsx)(R,{title:n.scene,note:n.sceneNote,code:{ja:`import { User } from "lucide-react";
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
</div>`},children:(0,J.jsxs)(`div`,{className:`pv-combobox-scene`,children:[(0,J.jsxs)(Yn,{multiple:!0,items:i,value:a,onValueChange:o,children:[(0,J.jsx)(Qn,{"aria-label":n.guests,placeholder:n.addGuest,children:e=>e.map(e=>(0,J.jsx)($n,{children:e.label},e.value))}),(0,J.jsx)(tr,{children:e=>(0,J.jsx)(nr,{value:e,icon:t,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{children:n.sendTo(a.length)})]})})]})}export{ar as default,rr as meta};