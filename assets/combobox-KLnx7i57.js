import{t as e}from"./plus-DVoChh8B.js";import{$a as t,Ac as n,An as r,As as i,Bi as a,Bn as o,Bs as s,Ca as c,Ci as l,Co as u,Da as d,Dn as f,Do as p,Ds as m,Ea as h,Eo as g,Fa as _,Fc as v,Fo as y,Ga as b,Go as x,Gs as ee,Hs as S,Ic as C,In as w,Io as T,Jo as E,Ka as D,Ks as te,Lc as ne,Ls as re,Ma as ie,Mn as O,Mo as k,Ms as ae,Nn as A,No as oe,Ns as j,Oa as M,On as se,Os as ce,Pa as le,Po as ue,Ps as N,Qo as de,Qs as fe,Rc as pe,Rn as me,Sa as he,Si as ge,Ta as _e,Ti as ve,To as ye,Ts as be,Ua as xe,Us as Se,Vs as Ce,Wo as we,Ws as Te,Xi as Ee,Xo as De,Xs as P,Yo as Oe,Ys as ke,Zs as Ae,_o as je,_t as Me,ao as Ne,at as Pe,bi as Fe,bo as Ie,cc as Le,co as Re,ct as ze,dc as Be,dt as Ve,ec as He,ei as Ue,eo as We,es as Ge,fc as Ke,ft as qe,go as Je,gt as Ye,hc as Xe,ho as Ze,ht as F,ic as I,io as Qe,is as $e,jn as et,jo as tt,ka as nt,kn as rt,lo as it,lt as at,mc as ot,mo as st,mt as ct,ni as lt,no as ut,o as dt,oo as ft,os as pt,ot as mt,pc as ht,po as gt,pr as _t,ps as vt,pt as yt,qa as bt,qo as xt,qs as St,rc as Ct,ro as wt,rs as L,s as Tt,sc as R,so as Et,st as Dt,tc as Ot,to as kt,uc as At,uo as jt,ut as Mt,va as Nt,vi as Pt,vo as Ft,wa as It,wi as Lt,xa as Rt,xi as zt,xo as Bt,ya as Vt,yc as z,yi as B,yo as Ht,zn as Ut,zo as Wt}from"./index-B-A9dfol.js";var V={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};V.node;var Gt=v(V),H=new Map;function Kt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${_t(t)}|${JSON.stringify(r)}`,a=H.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=O(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=O(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=O(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return H.set(i,s),s}var U=pe(ne(),1),qt=`⁠`;function W(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Jt(e=!0){let t=pt(),n=U.useRef(null);return U.useEffect(()=>{if(!e||St)return;let r=n.current;if(r==null)return;let i=W(r);if(i==null)return;let a=i.data,o=`${a}${qt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function Yt(e,t,n,r,i,a,o,s,c,l=2){let u=it(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return jt(n.current,u)?void 0:u}var Xt=U.createContext(void 0),Zt=U.createContext(void 0),Qt=U.createContext(!1),$t=U.createContext(``),en=U.createContext(!1);function G(){let e=U.useContext(Xt);if(!e)throw Error(ke(22));return e}function K(){let e=U.useContext(Zt);if(!e)throw Error(ke(24));return e}function q(){return U.useContext($t)}function tn(){return U.useContext(Qt)}function nn(){return U.useContext(en)}var rn={...ze,items:e=>e.items,hasNullItemLabel:(e,t)=>t?se(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>at(t,e,n)):at(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>p.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},an=class extends Dt{interactions=on(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function on(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function J(e){return e==null?void 0:`${e}-popup`}function sn(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function cn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var ln=Kt;function un(e,t,n){let r=e.get(t);if(r!==void 0||n===Mt)return r;for(let[r,i]of e)if(at(r,t,n))return i}var Y=Ct();function dn(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:r=null,selectedValue:i,onSelectedValueChange:a,defaultInputValue:l,inputValue:u,open:d,defaultOpen:p=!1,selectionMode:m,name:h,form:_,disabled:v=!1,readOnly:y=!1,required:b=!1,inputRef:ee,grid:C=!1,items:w,filteredItems:T,filter:D,filterQuery:te,openOnInputClick:ne=!0,autoHighlight:re=!1,keepHighlight:ie=!1,highlightItemOnHover:k=!0,loopFocus:ae=!0,itemToStringLabel:oe,itemToStringValue:j,isItemEqualToValue:M=Mt,virtualized:se=!1,inline:ce=!1,fillInputOnItemPress:le=!0,modal:ue=!1,limit:N=-1,autoComplete:pe=`list`,formAutoComplete:ge,locale:_e,submitOnItemClick:ve=!1}=e,{clearErrors:be}=Nt(),{setDirty:xe,validityData:Te,setFilled:De,name:Ne,disabled:Pe,setTouched:Fe,setFocused:Ie,validationMode:ze,validation:He,setValidityData:Ue}=nt(),We=wt(),Xe=It({id:t}),Ze=ln({locale:_e}),F=Array.isArray(w)?null:w;if(F&&typeof F.label!=`function`)throw Error(ke(100));let I=F?F.data:w,Qe=F?.value,et=Qe?void 0:I,it=U.useMemo(()=>{if(!T||!Qe)return;let e=f(T),t=e.map(Qe),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return un(n,r,i)}}},[T,Qe]),lt=U.useMemo(()=>F?e=>F.label(e,M,e=>{let t=it?.findItem(e,M);return t==null?O(e,oe):F.itemLabel(t)}):oe,[F,oe,it,M]),ut=U.useMemo(()=>F?Object.assign(e=>F.itemLabel(e),{selected:e=>O(e,lt)}):oe,[F,lt,oe]);function dt(e){return O(e,lt)}let[ft,pt]=U.useState(!1),[_t,vt]=U.useState(null),bt=U.useRef(_t),St=U.useRef([]),Ct=U.useRef([]),Tt=U.useRef(null),R=U.useRef(null),Dt=U.useRef(null),kt=U.useRef(null),jt=U.useRef(null),Pt=U.useRef(null),Lt=U.useRef(!1),Rt=U.useRef(null),zt=U.useRef(null),Bt=U.useRef(null),z=ot(()=>({index:-1,query:null})).current,B=U.useRef(null),Ut=U.useRef([]),Wt=U.useRef(null),V=Pe||v,Gt=Ne??h,H=m===`multiple`,Kt=m===`single`,qt=u!==void 0||l!==void 0,W=I!==void 0,Jt=T!==void 0,G=W||Jt,K;K=re===`always`?`always`:re?`input-change`:!1;let[q,tn]=he({controlled:i,default:H?r??At:r,name:`Combobox`,state:`selectedValue`}),nn=U.useMemo(()=>D===null?()=>!0:D===void 0?sn(Ze,ut):D,[D,Ze,ut]),on=ot(()=>qt?l??``:Kt?dt(q):``).current,[J,dn]=he({controlled:u,default:on,name:`Combobox`,state:`inputValue`}),fn={id:Xe,selectedValue:q,items:et,inline:ce,selectionMode:m,name:Gt,form:_,disabled:V,readOnly:y,required:b,grid:C,virtualized:se,openOnInputClick:ne,itemToStringLabel:lt,modal:ue,autoHighlight:K,isItemEqualToValue:M,submitOnItemClick:ve,hasInputValue:qt},pn=ot(()=>({target:Tt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=Ht({open:d,defaultOpen:p,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new an({...ye(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Be,id:Xe,selectionMode:m,disabled:V,readOnly:y,isItemEqualToValue:M},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:m===`none`,instantType:void 0,adaptiveOrigin:void 0},{...g(),handleUnmount:Ke,setInputValue:Ke,setSelectedValue:Ke,setIndices:Ke,handleSelection:Ke,forceMount:Ke,requestSubmit:Ke,listRef:St,labelsRef:Ct,popupRef:Tt,emptyRef:Pt,inputRef:R,startDismissRef:kt,endDismissRef:jt,chipsContainerRef:Rt,clearRef:zt,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:Bt},rn),pn),hn=rt(I),gn=!Z&&_t!==null?_t:String(J).trim(),_n=Kt?dt(q):``,vn=Kt&&!ft&&gn!==``&&cn(Ze,_n,gn),yn=te??gn,bn=vn?``:yn,xn=W&&Jt&&vn&&(!F||F.hasValue(q,M)),Sn=U.useMemo(()=>I?f(I):At,[I]),Cn=U.useMemo(()=>{if(T&&!xn)return T;if(!I)return At;if(hn){let e=I,t=[],n=0;for(let r of e){if(N>-1&&n>=N)break;let e=N>-1?N-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;nn(t,bn,ut)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return N>-1?Sn.slice(0,N):Sn;let e=[];for(let t of Sn){if(N>-1&&e.length>=N)break;nn(t,bn,ut)&&e.push(t)}return e},[T,xn,I,hn,bn,N,nn,ut,Sn]),Q=U.useMemo(()=>{if(it&&Cn===T)return it.values;let e=f(Cn);return Qe?e.map(e=>Qe(e)):e},[Cn,T,it,Qe]);Me(()=>{ce&&Z&&W&&m!==`none`&&X.set(`selectedIndex`,qe(Q,q,M,H))});let wn=m===`none`?J:q,Tn=U.useMemo(()=>m===`none`?wn:Array.isArray(q)?q.map(e=>A(e,j)):A(q,j),[wn,j,m,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!qt&&!Nn,In=Fn&&!ft,Ln=G&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&J===_n,zn=Je(An),{openMethod:Bn,triggerProps:Vn}=Et(Z),Hn=Ae(()=>Tn);Vt(Nn?zn:R,Xe,wn,Hn,!V,h);let Un=Ae(()=>{I?Ct.current=Q.map(dt):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===Ge,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:de,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,$e(a,i,{index:n})),o?.(t)}let Gn=Ae(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=Ae((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Lt.current=n.reason===x,n.reason===`input-change`){Z&&_t!==null&&vt(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&pt(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=Tt.current;for(let t of fe(n.firstElementChild??n)){if(!Ot(t)||(e?!S(e,t):t.getAttribute(`role`)===`dialog`))break;if(Ee(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=Ae(e=>{let t=!e&&Nn&&!$&&J!==``&&(String(J).trim()===_t||J===_n);!e&&(t||J===``||Rn)&&pt(!1),vt(null),t&&Kn(``,L(x))}),Jn=Ae((t,n)=>{if(n.reason===`escape-key`&&W&&Q.length===0&&!Pt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&_t!==null&&qn(n.reason===we),!t&&ft&&(Kt?($||vt(gn),gn===``&&pt(!1)):H&&($||vt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,L(x,n.event,void 0,{isItemPress:n.reason===E})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Fe(!0),Ie(!1),ze===`onBlur`))){let e=m===`none`?J:q;He.commit(e)}}),Yn=Ae((e,t)=>{a?.(e,t),t.isCanceled||(tn(e),(m===`none`&&Tt.current&&le||Kt&&!X.state.inputInsidePopup)&&Kn(dt(e),L(t.reason,t.event)))}),Xn=Ae((e,t)=>{let n=Se(e),r=Bt.current??e;Bt.current=null;let i=L(E,r),a=Ce(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(H){let e=Array.isArray(q)?q:[],n=Ye(e,t,M),r=n?ct(e,t,M):[...e,t];if(Yn(r,i),i.isCanceled||!(R.current&&R.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,L(x,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=Ae(()=>{let e=Dt.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=Ae(()=>{if(pt(!1),vt(null),Gn(m===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||H&&!Lt.current){let e=Kt&&!X.state.inputInsidePopup?dt(q):``;R.current&&R.current.value!==e&&Kn(e,L(e===``?x:de))}}),$n=U.useMemo(()=>$&&On?{current:Ce(On,`[role="dialog"]`)}:Tt,[$,On]);P(()=>{pn.target=$n},[pn,$n]),P(function(){let e=bt.current!==null&&_t===null;if(bt.current=_t,Z&&(!e||!W)||(Z||(Wt.current=null),m===`none`))return;let t=W?Q:Ut.current;Gn({selectedIndex:qe(t,q,M,H)})},[Z,_t,q,m,H,W,Q,M,Gn]),P(()=>{I&&(Ut.current=Q,St.current.length=Q.length)},[I,Q]),P(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=Ae(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=G?Q:Ut.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=R.current;!K||String(J).trim()===``||$&&K!==`always`&&(!t||s(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!G)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(J).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||R.current&&R.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=G?Q:Ut.current,i=Ve(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?qe(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,de);return}let r=e[n],i=z.value,a=at(r,i,M);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=Ve(Q,i,M);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,de),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,de)});P(er,[En,K,er,z,Ln,G,Q,$,Z,$n,X,J]),P(()=>{De(m===`none`?String(J)!==``:H?Array.isArray(q)&&q.length>0:q!=null)},[De,m,J,q,H]),U.useEffect(()=>{W&&K&&Q.length===0&&Gn({activeIndex:null})},[W,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(on)&&!Rn&&pt(!0)}function nr(){Z&&_t!==null&&qn(!1)}let rr=!1;function ir(){!rr&&J!==_n&&(rr=!0,Kn(_n,L(de)))}function ar(){m!==`none`&&(be(Gt),xe(yt(q,Te.initialValue,M)),He.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){m===`none`&&(be(Gt),xe(J!==Te.initialValue),He.change(J))}Re(gn,tr),Re(Z,nr),Re(q,ar),Re(_n,or),Re(I,or),Re(J,sr);let cr=C?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=U.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=y?`none`:pe),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,pe,y]),pr=je(X.interactions,{enabled:!V&&ne,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:xt}),mr=tt(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Se(e);return!S(An,t)&&!S(zt.current,t)&&!S(Rt.current,t)&&!S(Mn,t)}}),hr=o(X.interactions,{enabled:!V,id:Xe,listRef:St,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:ae,allowEscape:ae&&!K,focusItemOnOpen:ft||m===`none`&&!K?!1:`auto`,focusItemOnHover:k,resetOnPointerLeave:!ie,orientation:C?`horizontal`:void 0,rtl:We===`rtl`,disabledIndices:At,grid:C?Yt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(H?!yt(q,r,M):at(q,r,M)))||Gn({activeIndex:e,type:n&&!t?Oe:me(t),event:t?.nativeEvent})}}),gr=U.useMemo(()=>Le(hr.reference,{onKeyDown(e){C&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,C,X]),_r=U.useMemo(()=>Le(Ft,mr.floating),[mr.floating]),vr=U.useMemo(()=>Le(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=U.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Be,id:Xe,selectionMode:m,disabled:V,readOnly:y,isItemEqualToValue:M}},[hr.item,Xe,m,V,y,M]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Me(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};P(()=>{X.update({...xr,inputOwnsFormValue:m===`none`&&(ce||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=ht(ee,He.inputRef,Dt),Cr=U.useMemo(()=>({hasItems:W,filteredItems:Cn,flatFilteredValues:Q}),[W,Cn,Q]),wr=U.useMemo(()=>Array.isArray(wn)?``:A(wn,j),[wn,j]),Tr=H&&Array.isArray(q)&&q.length>0,Er=!H&&!(m===`none`&&Pn),Dr=Er?Gt:void 0,Or=U.useMemo(()=>!H||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=A(e,j);return(0,Y.jsx)(`input`,{type:`hidden`,form:_,name:Gt,value:t,disabled:V},t)}),[H,q,_,Gt,j,V]),kr=(0,Y.jsxs)(U.Fragment,{children:[e.children,(0,Y.jsx)(`input`,{...He.getValidationProps(V,{onFocus(){Nn?An?.focus():(R.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||y)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=L(de,e.nativeEvent),i=()=>Ut.current.findIndex(e=>A(e,j).toLowerCase()===n||dt(e).toLowerCase()===n);function a(){if(m===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=Ct.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),I&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:Xe&&Dr==null?`${Xe}-hidden-input`:void 0,form:_,name:Dr,type:mt(Ue!==Ke,Gt,ge,b,ee),autoComplete:ge,disabled:V,required:b&&!Tr,readOnly:y,value:wr,ref:Sr,style:Dr?gt:st,onInvalid:c,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,Y.jsx)(Xt.Provider,{value:X,children:(0,Y.jsx)(Qt.Provider,{value:W,children:(0,Y.jsx)(Zt.Provider,{value:Cr,children:(0,Y.jsx)($t.Provider,{value:J,children:(0,Y.jsx)(en.Provider,{value:V,children:kr})})})})})}function fn(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,Y.jsx)(dn,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function pn(e){let{children:t,placeholder:n}=e,i=G(),a=i.useState(`itemToStringLabel`),o=i.useState(`selectedValue`),s=i.useState(`items`),c=i.useState(`selectionMode`)===`multiple`,l=i.useState(`hasSelectedValue`),u=!l&&n!=null&&t==null,d=i.useState(`hasNullItemLabel`,u),f=null;return f=typeof t==`function`?t(o):t??(!l&&n!=null&&!d?n:c&&Array.isArray(o)?r(o,s,a):et(o,s,a)),(0,Y.jsx)(U.Fragment,{children:f})}var X=`data-popup-side`,Z=`data-list-empty`,mn={...j,..._,popupSide:e=>e?{[X]:e}:null,listEmpty:e=>e?{[Z]:``}:null},hn=U.createContext(void 0);function gn(){return U.useContext(hn)}var _n=U.createContext(void 0);function vn(e){let t=U.useContext(_n);if(t===void 0&&!e)throw Error(ke(21));return t}var yn=U.forwardRef(function(e,t){let n=G(),{buttonRef:r,getButtonProps:i}=ce({native:!1}),a=ht(t,r);function o(e){n.setOpen(!1,L(T,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,Y.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:gt})});function bn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function xn(){return K().filteredItems.length===0}function Sn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function Cn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Q(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var wn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:a,style:o,...s}=e,{state:c,disabled:l,setTouched:u,validationMode:f,validation:p}=nt(),{labelId:m}=_e(),g=gn(),_=!!vn(!0),v=G(),y=q(),b=wt(),S=v.useState(`required`),C=nn(),w=v.useState(`readOnly`),T=v.useState(`name`),E=v.useState(`form`),D=v.useState(`selectionMode`),ne=v.useState(`autoHighlight`),re=v.useState(`inputProps`),ie=v.useState(`triggerProps`,!0),O=v.useState(`open`),ae=v.useState(`mounted`),A=v.useState(`selectedValue`),oe=v.useState(`id`),j=v.useState(`inline`),se=v.useState(`modal`),ce=!!ne,ue=bn(v),N=l||C||i,fe=xn(),pe=h(N,v.context.inputRef),he=_||j,ge=!he||se,ve=Ze(a??(he?void 0:oe)),ye=_?le:c,[be,xe]=U.useState(null),Se=U.useRef(!1),Ce=U.useRef(null);P(()=>{O||(Ce.current=null)},[O]);let Te=D===`none`&&!_,Ee=Ae(e=>{let t=_||v.state.inline;t&&!v.state.hasInputValue&&v.context.setInputValue(``,L(de)),v.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Te})}),De=_?s:p.getValidationProps(N,s);function Oe(e){v.context.setIndices({activeIndex:null,selectedIndex:null,type:me(e),event:e})}let ke={...ye,open:O,disabled:N,readOnly:w,popupSide:ue,listEmpty:fe},je=R(`input`,e,{state:ke,ref:[t,v.context.inputRef,Ee],props:[re,ie,{value:be??y,"aria-readonly":w||void 0,"aria-required":S||void 0,"aria-labelledby":m,disabled:N,readOnly:w,required:D===`none`?S:void 0,form:E,...Te&&T&&{name:T},id:ve,onFocus(){if(pe(!0),!j)return;let e=Ce.current;Ce.current=null,e!=null&&Object.hasOwn(v.context.valuesRef.current,e)&&v.context.setIndices({activeIndex:e})},onBlur(){u(!0),pe(!1);let e=v.state.activeIndex;if(j&&e!==null&&ne!==`always`&&(Ce.current=e,v.context.setIndices({activeIndex:null})),f===`onBlur`){let e=D===`none`?y:A;p.commit(e)}},onCompositionStart(e){te||(Se.current=!0,xe(e.currentTarget.value))},onCompositionEnd(e){Se.current=!1;let t=e.currentTarget.value;xe(null),v.context.setInputValue(t,L(we,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=Se.current||!r;function a(e){!w&&!N&&e&&i&&(v.setOpen(!0,L(we,t)),ce||Oe(t))}if(Se.current){let n=e.currentTarget.value;xe(n),n===``&&!v.state.openOnInputClick&&!v.state.inputInsidePopup&&v.setOpen(!1,L(x,t));let r=n.trim(),i=ce&&r!==``;a(r),O&&v.state.activeIndex!==null&&!i&&Oe(t);return}let o=L(we,t);if(v.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=L(x,t);s&&!v.state.inputInsidePopup&&(D===`single`&&v.context.setSelectedValue(null,c),v.state.openOnInputClick||v.setOpen(!1,c)),a(e.currentTarget.value.trim()),O&&v.state.activeIndex!==null&&!ce&&Oe(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(N||w){w&&e.key===`Enter`&&O&&v.state.activeIndex!==null&&k(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=b===`rtl`;if(e.key===`Home`){k(e);let n=ee&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){k(e);let i=ee&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!ae&&e.key===`Escape`){let t=D===`multiple`&&Array.isArray(A)?A.length===0:A===null,n=L(Wt,e.nativeEvent),r=D===`multiple`?[]:null;v.context.setInputValue(``,n),v.context.setSelectedValue(r,n),t||v.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(A)&&A.length>0){let t=g.current.length,n=t>0?t-1:A.length-1,r=A.filter((e,t)=>t!==n);Oe(e.nativeEvent),v.context.setSelectedValue(r,L(de,e.nativeEvent))}else if(g&&e.key===Sn(b)[0]&&(t.selectionStart??0)===0&&A.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&O&&t.value===``)k(e),v.state.activeIndex!==null&&Q(v,v.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&O){let t=v.state.activeIndex,n=e.nativeEvent;if(t===null){if(j)return;v.setOpen(!1,L(de,n));return}k(e),Q(v,t,n)}}}},De],stateAttributesMapping:mn}),Me=_?(0,Y.jsx)(M.Provider,{value:d,children:je}):je;return(0,Y.jsxs)(U.Fragment,{children:[O&&ge&&(0,Y.jsx)(yn,{ref:v.context.startDismissRef}),Me]})});function Tn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let a=Se(e.nativeEvent),o=He(a)?a:null;o&&!S(e.currentTarget,o)||o!==e.currentTarget&&(r?.(o)||i(o,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,L(xt,e.nativeEvent))))}var En=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=nt(),s=G(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=bn(s),m=l,h=xn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return R(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Tn(e,s,m,e=>S(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:mn})}),Dn=U.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:o,style:s,...c}=e,{state:l,disabled:u,setTouched:d,validationMode:f,validation:p}=nt(),{labelId:m}=_e(),g=G(),_=g.useState(`selectionMode`),v=nn(),y=g.useState(`readOnly`),b=g.useState(`required`),x=g.useState(`positionerElement`),ee=g.useState(`listElement`),C=g.useState(`popupElementId`),T=g.useState(`triggerProps`,!0),E=g.useState(`inputInsidePopup`),D=g.useState(`id`),te=g.useState(`labelId`),ne=g.useState(`open`),re=g.useState(`selectedValue`),ie=g.useState(`activeIndex`),O=g.useState(`selectedIndex`),ae=g.useState(`hasSelectedValue`),A=q(),j=pt(),M=u||v||a,se=xn(),le=bn(g),ue=U.useRef(null),N=h(M,ue);It({id:E?o:void 0});let fe=E?o??D:o,pe=Pe(m,te),me;ne&&E?me=C??J(D):ne&&(me=ee?.id);let he=U.useRef(``);function ge(e){he.current=e.pointerType}let{reference:ve}=Ut(g.interactions,{enabled:!ne&&!y&&!v&&_===`single`,listRef:g.context.labelsRef,activeIndex:ie,selectedIndex:O,onMatch(e){let t=g.context.valuesRef.current[e];t!==void 0&&g.context.setSelectedValue(t,L(de))}}),{reference:ye}=je(g.interactions,{enabled:!v,event:`mousedown`,stickIfOpen:!1}),{buttonRef:be,getButtonProps:xe}=ce({native:i,disabled:M}),Ce={...l,readOnly:y,open:ne,disabled:M,popupSide:le,listEmpty:se,placeholder:_!==`none`&&!ae},we=g.useStateSetter(`triggerElement`);return R(`button`,e,{ref:[t,be,ue,we],state:Ce,props:[T,ye,ve,{id:fe,tabIndex:E?0:-1,role:E?`combobox`:void 0,"aria-expanded":ne,"aria-haspopup":E?`dialog`:`listbox`,"aria-controls":me,"aria-required":E&&b||void 0,"aria-readonly":E&&y||void 0,"aria-labelledby":pe,onPointerDown:ge,onPointerEnter:ge,onFocus(){N(!0),M||j.start(0,g.context.forceMount)},onBlur(e){if(!S(x,e.relatedTarget)&&(d(!0),N(!1),f===`onBlur`)){let e=_===`none`?A:re;p.commit(e)}},onMouseDown(e){if(M||(E||g.interactions.set(`anchorElement`,e.currentTarget),g.context.forceMount(),he.current!==`touch`&&(g.context.inputRef.current?.focus(),E||e.preventDefault()),ne))return;let t=Te(e.currentTarget);function n(e){let t=g.state.triggerElement;if(!t)return;let n=Se(e),r=g.state.positionerElement,i=g.state.listElement;S(t,n)||S(r,n)||S(i,n)||w(e,t)||g.setOpen(!1,L(oe,e))}E&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(k(e),g.setOpen(!0,L(De,e.nativeEvent)),g.context.inputRef.current?.focus())}},p.getValidationProps(M,c),xe],stateAttributesMapping:mn})}),On=U.createContext(null);function kn(e){let{children:t}=e,{filteredItems:n}=K(),r=U.useContext(On)||n;return(0,Y.jsx)(U.Fragment,{children:r.map(t)})}var An=U.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=G(),l=!!vn(!0),{filteredItems:u,hasItems:d}=K(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,y=u.length===0,b=c.useStateSetter(`positionerElement`),x=c.useStateSetter(`listElement`),ee=U.useMemo(()=>typeof o==`function`?n||=(0,Y.jsx)(kn,{children:o}):o,[o]),S={empty:y},C=c.useState(`defaultPopupId`),w=R(`div`,e,{state:S,ref:[t,x,l?null:b],props:[h,{children:ee,tabIndex:-1,id:C,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;k(e),Q(c,t,e.nativeEvent)}}},s]});if(g)return w;let T=d&&!_?void 0:c.context.labelsRef;return(0,Y.jsx)(Rt,{elementsRef:c.context.listRef,labelsRef:T,children:w})}),jn=U.createContext(void 0);function Mn(){let e=U.useContext(jn);if(e===void 0)throw Error(ke(20));return e}var $=U.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=G(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,Y.jsx)(jn.Provider,{value:n,children:(0,Y.jsx)(ft,{ref:t,...r})}):null}),Nn=U.forwardRef(function(e,t){let n=G(),r=Mn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),d=n.useState(`inputInsidePopup`),f=xn(),{element:p,positioning:m,open:h,mounted:g}=kt(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(d?s:l??c),collisionAvoidance:e.collisionAvoidance??u,lazyFlip:!0},state:{empty:f}});return We(h&&i,a===`touch`,o,s),P(()=>{n.set(`popupSide`,m.side)},[n,m.side]),(0,Y.jsxs)(_n.Provider,{value:m,children:[g&&i&&(0,Y.jsx)(Qe,{inert:Ne(!h),cutout:l??c??s}),p]})}),Pn=U.forwardRef(function(e,n){let{render:r,className:i,style:a,initialFocus:o,finalFocus:s,...c}=e,l=G(),u=vn(),d=l.useState(`mounted`),f=l.useState(`open`),p=l.useState(`openMethod`),m=l.useState(`instantType`),h=l.useState(`popupProps`),g=l.useState(`transitionStatus`),_=l.useState(`inputInsidePopup`),v=l.useState(`inputElement`),y=l.useState(`modal`),b=l.useState(`id`),x=xn(),ee=c.id??(_?J(b):void 0);P(()=>(l.set(`popupElementId`,l.context.popupRef.current?.id||ee),()=>{l.set(`popupElementId`,void 0)}),[l,ee]),Ie({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}});let C={open:f,side:u.side,align:u.align,anchorHidden:u.anchorHidden,transitionStatus:g,empty:x,instant:m},w=R(`div`,e,{state:C,ref:[n,l.context.popupRef,l.useStateSetter(`popupElement`)],props:[h,{id:ee,role:_?`dialog`:`presentation`,onFocus(e){let t=Se(e.nativeEvent);p!==`touch`&&(S(l.state.listElement,t)||t===e.currentTarget)&&l.context.inputRef.current?.focus()}},ut(g),c],stateAttributesMapping:ae}),T=o===void 0?_?e=>e===`touch`?l.context.popupRef.current:v:!1:o,E=s??(_?void 0:!1),D=!_||y;return(0,Y.jsx)(t,{store:l.interactions,disabled:!d,modal:D,openInteractionType:p,initialFocus:T,returnFocus:E,getInsideElements:()=>[l.context.startDismissRef.current,l.context.endDismissRef.current],children:(0,Y.jsxs)(U.Fragment,{children:[w,D&&(0,Y.jsx)(yn,{ref:l.context.endDismissRef})]})})}),Fn=U.createContext(void 0),In=U.createContext(!1);function Ln(){return U.useContext(In)}var Rn=pe(C(),1);function zn(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=ie({guess:!0,index:l}),m=G(),h=Ln(),g=tn(),{props:_,id:v,selectionMode:y,disabled:b,readOnly:x,isItemEqualToValue:ee}=m.useState(`itemRoot`),S=b||u,C=y!==`none`,w=l??i??p.index,T=w!==-1,E=m.useState(`isActive`,w),D=m.useState(`isSelected`,c),te=U.useRef(null),ne=v!=null&&T?`${v}-${w}`:void 0,re=!!D&&C;P(()=>{if(!T||!r&&l==null)return;let e=m.context.listRef.current;return e[w]=te.current,()=>{delete e[w]}},[T,r,w,l,m]),P(()=>{if(!T||g)return;let e=m.context.valuesRef.current;return e[w]=c,()=>{delete e[w]}},[T,g,w,c,m]),P(()=>{if(!T||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=F(w,c,m.context.valuesRef.current,e,ee,t):at(c,e,ee)&&(t=w),m.set(`selectedIndex`,t)},[T,g,m,w,c,ee]);let{getButtonProps:O,buttonRef:k}=ce({disabled:S,focusableWhenDisabled:!0,native:d,composite:!0}),ae={disabled:S,selected:re,highlighted:E};function A(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(Rn.flushSync(t),m.context.requestSubmit()):t()}let oe={id:ne,role:h?`gridcell`:`option`,"aria-selected":C?re:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){S||x||A(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,S||x||e.button!==0||t||!E||A(e.nativeEvent)}},j=R(`div`,t,{ref:[k,n,p.ref,te],state:ae,props:[_,oe,f,O]});return(0,Y.jsx)(Fn.Provider,{value:re,children:j})}function Bn(e){let{componentProps:t,forwardedRef:n}=e,r=G().useState(`isItemEqualToValue`),{flatFilteredValues:i}=K(),a=t.value??null,o=Ve(i,a,r);return(0,Y.jsx)(zn,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Vn=U.memo(U.forwardRef(function(e,t){let n=G().useState(`virtualized`);return n&&e.index==null?(0,Y.jsx)(Bn,{componentProps:e,forwardedRef:t}):(0,Y.jsx)(zn,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Hn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=o.useState(`hasSelectionChips`),c=U.useRef([]),l=R(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Be,{onMouseDown(e){Tn(e,o,o.state.disabled)}},a]});return(0,Y.jsx)(hn.Provider,{value:c,children:(0,Y.jsx)(Rt,{elementsRef:c,children:l})})}),Un=U.createContext(void 0);function Wn(){let e=U.useContext(Un);if(e===void 0)throw Error(ke(17));return e}var Gn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=gn(),c=wt(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=ie();function m(e){let t=p,[n,r]=Sn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=Cn(p,d.length),k(e),Rn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Oe,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),L(de,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(k(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(k(e),Rn.flushSync(()=>{o.setOpen(!0,L(De,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=R(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,Y.jsx)(Un.Provider,{value:p,children:h})}),Kn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=G(),l=Wn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=ce({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function v(e){let t=e.nativeEvent,n=L(ue,t),r=c.state.activeIndex;if(r!=null){let e=Ve(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:me(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return R(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){v(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||v(e).isPropagationAllowed||k(e)}},s,g]})}),qn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=K(),c=G(),l=Jt(),u=s.length===0?a:null;return R(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Jn={...re,...N},Yn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=nt(),u=G(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),h=u.useState(`selectedValue`),g=u.useState(`hasSelectionChips`),_=q(),v=!1;v=d===`none`?_!==``:d===`single`?h!=null:g;let b=l||f||i,{buttonRef:x,getButtonProps:ee}=ce({native:a,disabled:b}),{mounted:S,transitionStatus:C,setMounted:w}=Bt(v),T={disabled:b,visible:v,open:m,transitionStatus:C};Ie({open:v,ref:u.context.clearRef,onComplete(){v||w(!1)}});let E=R(`button`,e,{state:T,ref:[t,x,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||p)return;let t=me(e);u.context.setInputValue(``,L(y,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(h)?[]:null,L(y,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,ee],stateAttributesMapping:Jn});return o||S?E:null}),Xn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Zn({autoHighlight:e=!0,...t}){return(0,Y.jsx)(xe,{children:(0,Y.jsx)(fn,{autoHighlight:e,...t})})}var Qn=pn;function $n({size:e=`regular`,leading:t,clearable:r=!0,clearLabel:i,openLabel:o,className:s,style:c,ref:l,...u}){let d=a(Xn,{clear:i,open:o});return(0,Y.jsx)(En,{className:I(`ui-combobox`,s),style:c,render:(0,Y.jsx)(Pt,{size:e,leading:t,trailing:(0,Y.jsxs)(Y.Fragment,{children:[r&&(0,Y.jsx)(Yn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":d.clear,children:(0,Y.jsx)(vt,{icon:Xe,size:B[e]})}),(0,Y.jsx)(Dn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${m}`,"aria-label":d.open,children:(0,Y.jsx)(vt,{icon:n,size:B[e]})})]})}),children:(0,Y.jsx)(wn,{ref:bt(l),className:`ui-field-box__control`,...u})})}function er({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=bt(i);return(0,Y.jsx)(En,{className:I(`ui-combobox-chips`,n),style:r,render:(0,Y.jsx)(Pt,{size:`large`}),children:(0,Y.jsx)(Hn,{className:`ui-combobox-chips__row`,children:(0,Y.jsx)(pn,{children:n=>(0,Y.jsxs)(Y.Fragment,{children:[e(n),(0,Y.jsx)(wn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function tr({removeLabel:e,className:t,children:n,...r}){let i=a(Xn,{remove:e});return(0,Y.jsxs)(Gn,{className:I(`ui-combobox-chip ui-holder`,t),...r,children:[(0,Y.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,Y.jsx)(Kn,{className:`ui-combobox-chip__remove ui-hover-fade ${m}`,"aria-label":i.remove,children:(0,Y.jsx)(vt,{icon:Xe,size:12})})]})}function nr({size:e=`regular`,leading:t,className:r,children:i,ref:a,...o}){return(0,Y.jsxs)(Dn,{ref:bt(a),className:Fe(e,r),...o,children:[t,(0,Y.jsx)(`span`,{className:`ui-field-trigger__value`,children:i}),(0,Y.jsx)(vt,{icon:n,className:`ui-field-trigger__icon`})]})}function rr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:o,container:s,className:c,children:l,...u}){let d=a(Xn),[f,p]=b();return(0,Y.jsx)($,{container:D(s),children:(0,Y.jsx)(Nn,{ref:p,className:I(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,Y.jsxs)(Pn,{className:Lt(c),...u,children:[r!==void 0&&(0,Y.jsx)(Pt,{className:`ui-combobox-search`,leading:(0,Y.jsx)(vt,{icon:z}),children:(0,Y.jsx)(wn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,Y.jsx)(qn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,Y.jsx)(ge,{children:(0,Y.jsx)(An,{className:`ui-option-list`,children:l})}),o!==void 0&&(0,Y.jsx)(`div`,{className:`ui-combobox-foot`,children:o})]})})})}function ir({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,Y.jsx)(Vn,{className:l(r),...a,children:(0,Y.jsx)(zt,{icon:e,tag:t,description:n,text:ve(i),label:i})})}var ar={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},or=Ue({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,empty:`空`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,empty:`空`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,empty:`Empty`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function sr(){let t=lt(or),n=t.cities,r=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}],[i,a]=(0,U.useState)(r.slice(0,2));return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Tt,{title:t.typing,note:t.typingNote,code:{ja:`import {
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
</Combobox>`},children:[(0,Y.jsx)(dt,{label:t.empty,children:(0,Y.jsxs)(Zn,{items:n,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city,placeholder:t.enterCity}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(dt,{label:t.chosen,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[4],children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(dt,{label:t.disabled,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[9],disabled:!0,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})})]}),(0,Y.jsx)(Tt,{title:t.inside,note:t.insideNote,code:{ja:`import { Plus, User } from "lucide-react";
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
</Combobox>`},children:(0,Y.jsxs)(Zn,{items:r,defaultValue:r[2],children:[(0,Y.jsx)(nr,{className:`pv-combobox`,"aria-label":t.owner,children:(0,Y.jsx)(Qn,{placeholder:t.chooseOwner})}),(0,Y.jsx)(rr,{search:t.byName,empty:t.none,foot:(0,Y.jsx)(be,{tone:`plain`,size:`small`,leading:(0,Y.jsx)(vt,{icon:e}),className:`pv-combobox__add`,children:t.invite}),children:e=>(0,Y.jsx)(ir,{value:e,icon:Gt,description:e.team,children:e.label},e.value)})]})}),(0,Y.jsx)(Tt,{title:t.scene,note:t.sceneNote,code:{ja:`import { User } from "lucide-react";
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