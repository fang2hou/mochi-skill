import{t as e}from"./plus-D8fLrKLF.js";import{$a as t,Ac as n,An as r,As as i,Bi as a,Bn as o,Bs as s,Ca as c,Ci as l,Co as u,Da as d,Do as f,Ds as p,Ea as m,Eo as h,Fa as g,Fc as _,Fo as v,Ga as y,Go as b,Gs as ee,Hs as x,Ic as S,Io as te,Jo as C,Ka as w,Ks as T,Lc as ne,Ln as re,Ls as ie,Ma as ae,Mn as oe,Mo as E,Ms as D,Nn as se,No as O,Ns as k,Oa as ce,On as le,Os as ue,Pa as de,Pc as fe,Pn as pe,Po as A,Ps as me,Qo as j,Qs as he,Sa as ge,Si as _e,Ta as ve,Ti as ye,To as be,Ts as xe,Ua as Se,Us as Ce,Vn as we,Vs as Te,Wo as Ee,Ws as De,Xi as Oe,Xo as ke,Xs as M,Yo as Ae,Ys as je,Zs as N,_o as Me,_t as Ne,ao as Pe,at as Fe,bi as Ie,bo as Le,cc as Re,co as ze,ct as Be,dc as Ve,dt as He,ec as Ue,ei as We,eo as Ge,es as Ke,fc as qe,ft as Je,go as Ye,gt as Xe,hc as Ze,ho as Qe,ht as P,ic as F,io as $e,is as et,jn as tt,jo as nt,ka as rt,kn as it,lo as at,lt as ot,mc as st,mo as ct,mr as lt,mt as ut,ni as dt,no as ft,o as pt,oo as mt,os as ht,ot as gt,pc as _t,po as vt,ps as yt,pt as bt,qa as xt,qo as St,qs as Ct,rc as wt,ro as Tt,rs as I,s as L,sc as R,so as Et,st as Dt,tc as Ot,to as kt,uc as At,uo as jt,ut as Mt,va as Nt,vi as Pt,vo as Ft,wa as It,wi as Lt,xa as Rt,xi as zt,xo as z,ya as Bt,yc as B,yi as Vt,yo as Ht,zn as Ut,zo as Wt}from"./index-tch2V-rW.js";var V={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};V.node;var Gt=fe(V),H=new Map;function Kt(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${lt(t)}|${JSON.stringify(r)}`,a=H.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=se(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=se(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=se(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return H.set(i,s),s}var U=ne(S(),1),qt=`⁠`;function W(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Jt(e=!0){let t=ht(),n=U.useRef(null);return U.useEffect(()=>{if(!e||Ct)return;let r=n.current;if(r==null)return;let i=W(r);if(i==null)return;let a=i.data,o=`${a}${qt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function Yt(e,t,n,r,i,a,o,s,c,l=2){let u=at(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return jt(n.current,u)?void 0:u}var Xt=U.createContext(void 0),Zt=U.createContext(void 0),Qt=U.createContext(!1),$t=U.createContext(``),en=U.createContext(!1);function G(){let e=U.useContext(Xt);if(!e)throw Error(je(22));return e}function K(){let e=U.useContext(Zt);if(!e)throw Error(je(24));return e}function q(){return U.useContext($t)}function tn(){return U.useContext(Qt)}function nn(){return U.useContext(en)}var rn={...Be,items:e=>e.items,hasNullItemLabel:(e,t)=>t?it(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>ot(t,e,n)):ot(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>f.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},an=class extends Dt{interactions=on(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function on(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function J(e){return e==null?void 0:`${e}-popup`}function sn(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function cn(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var ln=Kt;function un(e,t,n){let r=e.get(t);if(r!==void 0||n===Mt)return r;for(let[r,i]of e)if(ot(r,t,n))return i}var Y=wt();function dn(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:i=null,selectedValue:a,onSelectedValueChange:o,defaultInputValue:l,inputValue:u,open:d,defaultOpen:f=!1,selectionMode:p,name:m,form:g,disabled:_=!1,readOnly:v=!1,required:y=!1,inputRef:ee,grid:S=!1,items:te,filteredItems:w,filter:T,filterQuery:ne,openOnInputClick:re=!0,autoHighlight:ie=!1,keepHighlight:ae=!1,highlightItemOnHover:oe=!0,loopFocus:E=!0,itemToStringLabel:D,itemToStringValue:O,isItemEqualToValue:k=Mt,virtualized:ce=!1,inline:ue=!1,fillInputOnItemPress:de=!0,modal:fe=!1,limit:A=-1,autoComplete:me=`list`,formAutoComplete:_e,locale:ve,submitOnItemClick:ye=!1}=e,{clearErrors:xe}=Nt(),{setDirty:Se,validityData:De,setFilled:ke,name:Pe,disabled:Fe,setTouched:Ie,setFocused:Le,validationMode:Be,validation:Ue,setValidityData:We}=rt(),Ge=Tt(),Ze=It({id:t}),Qe=ln({locale:ve}),P=Array.isArray(te)?null:te;if(P&&typeof P.label!=`function`)throw Error(je(100));let F=P?P.data:te,$e=P?.value,tt=$e?void 0:F,it=U.useMemo(()=>{if(!w||!$e)return;let e=le(w),t=e.map($e),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return un(n,r,i)}}},[w,$e]),at=U.useMemo(()=>P?e=>P.label(e,k,e=>{let t=it?.findItem(e,k);return t==null?se(e,D):P.itemLabel(t)}):D,[P,D,it,k]),lt=U.useMemo(()=>P?Object.assign(e=>P.itemLabel(e),{selected:e=>se(e,at)}):D,[P,at,D]);function dt(e){return se(e,at)}let[ft,pt]=U.useState(!1),[mt,ht]=U.useState(null),yt=U.useRef(mt),xt=U.useRef([]),Ct=U.useRef([]),wt=U.useRef(null),L=U.useRef(null),R=U.useRef(null),Dt=U.useRef(null),kt=U.useRef(null),jt=U.useRef(null),Pt=U.useRef(!1),Lt=U.useRef(null),Rt=U.useRef(null),zt=U.useRef(null),z=st(()=>({index:-1,query:null})).current,B=U.useRef(null),Vt=U.useRef([]),Wt=U.useRef(null),V=Fe||_,Gt=Pe??m,H=p===`multiple`,Kt=p===`single`,qt=u!==void 0||l!==void 0,W=F!==void 0,Jt=w!==void 0,G=W||Jt,K;K=ie===`always`?`always`:ie?`input-change`:!1;let[q,tn]=ge({controlled:a,default:H?i??At:i,name:`Combobox`,state:`selectedValue`}),nn=U.useMemo(()=>T===null?()=>!0:T===void 0?sn(Qe,lt):T,[T,Qe,lt]),on=st(()=>qt?l??``:Kt?dt(q):``).current,[J,dn]=ge({controlled:u,default:on,name:`Combobox`,state:`inputValue`}),fn={id:Ze,selectedValue:q,items:tt,inline:ue,selectionMode:p,name:Gt,form:g,disabled:V,readOnly:v,required:y,grid:S,virtualized:ce,openOnInputClick:re,itemToStringLabel:at,modal:fe,autoHighlight:K,isItemEqualToValue:k,submitOnItemClick:ye,hasInputValue:qt},pn=st(()=>({target:wt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=Ht({open:d,defaultOpen:f,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new an({...be(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:Ve,id:Ze,selectionMode:p,disabled:V,readOnly:v,isItemEqualToValue:k},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:p===`none`,instantType:void 0,adaptiveOrigin:void 0},{...h(),handleUnmount:qe,setInputValue:qe,setSelectedValue:qe,setIndices:qe,handleSelection:qe,forceMount:qe,requestSubmit:qe,listRef:xt,labelsRef:Ct,popupRef:wt,emptyRef:jt,inputRef:L,startDismissRef:Dt,endDismissRef:kt,chipsContainerRef:Lt,clearRef:Rt,valuesRef:Vt,pointerDownItemRef:Wt,selectionEventRef:zt},rn),pn),hn=r(F),gn=!Z&&mt!==null?mt:String(J).trim(),_n=Kt?dt(q):``,vn=Kt&&!ft&&gn!==``&&cn(Qe,_n,gn),yn=ne??gn,bn=vn?``:yn,xn=W&&Jt&&vn&&(!P||P.hasValue(q,k)),Sn=U.useMemo(()=>F?le(F):At,[F]),Cn=U.useMemo(()=>{if(w&&!xn)return w;if(!F)return At;if(hn){let e=F,t=[],n=0;for(let r of e){if(A>-1&&n>=A)break;let e=A>-1?A-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;nn(t,bn,lt)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return A>-1?Sn.slice(0,A):Sn;let e=[];for(let t of Sn){if(A>-1&&e.length>=A)break;nn(t,bn,lt)&&e.push(t)}return e},[w,xn,F,hn,bn,A,nn,lt,Sn]),Q=U.useMemo(()=>{if(it&&Cn===w)return it.values;let e=le(Cn);return $e?e.map(e=>$e(e)):e},[Cn,w,it,$e]);Ne(()=>{ue&&Z&&W&&p!==`none`&&X.set(`selectedIndex`,Je(Q,q,k,H))});let wn=p===`none`?J:q,Tn=U.useMemo(()=>p===`none`?wn:Array.isArray(q)?q.map(e=>pe(e,O)):pe(q,O),[wn,O,p,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!qt&&!Nn,In=Fn&&!ft,Ln=G&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&J===_n,zn=Ye(An),{openMethod:Bn,triggerProps:Vn}=Et(Z),Hn=N(()=>Tn);Bt(Nn?zn:L,Ze,wn,Hn,!V,m);let Un=N(()=>{F?Ct.current=Q.map(dt):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===Ke,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:j,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,et(a,i,{index:n})),o?.(t)}let Gn=N(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Vt.current[n],n??-1,e.type||`none`,e.event)}),Kn=N((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Pt.current=n.reason===b,n.reason===`input-change`){Z&&mt!==null&&ht(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&pt(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=wt.current;for(let t of he(n.firstElementChild??n)){if(!Ot(t)||(e?!x(e,t):t.getAttribute(`role`)===`dialog`))break;if(Oe(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=N(e=>{let t=!e&&Nn&&!$&&J!==``&&(String(J).trim()===mt||J===_n);!e&&(t||J===``||Rn)&&pt(!1),ht(null),t&&Kn(``,I(b))}),Jn=N((t,n)=>{if(n.reason===`escape-key`&&W&&Q.length===0&&!jt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&mt!==null&&qn(n.reason===Ee),!t&&ft&&(Kt?($||ht(gn),gn===``&&pt(!1)):H&&($||ht(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,I(b,n.event,void 0,{isItemPress:n.reason===C})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(Ie(!0),Le(!1),Be===`onBlur`))){let e=p===`none`?J:q;Ue.commit(e)}}),Yn=N((e,t)=>{o?.(e,t),t.isCanceled||(tn(e),(p===`none`&&wt.current&&de||Kt&&!X.state.inputInsidePopup)&&Kn(dt(e),I(t.reason,t.event)))}),Xn=N((e,t)=>{let n=Ce(e),r=zt.current??e;zt.current=null;let i=I(C,r),a=Te(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(H){let e=Array.isArray(q)?q:[],n=Xe(e,t,k),r=n?ut(e,t,k):[...e,t];if(Yn(r,i),i.isCanceled||!(L.current&&L.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,I(b,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=N(()=>{let e=R.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=N(()=>{if(pt(!1),ht(null),Gn(p===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||H&&!Pt.current){let e=Kt&&!X.state.inputInsidePopup?dt(q):``;L.current&&L.current.value!==e&&Kn(e,I(e===``?b:j))}}),$n=U.useMemo(()=>$&&On?{current:Te(On,`[role="dialog"]`)}:wt,[$,On]);M(()=>{pn.target=$n},[pn,$n]),M(function(){let e=yt.current!==null&&mt===null;if(yt.current=mt,Z&&(!e||!W)||(Z||(Wt.current=null),p===`none`))return;let t=W?Q:Vt.current;Gn({selectedIndex:Je(t,q,k,H)})},[Z,mt,q,p,H,W,Q,k,Gn]),M(()=>{F&&(Vt.current=Q,xt.current.length=Q.length)},[F,Q]),M(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=N(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=G?Q:Vt.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=L.current;!K||String(J).trim()===``||$&&K!==`always`&&(!t||s(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!G)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(J).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||L.current&&L.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=G?Q:Vt.current,i=He(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?Je(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,j);return}let r=e[n],i=z.value,a=ot(r,i,k);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=He(Q,i,k);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,j),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,j)});M(er,[En,K,er,z,Ln,G,Q,$,Z,$n,X,J]),M(()=>{ke(p===`none`?String(J)!==``:H?Array.isArray(q)&&q.length>0:q!=null)},[ke,p,J,q,H]),U.useEffect(()=>{W&&K&&Q.length===0&&Gn({activeIndex:null})},[W,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(on)&&!Rn&&pt(!0)}function nr(){Z&&mt!==null&&qn(!1)}let rr=!1;function ir(){!rr&&J!==_n&&(rr=!0,Kn(_n,I(j)))}function ar(){p!==`none`&&(xe(Gt),Se(bt(q,De.initialValue,k)),Ue.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){p===`none`&&(xe(Gt),Se(J!==De.initialValue),Ue.change(J))}ze(gn,tr),ze(Z,nr),ze(q,ar),ze(_n,or),ze(F,or),ze(J,sr);let cr=S?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=U.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=v?`none`:me),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,me,v]),pr=Me(X.interactions,{enabled:!V&&re,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:St}),mr=nt(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Ce(e);return!x(An,t)&&!x(Rt.current,t)&&!x(Lt.current,t)&&!x(Mn,t)}}),hr=we(X.interactions,{enabled:!V,id:Ze,listRef:xt,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:E,allowEscape:E&&!K,focusItemOnOpen:ft||p===`none`&&!K?!1:`auto`,focusItemOnHover:oe,resetOnPointerLeave:!ae,orientation:S?`horizontal`:void 0,rtl:Ge===`rtl`,disabledIndices:At,grid:S?Yt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(H?!bt(q,r,k):ot(q,r,k)))||Gn({activeIndex:e,type:n&&!t?Ae:Ut(t),event:t?.nativeEvent})}}),gr=U.useMemo(()=>Re(hr.reference,{onKeyDown(e){S&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,S,X]),_r=U.useMemo(()=>Re(Ft,mr.floating),[mr.floating]),vr=U.useMemo(()=>Re(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=U.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:Ve,id:Ze,selectionMode:p,disabled:V,readOnly:v,isItemEqualToValue:k}},[hr.item,Ze,p,V,v,k]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Ne(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};M(()=>{X.update({...xr,inputOwnsFormValue:p===`none`&&(ue||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=_t(ee,Ue.inputRef,R),Cr=U.useMemo(()=>({hasItems:W,filteredItems:Cn,flatFilteredValues:Q}),[W,Cn,Q]),wr=U.useMemo(()=>Array.isArray(wn)?``:pe(wn,O),[wn,O]),Tr=H&&Array.isArray(q)&&q.length>0,Er=!H&&!(p===`none`&&Pn),Dr=Er?Gt:void 0,Or=U.useMemo(()=>!H||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=pe(e,O);return(0,Y.jsx)(`input`,{type:`hidden`,form:g,name:Gt,value:t,disabled:V},t)}),[H,q,g,Gt,O,V]),kr=(0,Y.jsxs)(U.Fragment,{children:[e.children,(0,Y.jsx)(`input`,{...Ue.getValidationProps(V,{onFocus(){Nn?An?.focus():(L.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||v)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=I(j,e.nativeEvent),i=()=>Vt.current.findIndex(e=>pe(e,O).toLowerCase()===n||dt(e).toLowerCase()===n);function a(){if(p===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Vt.current.findIndex((e,t)=>{let r=Ct.current[t];return r!=null&&r.toLowerCase()===n}));let a=Vt.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),F&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:Ze&&Dr==null?`${Ze}-hidden-input`:void 0,form:g,name:Dr,type:gt(We!==qe,Gt,_e,y,ee),autoComplete:_e,disabled:V,required:y&&!Tr,readOnly:v,value:wr,ref:Sr,style:Dr?vt:ct,onInvalid:c,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,Y.jsx)(Xt.Provider,{value:X,children:(0,Y.jsx)(Qt.Provider,{value:W,children:(0,Y.jsx)(Zt.Provider,{value:Cr,children:(0,Y.jsx)($t.Provider,{value:J,children:(0,Y.jsx)(en.Provider,{value:V,children:kr})})})})})}function fn(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,Y.jsx)(dn,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function pn(e){let{children:t,placeholder:n}=e,r=G(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?tt(a,o,i):oe(a,o,i)),(0,Y.jsx)(U.Fragment,{children:d})}var X=`data-popup-side`,Z=`data-list-empty`,mn={...k,...g,popupSide:e=>e?{[X]:e}:null,listEmpty:e=>e?{[Z]:``}:null},hn=U.createContext(void 0);function gn(){return U.useContext(hn)}var _n=U.createContext(void 0);function vn(e){let t=U.useContext(_n);if(t===void 0&&!e)throw Error(je(21));return t}var yn=U.forwardRef(function(e,t){let n=G(),{buttonRef:r,getButtonProps:i}=ue({native:!1}),a=_t(t,r);function o(e){n.setOpen(!1,I(te,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,Y.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:vt})});function bn(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function xn(){return K().filteredItems.length===0}function Sn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function Cn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function Q(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var wn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,id:a,style:o,...s}=e,{state:c,disabled:l,setTouched:u,validationMode:f,validation:p}=rt(),{labelId:h}=ve(),g=gn(),_=!!vn(!0),v=G(),y=q(),x=Tt(),S=v.useState(`required`),te=nn(),C=v.useState(`readOnly`),w=v.useState(`name`),ne=v.useState(`form`),re=v.useState(`selectionMode`),ie=v.useState(`autoHighlight`),ae=v.useState(`inputProps`),oe=v.useState(`triggerProps`,!0),D=v.useState(`open`),se=v.useState(`mounted`),O=v.useState(`selectedValue`),k=v.useState(`id`),le=v.useState(`inline`),ue=v.useState(`modal`),fe=!!ie,pe=bn(v),A=l||te||i,me=xn(),he=m(A,v.context.inputRef),ge=_||le,_e=!ge||ue,ye=Qe(a??(ge?void 0:k)),be=_?de:c,[xe,Se]=U.useState(null),Ce=U.useRef(!1),we=U.useRef(null);M(()=>{D||(we.current=null)},[D]);let Te=re===`none`&&!_,De=N(e=>{let t=_||v.state.inline;t&&!v.state.hasInputValue&&v.context.setInputValue(``,I(j)),v.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Te})}),Oe=_?s:p.getValidationProps(A,s);function ke(e){v.context.setIndices({activeIndex:null,selectedIndex:null,type:Ut(e),event:e})}let Ae={...be,open:D,disabled:A,readOnly:C,popupSide:pe,listEmpty:me},je=R(`input`,e,{state:Ae,ref:[t,v.context.inputRef,De],props:[ae,oe,{value:xe??y,"aria-readonly":C||void 0,"aria-required":S||void 0,"aria-labelledby":h,disabled:A,readOnly:C,required:re===`none`?S:void 0,form:ne,...Te&&w&&{name:w},id:ye,onFocus(){if(he(!0),!le)return;let e=we.current;we.current=null,e!=null&&Object.hasOwn(v.context.valuesRef.current,e)&&v.context.setIndices({activeIndex:e})},onBlur(){u(!0),he(!1);let e=v.state.activeIndex;if(le&&e!==null&&ie!==`always`&&(we.current=e,v.context.setIndices({activeIndex:null})),f===`onBlur`){let e=re===`none`?y:O;p.commit(e)}},onCompositionStart(e){T||(Ce.current=!0,Se(e.currentTarget.value))},onCompositionEnd(e){Ce.current=!1;let t=e.currentTarget.value;Se(null),v.context.setInputValue(t,I(Ee,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=Ce.current||!r;function a(e){!C&&!A&&e&&i&&(v.setOpen(!0,I(Ee,t)),fe||ke(t))}if(Ce.current){let n=e.currentTarget.value;Se(n),n===``&&!v.state.openOnInputClick&&!v.state.inputInsidePopup&&v.setOpen(!1,I(b,t));let r=n.trim(),i=fe&&r!==``;a(r),D&&v.state.activeIndex!==null&&!i&&ke(t);return}let o=I(Ee,t);if(v.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=I(b,t);s&&!v.state.inputInsidePopup&&(re===`single`&&v.context.setSelectedValue(null,c),v.state.openOnInputClick||v.setOpen(!1,c)),a(e.currentTarget.value.trim()),D&&v.state.activeIndex!==null&&!fe&&ke(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(A||C){C&&e.key===`Enter`&&D&&v.state.activeIndex!==null&&E(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=x===`rtl`;if(e.key===`Home`){E(e);let n=ee&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){E(e);let i=ee&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!se&&e.key===`Escape`){let t=re===`multiple`&&Array.isArray(O)?O.length===0:O===null,n=I(Wt,e.nativeEvent),r=re===`multiple`?[]:null;v.context.setInputValue(``,n),v.context.setSelectedValue(r,n),t||v.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(O)&&O.length>0){let t=g.current.length,n=t>0?t-1:O.length-1,r=O.filter((e,t)=>t!==n);ke(e.nativeEvent),v.context.setSelectedValue(r,I(j,e.nativeEvent))}else if(g&&e.key===Sn(x)[0]&&(t.selectionStart??0)===0&&O.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&D&&t.value===``)E(e),v.state.activeIndex!==null&&Q(v,v.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&D){let t=v.state.activeIndex,n=e.nativeEvent;if(t===null){if(le)return;v.setOpen(!1,I(j,n));return}E(e),Q(v,t,n)}}}},Oe],stateAttributesMapping:mn}),Me=_?(0,Y.jsx)(ce.Provider,{value:d,children:je}):je;return(0,Y.jsxs)(U.Fragment,{children:[D&&_e&&(0,Y.jsx)(yn,{ref:v.context.startDismissRef}),Me]})});function Tn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let a=Ce(e.nativeEvent),o=Ue(a)?a:null;o&&!x(e.currentTarget,o)||o!==e.currentTarget&&(r?.(o)||i(o,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,I(St,e.nativeEvent))))}var En=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=rt(),s=G(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=bn(s),m=l,h=xn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return R(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Tn(e,s,m,e=>x(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:mn})}),Dn=U.forwardRef(function(e,t){let{render:n,className:r,nativeButton:i=!0,disabled:a=!1,id:s,style:c,...l}=e,{state:u,disabled:d,setTouched:f,validationMode:p,validation:h}=rt(),{labelId:g}=ve(),_=G(),v=_.useState(`selectionMode`),y=nn(),b=_.useState(`readOnly`),ee=_.useState(`required`),S=_.useState(`positionerElement`),te=_.useState(`listElement`),C=_.useState(`popupElementId`),w=_.useState(`triggerProps`,!0),T=_.useState(`inputInsidePopup`),ne=_.useState(`id`),ie=_.useState(`labelId`),ae=_.useState(`open`),oe=_.useState(`selectedValue`),D=_.useState(`activeIndex`),se=_.useState(`selectedIndex`),k=_.useState(`hasSelectedValue`),ce=q(),le=ht(),de=d||y||a,fe=xn(),pe=bn(_),A=U.useRef(null),me=m(de,A);It({id:T?s:void 0});let he=T?s??ne:s,ge=Fe(g,ie),_e;ae&&T?_e=C??J(ne):ae&&(_e=te?.id);let ye=U.useRef(``);function be(e){ye.current=e.pointerType}let{reference:xe}=o(_.interactions,{enabled:!ae&&!b&&!y&&v===`single`,listRef:_.context.labelsRef,activeIndex:D,selectedIndex:se,onMatch(e){let t=_.context.valuesRef.current[e];t!==void 0&&_.context.setSelectedValue(t,I(j))}}),{reference:Se}=Me(_.interactions,{enabled:!y,event:`mousedown`,stickIfOpen:!1}),{buttonRef:we,getButtonProps:Te}=ue({native:i,disabled:de}),Ee={...u,readOnly:b,open:ae,disabled:de,popupSide:pe,listEmpty:fe,placeholder:v!==`none`&&!k},Oe=_.useStateSetter(`triggerElement`);return R(`button`,e,{ref:[t,we,A,Oe],state:Ee,props:[w,Se,xe,{id:he,tabIndex:T?0:-1,role:T?`combobox`:void 0,"aria-expanded":ae,"aria-haspopup":T?`dialog`:`listbox`,"aria-controls":_e,"aria-required":T&&ee||void 0,"aria-readonly":T&&b||void 0,"aria-labelledby":ge,onPointerDown:be,onPointerEnter:be,onFocus(){me(!0),de||le.start(0,_.context.forceMount)},onBlur(e){if(!x(S,e.relatedTarget)&&(f(!0),me(!1),p===`onBlur`)){let e=v===`none`?ce:oe;h.commit(e)}},onMouseDown(e){if(de||(T||_.interactions.set(`anchorElement`,e.currentTarget),_.context.forceMount(),ye.current!==`touch`&&(_.context.inputRef.current?.focus(),T||e.preventDefault()),ae))return;let t=De(e.currentTarget);function n(e){let t=_.state.triggerElement;if(!t)return;let n=Ce(e),r=_.state.positionerElement,i=_.state.listElement;x(t,n)||x(r,n)||x(i,n)||re(e,t)||_.setOpen(!1,I(O,e))}T&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(E(e),_.setOpen(!0,I(ke,e.nativeEvent)),_.context.inputRef.current?.focus())}},h.getValidationProps(de,l),Te],stateAttributesMapping:mn})}),On=U.createContext(null);function kn(e){let{children:t}=e,{filteredItems:n}=K(),r=U.useContext(On)||n;return(0,Y.jsx)(U.Fragment,{children:r.map(t)})}var An=U.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=G(),l=!!vn(!0),{filteredItems:u,hasItems:d}=K(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,y=u.length===0,b=c.useStateSetter(`positionerElement`),ee=c.useStateSetter(`listElement`),x=U.useMemo(()=>typeof o==`function`?n||=(0,Y.jsx)(kn,{children:o}):o,[o]),S={empty:y},te=c.useState(`defaultPopupId`),C=R(`div`,e,{state:S,ref:[t,ee,l?null:b],props:[h,{children:x,tabIndex:-1,id:te,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;E(e),Q(c,t,e.nativeEvent)}}},s]});if(g)return C;let w=d&&!_?void 0:c.context.labelsRef;return(0,Y.jsx)(Rt,{elementsRef:c.context.listRef,labelsRef:w,children:C})}),jn=U.createContext(void 0);function Mn(){let e=U.useContext(jn);if(e===void 0)throw Error(je(20));return e}var $=U.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=G(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,Y.jsx)(jn.Provider,{value:n,children:(0,Y.jsx)(mt,{ref:t,...r})}):null}),Nn=U.forwardRef(function(e,t){let n=G(),r=Mn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),d=n.useState(`inputInsidePopup`),f=xn(),{element:p,positioning:m,open:h,mounted:g}=kt(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(d?s:l??c),collisionAvoidance:e.collisionAvoidance??u,lazyFlip:!0},state:{empty:f}});return Ge(h&&i,a===`touch`,o,s),M(()=>{n.set(`popupSide`,m.side)},[n,m.side]),(0,Y.jsxs)(_n.Provider,{value:m,children:[g&&i&&(0,Y.jsx)($e,{inert:Pe(!h),cutout:l??c??s}),p]})}),Pn=U.forwardRef(function(e,n){let{render:r,className:i,style:a,initialFocus:o,finalFocus:s,...c}=e,l=G(),u=vn(),d=l.useState(`mounted`),f=l.useState(`open`),p=l.useState(`openMethod`),m=l.useState(`instantType`),h=l.useState(`popupProps`),g=l.useState(`transitionStatus`),_=l.useState(`inputInsidePopup`),v=l.useState(`inputElement`),y=l.useState(`modal`),b=l.useState(`id`),ee=xn(),S=c.id??(_?J(b):void 0);M(()=>(l.set(`popupElementId`,l.context.popupRef.current?.id||S),()=>{l.set(`popupElementId`,void 0)}),[l,S]),Le({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}});let te={open:f,side:u.side,align:u.align,anchorHidden:u.anchorHidden,transitionStatus:g,empty:ee,instant:m},C=R(`div`,e,{state:te,ref:[n,l.context.popupRef,l.useStateSetter(`popupElement`)],props:[h,{id:S,role:_?`dialog`:`presentation`,onFocus(e){let t=Ce(e.nativeEvent);p!==`touch`&&(x(l.state.listElement,t)||t===e.currentTarget)&&l.context.inputRef.current?.focus()}},ft(g),c],stateAttributesMapping:D}),w=o===void 0?_?e=>e===`touch`?l.context.popupRef.current:v:!1:o,T=s??(_?void 0:!1),ne=!_||y;return(0,Y.jsx)(t,{store:l.interactions,disabled:!d,modal:ne,openInteractionType:p,initialFocus:w,returnFocus:T,getInsideElements:()=>[l.context.startDismissRef.current,l.context.endDismissRef.current],children:(0,Y.jsxs)(U.Fragment,{children:[C,ne&&(0,Y.jsx)(yn,{ref:l.context.endDismissRef})]})})}),Fn=U.createContext(void 0),In=U.createContext(!1);function Ln(){return U.useContext(In)}var Rn=ne(_(),1);function zn(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=ae({guess:!0,index:l}),m=G(),h=Ln(),g=tn(),{props:_,id:v,selectionMode:y,disabled:b,readOnly:ee,isItemEqualToValue:x}=m.useState(`itemRoot`),S=b||u,te=y!==`none`,C=l??i??p.index,w=C!==-1,T=m.useState(`isActive`,C),ne=m.useState(`isSelected`,c),re=U.useRef(null),ie=v!=null&&w?`${v}-${C}`:void 0,oe=!!ne&&te;M(()=>{if(!w||!r&&l==null)return;let e=m.context.listRef.current;return e[C]=re.current,()=>{delete e[C]}},[w,r,C,l,m]),M(()=>{if(!w||g)return;let e=m.context.valuesRef.current;return e[C]=c,()=>{delete e[C]}},[w,g,C,c,m]),M(()=>{if(!w||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=P(C,c,m.context.valuesRef.current,e,x,t):ot(c,e,x)&&(t=C),m.set(`selectedIndex`,t)},[w,g,m,C,c,x]);let{getButtonProps:E,buttonRef:D}=ue({disabled:S,focusableWhenDisabled:!0,native:d,composite:!0}),se={disabled:S,selected:oe,highlighted:T};function O(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(Rn.flushSync(t),m.context.requestSubmit()):t()}let k={id:ie,role:h?`gridcell`:`option`,"aria-selected":te?oe:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){S||ee||O(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,S||ee||e.button!==0||t||!T||O(e.nativeEvent)}},ce=R(`div`,t,{ref:[D,n,p.ref,re],state:se,props:[_,k,f,E]});return(0,Y.jsx)(Fn.Provider,{value:oe,children:ce})}function Bn(e){let{componentProps:t,forwardedRef:n}=e,r=G().useState(`isItemEqualToValue`),{flatFilteredValues:i}=K(),a=t.value??null,o=He(i,a,r);return(0,Y.jsx)(zn,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Vn=U.memo(U.forwardRef(function(e,t){let n=G().useState(`virtualized`);return n&&e.index==null?(0,Y.jsx)(Bn,{componentProps:e,forwardedRef:t}):(0,Y.jsx)(zn,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),Hn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=o.useState(`hasSelectionChips`),c=U.useRef([]),l=R(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:Ve,{onMouseDown(e){Tn(e,o,o.state.disabled)}},a]});return(0,Y.jsx)(hn.Provider,{value:c,children:(0,Y.jsx)(Rt,{elementsRef:c,children:l})})}),Un=U.createContext(void 0);function Wn(){let e=U.useContext(Un);if(e===void 0)throw Error(je(17));return e}var Gn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=G(),s=gn(),c=Tt(),l=o.useState(`disabled`),u=o.useState(`readOnly`),d=o.useState(`selectedValue`),{ref:f,index:p}=ae();function m(e){let t=p,[n,r]=Sn(c);return e.key===n?(e.preventDefault(),t=p>0?p-1:void 0):e.key===r?(e.preventDefault(),t=p<s.current.length-1?p+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=Cn(p,d.length),E(e),Rn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Ae,event:e.nativeEvent}),o.context.setSelectedValue(d.filter((e,t)=>t!==p),I(j,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(E(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(E(e),Rn.flushSync(()=>{o.setOpen(!0,I(ke,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let h=R(`div`,e,{ref:[t,f],state:{disabled:l,readOnly:u},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||u)return;let t=m(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,Y.jsx)(Un.Provider,{value:p,children:h})}),Kn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=G(),l=Wn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=ue({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function v(e){let t=e.nativeEvent,n=I(A,t),r=c.state.activeIndex;if(r!=null){let e=He(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:Ut(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return R(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){v(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||v(e).isPropagationAllowed||E(e)}},s,g]})}),qn=U.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=K(),c=G(),l=Jt(),u=s.length===0?a:null;return R(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Jn={...ie,...me},Yn=U.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=rt(),u=G(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),h=u.useState(`selectedValue`),g=u.useState(`hasSelectionChips`),_=q(),y=!1;y=d===`none`?_!==``:d===`single`?h!=null:g;let b=l||f||i,{buttonRef:ee,getButtonProps:x}=ue({native:a,disabled:b}),{mounted:S,transitionStatus:te,setMounted:C}=z(y),w={disabled:b,visible:y,open:m,transitionStatus:te};Le({open:y,ref:u.context.clearRef,onComplete(){y||C(!1)}});let T=R(`button`,e,{state:w,ref:[t,ee,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||p)return;let t=Ut(e);u.context.setInputValue(``,I(v,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(h)?[]:null,I(v,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,x],stateAttributesMapping:Jn});return o||S?T:null}),Xn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Zn({autoHighlight:e=!0,...t}){return(0,Y.jsx)(Se,{children:(0,Y.jsx)(fn,{autoHighlight:e,...t})})}var Qn=pn;function $n({size:e=`regular`,leading:t,clearable:r=!0,clearLabel:i,openLabel:o,className:s,style:c,ref:l,...u}){let d=a(Xn,{clear:i,open:o});return(0,Y.jsx)(En,{className:F(`ui-combobox`,s),style:c,render:(0,Y.jsx)(Pt,{size:e,leading:t,trailing:(0,Y.jsxs)(Y.Fragment,{children:[r&&(0,Y.jsx)(Yn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":d.clear,children:(0,Y.jsx)(yt,{icon:Ze,size:Vt[e]})}),(0,Y.jsx)(Dn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${p}`,"aria-label":d.open,children:(0,Y.jsx)(yt,{icon:n,size:Vt[e]})})]})}),children:(0,Y.jsx)(wn,{ref:xt(l),className:`ui-field-box__control`,...u})})}function er({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=xt(i);return(0,Y.jsx)(En,{className:F(`ui-combobox-chips`,n),style:r,render:(0,Y.jsx)(Pt,{size:`large`}),children:(0,Y.jsx)(Hn,{className:`ui-combobox-chips__row`,children:(0,Y.jsx)(pn,{children:n=>(0,Y.jsxs)(Y.Fragment,{children:[e(n),(0,Y.jsx)(wn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function tr({removeLabel:e,className:t,children:n,...r}){let i=a(Xn,{remove:e});return(0,Y.jsxs)(Gn,{className:F(`ui-combobox-chip ui-holder`,t),...r,children:[(0,Y.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,Y.jsx)(Kn,{className:`ui-combobox-chip__remove ui-hover-fade ${p}`,"aria-label":i.remove,children:(0,Y.jsx)(yt,{icon:Ze,size:12})})]})}function nr({size:e=`regular`,leading:t,className:r,children:i,ref:a,...o}){return(0,Y.jsxs)(Dn,{ref:xt(a),className:Ie(e,r),...o,children:[t,(0,Y.jsx)(`span`,{className:`ui-field-trigger__value`,children:i}),(0,Y.jsx)(yt,{icon:n,className:`ui-field-trigger__icon`})]})}function rr({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:o,container:s,className:c,children:l,...u}){let d=a(Xn),[f,p]=y();return(0,Y.jsx)($,{container:w(s),children:(0,Y.jsx)(Nn,{ref:p,className:F(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,Y.jsxs)(Pn,{className:Lt(c),...u,children:[r!==void 0&&(0,Y.jsx)(Pt,{className:`ui-combobox-search`,leading:(0,Y.jsx)(yt,{icon:B}),children:(0,Y.jsx)(wn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,Y.jsx)(qn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,Y.jsx)(_e,{children:(0,Y.jsx)(An,{className:`ui-option-list`,children:l})}),o!==void 0&&(0,Y.jsx)(`div`,{className:`ui-combobox-foot`,children:o})]})})})}function ir({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,Y.jsx)(Vn,{className:l(r),...a,children:(0,Y.jsx)(zt,{icon:e,tag:t,description:n,text:ye(i),label:i})})}var ar={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},or=We({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,empty:`空`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,empty:`空`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,empty:`Empty`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function sr(){let t=dt(or),n=t.cities,r=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}],[i,a]=(0,U.useState)(r.slice(0,2));return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(L,{title:t.typing,note:t.typingNote,code:{ja:`import {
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
</Combobox>`},children:[(0,Y.jsx)(pt,{label:t.empty,children:(0,Y.jsxs)(Zn,{items:n,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city,placeholder:t.enterCity}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(pt,{label:t.chosen,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[4],children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})}),(0,Y.jsx)(pt,{label:t.disabled,children:(0,Y.jsxs)(Zn,{items:n,defaultValue:t.cities[9],disabled:!0,children:[(0,Y.jsx)($n,{className:`pv-combobox`,"aria-label":t.city}),(0,Y.jsx)(rr,{children:e=>(0,Y.jsx)(ir,{value:e,children:e},e)})]})})]}),(0,Y.jsx)(L,{title:t.inside,note:t.insideNote,code:{ja:`import { Plus, User } from "lucide-react";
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
</Combobox>`},children:(0,Y.jsxs)(Zn,{items:r,defaultValue:r[2],children:[(0,Y.jsx)(nr,{className:`pv-combobox`,"aria-label":t.owner,children:(0,Y.jsx)(Qn,{placeholder:t.chooseOwner})}),(0,Y.jsx)(rr,{search:t.byName,empty:t.none,foot:(0,Y.jsx)(xe,{tone:`plain`,size:`small`,leading:(0,Y.jsx)(yt,{icon:e}),className:`pv-combobox__add`,children:t.invite}),children:e=>(0,Y.jsx)(ir,{value:e,icon:Gt,description:e.team,children:e.label},e.value)})]})}),(0,Y.jsx)(L,{title:t.scene,note:t.sceneNote,code:{ja:`import { User } from "lucide-react";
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