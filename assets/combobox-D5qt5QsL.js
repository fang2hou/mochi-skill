import{t as e}from"./plus-DxdHqYW3.js";import{$a as t,$c as n,$o as r,Ac as i,Ai as a,Ao as o,Bc as s,Bi as c,Cs as l,Dc as u,Do as d,Ec as f,Es as p,Fn as m,Fo as h,Gn as g,Go as _,Hc as v,Hi as y,Ho as ee,Ic as te,In as b,Io as x,Jo as ne,Ka as S,Ko as C,Lc as w,Ln as T,Lo as re,Mc as ie,Mi as E,Mn as D,Mo as ae,Ms as oe,Nc as se,Nn as O,No as ce,Oo as k,Os as le,Pn as ue,Po as de,Ps as fe,Qa as pe,Ri as me,Rn as he,Ro as ge,Sc as _e,Ss as ve,Tc as A,Uc as ye,Un as be,Uo as xe,Vc as j,Vi as Se,Vn as Ce,Vo as we,Vs as M,Wn as N,Wo as Te,Xa as Ee,Ya as De,Yc as Oe,Yo as ke,Za as Ae,Zo as je,_c as Me,_o as Ne,_t as Pe,ac as Fe,ai as Ie,as as Le,bc as Re,bl as ze,bo as Be,cc as Ve,co as He,cs as Ue,ct as We,da as Ge,dt as Ke,ec as qe,eo as Je,es as Ye,fc as Xe,fl as Ze,ft as Qe,g as $e,gc as et,gt as tt,h as nt,hc as rt,ht as it,ji as at,jo as ot,js as P,kc as st,ko as F,lc as I,lo as ct,ls as lt,lt as ut,mt as dt,nc as ft,no as pt,oo as mt,os as L,ps as ht,pt as gt,qa as _t,qo as vt,rc as R,ro as yt,sc as bt,si as xt,ss as St,st as Ct,to as wt,ts as Tt,us as Et,ut as Dt,vc as Ot,vl as kt,vs as At,vt as jt,wc as Mt,ws as Nt,xa as Pt,xc as Ft,xo as It,xs as Lt,yc as Rt,yl as zt,yo as z,yr as B,ys as Bt,yt as Vt,zc as Ht,zi as Ut}from"./index-CmrkbCtI.js";var Wt=new Map;function V(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${B(t)}|${JSON.stringify(r)}`,a=Wt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=T(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=T(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=T(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Wt.set(i,s),s}var H=ze(zt(),1),Gt=`⁠`;function U(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=fe(),n=H.useRef(null);return H.useEffect(()=>{if(!e||_e)return;let r=n.current;if(r==null)return;let i=U(r);if(i==null)return;let a=i.data,o=`${a}${Gt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=re(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return ge(n.current,u)?void 0:u}var Jt=H.createContext(void 0),Yt=H.createContext(void 0),Xt=H.createContext(!1),Zt=H.createContext(``),Qt=H.createContext(!1);function W(){let e=H.useContext(Jt);if(!e)throw Error(Mt(22));return e}function G(){let e=H.useContext(Yt);if(!e)throw Error(Mt(24));return e}function $t(){return H.useContext(Zt)}function en(){return H.useContext(Xt)}function K(){return H.useContext(Qt)}var tn={...Dt,items:e=>e.items,hasNullItemLabel:(e,t)=>t?O(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>Ke(t,e,n)):Ke(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>Tt.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends ut{interactions=q(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function q(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function rn(e){return e==null?void 0:`${e}-popup`}function an(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function on(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var sn=V;function cn(e,t,n){let r=e.get(t);if(r!==void 0||n===Qe)return r;for(let[r,i]of e)if(Ke(r,t,n))return i}var J=ie();function ln(e){let{id:t,onOpenChangeComplete:n,defaultSelectedValue:a=null,selectedValue:o,onSelectedValueChange:c,defaultInputValue:d,inputValue:m,open:y,defaultOpen:te=!1,selectionMode:b,name:ne,form:re,disabled:ie=!1,readOnly:E=!1,required:ae=!1,inputRef:se,grid:O=!1,items:ce,filteredItems:k,filter:de,filterQuery:fe,openOnInputClick:me=!0,autoHighlight:ge=!1,keepHighlight:_e=!1,highlightItemOnHover:xe=!0,loopFocus:Se=!0,itemToStringLabel:Ce,itemToStringValue:M,isItemEqualToValue:N=Qe,virtualized:De=!1,inline:Oe=!1,fillInputOnItemPress:ke=!0,modal:je=!1,limit:Ne=-1,autoComplete:Pe=`list`,formAutoComplete:Fe,locale:Ie,submitOnItemClick:Re=!1}=e,{clearErrors:ze}=S(),{setDirty:Be,validityData:Ve,setFilled:He,name:Ue,disabled:Ge,setTouched:qe,setFocused:Je,validationMode:Xe,validation:Ze,setValidityData:$e}=yt(),nt=ot(),at=pe({id:t}),st=sn({locale:Ie}),F=Array.isArray(ce)?null:ce;if(F&&typeof F.label!=`function`)throw Error(Mt(100));let I=F?F.data:ce,ct=F?.value,lt=ct?void 0:I,ut=H.useMemo(()=>{if(!k||!ct)return;let e=D(k),t=e.map(ct),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return cn(n,r,i)}}},[k,ct]),ft=H.useMemo(()=>F?e=>F.label(e,N,e=>{let t=ut?.findItem(e,N);return t==null?T(e,Ce):F.itemLabel(t)}):Ce,[F,Ce,ut,N]),pt=H.useMemo(()=>F?Object.assign(e=>F.itemLabel(e),{selected:e=>T(e,ft)}):Ce,[F,ft,Ce]);function mt(e){return T(e,ft)}let[L,ht]=H.useState(!1),[R,bt]=H.useState(null),xt=H.useRef(R),St=H.useRef([]),Ct=H.useRef([]),wt=H.useRef(null),Tt=H.useRef(null),Et=H.useRef(null),Dt=H.useRef(null),kt=H.useRef(null),Nt=H.useRef(null),Ft=H.useRef(!1),It=H.useRef(null),Rt=H.useRef(null),zt=H.useRef(null),z=ye(()=>({index:-1,query:null})).current,B=H.useRef(null),Ut=H.useRef([]),Wt=H.useRef(null),V=Ge||ie,Gt=Ue??ne,U=b===`multiple`,Kt=b===`single`,W=m!==void 0||d!==void 0,G=I!==void 0,$t=k!==void 0,en=G||$t,K;K=ge===`always`?`always`:ge?`input-change`:!1;let[q,rn]=Ee({controlled:o,default:U?a??Ht:a,name:`Combobox`,state:`selectedValue`}),ln=H.useMemo(()=>de===null?()=>!0:de===void 0?an(st,pt):de,[de,st,pt]),un=ye(()=>W?d??``:Kt?mt(q):``).current,[Y,dn]=Ee({controlled:m,default:un,name:`Combobox`,state:`inputValue`}),fn={id:at,selectedValue:q,items:lt,inline:Oe,selectionMode:b,name:Gt,form:re,disabled:V,readOnly:E,required:ae,grid:O,virtualized:De,openOnInputClick:me,itemToStringLabel:ft,modal:je,autoHighlight:K,isItemEqualToValue:N,submitOnItemClick:Re,hasInputValue:W},pn=ye(()=>({target:wt,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=vt({open:y,defaultOpen:te,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:n,actionsRef:e.actionsRef},(e,t)=>new nn({...r(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:s,id:at,selectionMode:b,disabled:V,readOnly:E,isItemEqualToValue:N},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:b===`none`,instantType:void 0,adaptiveOrigin:void 0},{...Ye(),handleUnmount:j,setInputValue:j,setSelectedValue:j,setIndices:j,handleSelection:j,forceMount:j,requestSubmit:j,listRef:St,labelsRef:Ct,popupRef:wt,emptyRef:Nt,inputRef:Tt,startDismissRef:Dt,endDismissRef:kt,chipsContainerRef:It,clearRef:Rt,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:zt},tn),pn),hn=ue(I),gn=!Z&&R!==null?R:String(Y).trim(),_n=Kt?mt(q):``,vn=Kt&&!L&&gn!==``&&on(st,_n,gn),yn=fe??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!F||F.hasValue(q,N)),Sn=H.useMemo(()=>I?D(I):Ht,[I]),Cn=H.useMemo(()=>{if(k&&!xn)return k;if(!I)return Ht;if(hn){let e=I,t=[],n=0;for(let r of e){if(Ne>-1&&n>=Ne)break;let e=Ne>-1?Ne-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;ln(t,bn,pt)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return Ne>-1?Sn.slice(0,Ne):Sn;let e=[];for(let t of Sn){if(Ne>-1&&e.length>=Ne)break;ln(t,bn,pt)&&e.push(t)}return e},[k,xn,I,hn,bn,Ne,ln,pt,Sn]),Q=H.useMemo(()=>{if(ut&&Cn===k)return ut.values;let e=D(Cn);return ct?e.map(e=>ct(e)):e},[Cn,k,ut,ct]);Vt(()=>{Oe&&Z&&G&&b!==`none`&&X.set(`selectedIndex`,dt(Q,q,N,U))});let wn=b===`none`?Y:q,Tn=H.useMemo(()=>b===`none`?wn:Array.isArray(q)?q.map(e=>he(e,M)):he(q,M),[wn,M,b,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!W&&!Nn,In=Fn&&!L,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&Y===_n,zn=Te(An),{openMethod:Bn,triggerProps:Vn}=h(Z),Hn=f(()=>Tn);_t(Nn?zn:Tt,at,wn,Hn,!V,ne);let Un=f(()=>{I?Ct.current=Q.map(mt):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===le,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:p,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,oe(a,i,{index:n})),o?.(t)}let Gn=f(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=f((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(Ft.current=n.reason===Bt,n.reason===`input-change`){Z&&R!==null&&bt(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&ht(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=wt.current;for(let t of u(n.firstElementChild??n)){if(!i(t)||(e?!Me(e,t):t.getAttribute(`role`)===`dialog`))break;if(Pt(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=f(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===R||Y===_n);!e&&(t||Y===``||Rn)&&ht(!1),bt(null),t&&Kn(``,P(Bt))}),Jn=f((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!Nt.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&R!==null&&qn(n.reason===At),!t&&L&&(Kt?($||bt(gn),gn===``&&ht(!1)):U&&($||bt(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,P(Bt,n.event,void 0,{isItemPress:n.reason===ve})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(qe(!0),Je(!1),Xe===`onBlur`))){let e=b===`none`?Y:q;Ze.commit(e)}}),Yn=f((e,t)=>{c?.(e,t),t.isCanceled||(rn(e),(b===`none`&&wt.current&&ke||Kt&&!X.state.inputInsidePopup)&&Kn(mt(e),P(t.reason,t.event)))}),Xn=f((e,t)=>{let n=Ot(e),r=zt.current??e;zt.current=null;let i=P(ve,r),a=et(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(U){let e=Array.isArray(q)?q:[],n=jt(e,t,N),r=n?tt(e,t,N):[...e,t];if(Yn(r,i),i.isCanceled||!(Tt.current&&Tt.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,P(Bt,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=f(()=>{let e=Et.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=f(()=>{if(ht(!1),bt(null),Gn(b===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!Ft.current){let e=Kt&&!X.state.inputInsidePopup?mt(q):``;Tt.current&&Tt.current.value!==e&&Kn(e,P(e===``?Bt:p))}}),$n=H.useMemo(()=>$&&On?{current:et(On,`[role="dialog"]`)}:wt,[$,On]);A(()=>{pn.target=$n},[pn,$n]),A(function(){let e=xt.current!==null&&R===null;if(xt.current=R,Z&&(!e||!G)||(Z||(Wt.current=null),b===`none`))return;let t=G?Q:Ut.current;Gn({selectedIndex:dt(t,q,N,U)})},[Z,R,q,b,U,G,Q,N,Gn]),A(()=>{I&&(Ut.current=Q,St.current.length=Q.length)},[I,Q]),A(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=f(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=en?Q:Ut.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=Tt.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||rt(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(Y).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||Tt.current&&Tt.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ut.current,i=gt(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?dt(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,p);return}let r=e[n],i=z.value,a=Ke(r,i,N);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=gt(Q,i,N);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,p),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,p)});A(er,[En,K,er,z,Ln,en,Q,$,Z,$n,X,Y]),A(()=>{He(b===`none`?String(Y)!==``:U?Array.isArray(q)&&q.length>0:q!=null)},[He,b,Y,q,U]),H.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&ht(!0)}function nr(){Z&&R!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,P(p)))}function ar(){b!==`none`&&(ze(Gt),Be(it(q,Ve.initialValue,N)),Ze.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){b===`none`&&(ze(Gt),Be(Y!==Ve.initialValue),Ze.change(Y))}x(gn,tr),x(Z,nr),x(q,ar),x(_n,or),x(I,or),x(Y,sr);let cr=O?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=E?`none`:Pe),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,Pe,E]),pr=_(X.interactions,{enabled:!V&&me,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:Lt}),mr=Le(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=Ot(e);return!Me(An,t)&&!Me(Rt.current,t)&&!Me(It.current,t)&&!Me(Mn,t)}}),hr=g(X.interactions,{enabled:!V,id:at,listRef:St,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:Se,allowEscape:Se&&!K,focusItemOnOpen:L||b===`none`&&!K?!1:`auto`,focusItemOnHover:xe,resetOnPointerLeave:!_e,orientation:O?`horizontal`:void 0,rtl:nt===`rtl`,disabledIndices:Ht,grid:O?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(U?!it(q,r,N):Ke(q,r,N)))||Gn({activeIndex:e,type:n&&!t?l:be(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>w(hr.reference,{onKeyDown(e){O&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,O,X]),_r=H.useMemo(()=>w(C,mr.floating),[mr.floating]),vr=H.useMemo(()=>w(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:s,id:at,selectionMode:b,disabled:V,readOnly:E,isItemEqualToValue:N}},[hr.item,at,b,V,E,N]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Vt(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};A(()=>{X.update({...xr,inputOwnsFormValue:b===`none`&&(Oe||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=v(se,Ze.inputRef,Et),Cr=H.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:he(wn,M),[wn,M]),Tr=U&&Array.isArray(q)&&q.length>0,Er=!U&&!(b===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=he(e,M);return(0,J.jsx)(`input`,{type:`hidden`,form:re,name:Gt,value:t,disabled:V},t)}),[U,q,re,Gt,M,V]),kr=(0,J.jsxs)(H.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...Ze.getValidationProps(V,{onFocus(){Nn?An?.focus():(Tt.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||E)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=P(p,e.nativeEvent),i=()=>Ut.current.findIndex(e=>he(e,M).toLowerCase()===n||mt(e).toLowerCase()===n);function a(){if(b===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=Ct.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),I&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:at&&Dr==null?`${at}-hidden-input`:void 0,form:re,name:Dr,type:We($e!==j,Gt,Fe,ae,se),autoComplete:Fe,disabled:V,required:ae&&!Tr,readOnly:E,value:wr,ref:Sr,style:Dr?we:ee,onInvalid:Ae,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:V,children:kr})})})})})}function un(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(ln,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function Y(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?m(a,o,i):b(a,o,i)),(0,J.jsx)(H.Fragment,{children:d})}var dn=`data-popup-side`,fn=`data-list-empty`,pn={...Ve,...ct,popupSide:e=>e?{[dn]:e}:null,listEmpty:e=>e?{[fn]:``}:null},X=H.createContext(void 0);function Z(){return H.useContext(X)}var mn=H.createContext(void 0);function hn(e){let t=H.useContext(mn);if(t===void 0&&!e)throw Error(Mt(21));return t}var gn=H.forwardRef(function(e,t){let n=W(),{buttonRef:r,getButtonProps:i}=R({native:!1}),a=v(t,r);function o(e){n.setOpen(!1,P(Et,e.nativeEvent,e.currentTarget))}let s=i({onClick:o});return(0,J.jsx)(`span`,{ref:a,...s,"aria-label":`Dismiss`,tabIndex:void 0,style:we})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return G().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=H.forwardRef(function(e,n){let{render:r,className:i,disabled:a=!1,id:o,style:s,...c}=e,{state:l,disabled:u,setTouched:d,validationMode:m,validation:h}=yt(),{labelId:g}=t(),_=Z(),v=!!hn(!0),y=W(),ee=$t(),b=ot(),x=y.useState(`required`),ne=K(),S=y.useState(`readOnly`),C=y.useState(`name`),w=y.useState(`form`),T=y.useState(`selectionMode`),re=y.useState(`autoHighlight`),ie=y.useState(`inputProps`),E=y.useState(`triggerProps`,!0),D=y.useState(`open`),ae=y.useState(`mounted`),oe=y.useState(`selectedValue`),se=y.useState(`id`),O=y.useState(`inline`),ce=y.useState(`modal`),k=!!re,le=_n(y),ue=u||ne||a,de=vn(),fe=Je(ue,y.context.inputRef),pe=v||O,me=!pe||ce,he=xe(o??(pe?void 0:se)),ge=v?He:l,[_e,ve]=H.useState(null),ye=H.useRef(!1),j=H.useRef(null);A(()=>{D||(j.current=null)},[D]);let Se=T===`none`&&!v,Ce=f(e=>{let t=v||y.state.inline;t&&!y.state.hasInputValue&&y.context.setInputValue(``,P(p)),y.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Se})}),we=v?c:h.getValidationProps(ue,c);function M(e){y.context.setIndices({activeIndex:null,selectedIndex:null,type:be(e),event:e})}let N={...ge,open:D,disabled:ue,readOnly:S,popupSide:le,listEmpty:de},Te=te(`input`,e,{state:N,ref:[n,y.context.inputRef,Ce],props:[ie,E,{value:_e??ee,"aria-readonly":S||void 0,"aria-required":x||void 0,"aria-labelledby":g,disabled:ue,readOnly:S,required:T===`none`?x:void 0,form:w,...Se&&C&&{name:C},id:he,onFocus(){if(fe(!0),!O)return;let e=j.current;j.current=null,e!=null&&Object.hasOwn(y.context.valuesRef.current,e)&&y.context.setIndices({activeIndex:e})},onBlur(){d(!0),fe(!1);let e=y.state.activeIndex;if(O&&e!==null&&re!==`always`&&(j.current=e,y.context.setIndices({activeIndex:null})),m===`onBlur`){let e=T===`none`?ee:oe;h.commit(e)}},onCompositionStart(e){Ft||(ye.current=!0,ve(e.currentTarget.value))},onCompositionEnd(e){ye.current=!1;let t=e.currentTarget.value;ve(null),y.context.setInputValue(t,P(At,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=ye.current||!r;function a(e){!S&&!ue&&e&&i&&(y.setOpen(!0,P(At,t)),k||M(t))}if(ye.current){let n=e.currentTarget.value;ve(n),n===``&&!y.state.openOnInputClick&&!y.state.inputInsidePopup&&y.setOpen(!1,P(Bt,t));let r=n.trim(),i=k&&r!==``;a(r),D&&y.state.activeIndex!==null&&!i&&M(t);return}let o=P(At,t);if(y.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=P(Bt,t);s&&!y.state.inputInsidePopup&&(T===`single`&&y.context.setSelectedValue(null,c),y.state.openOnInputClick||y.setOpen(!1,c)),a(e.currentTarget.value.trim()),D&&y.state.activeIndex!==null&&!k&&M(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(ue||S){S&&e.key===`Enter`&&D&&y.state.activeIndex!==null&&L(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=b===`rtl`;if(e.key===`Home`){L(e);let n=Re&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){L(e);let i=Re&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!ae&&e.key===`Escape`){let t=T===`multiple`&&Array.isArray(oe)?oe.length===0:oe===null,n=P(ht,e.nativeEvent),r=T===`multiple`?[]:null;y.context.setInputValue(``,n),y.context.setSelectedValue(r,n),t||y.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(_&&e.key===`Backspace`&&t.value===``&&Array.isArray(oe)&&oe.length>0){let t=_.current.length,n=t>0?t-1:oe.length-1,r=oe.filter((e,t)=>t!==n);M(e.nativeEvent),y.context.setSelectedValue(r,P(p,e.nativeEvent))}else if(_&&e.key===yn(b)[0]&&(t.selectionStart??0)===0&&oe.length>0&&(e.preventDefault(),_.current[_.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&D&&t.value===``)L(e),y.state.activeIndex!==null&&xn(y,y.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&D){let t=y.state.activeIndex,n=e.nativeEvent;if(t===null){if(O)return;y.setOpen(!1,P(p,n));return}L(e),xn(y,t,n)}}}},we],stateAttributesMapping:pn}),Ee=v?(0,J.jsx)(pt.Provider,{value:wt,children:Te}):Te;return(0,J.jsxs)(H.Fragment,{children:[D&&me&&(0,J.jsx)(gn,{ref:y.context.startDismissRef}),Ee]})});function Cn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=Ot(e.nativeEvent),a=st(i)?i:null;a&&!Me(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||Fe(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,P(Lt,e.nativeEvent))))}var Q=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=yt(),s=W(),c=s.useState(`open`),l=s.useState(`disabled`),u=s.useState(`readOnly`),d=s.useState(`hasSelectedValue`),f=s.useState(`selectionMode`),p=_n(s),m=l,h=vn(),g=f!==`none`&&!d,_={...o,open:c,disabled:m,readOnly:u,popupSide:p,listEmpty:h,placeholder:g},v=s.useStateSetter(`inputGroupElement`);return te(`div`,e,{ref:[t,v],props:[{role:`group`,onMouseDown(e){Cn(e,s,m,e=>Me(s.context.chipsContainerRef.current,e))}},a],state:_,stateAttributesMapping:pn})}),wn=H.forwardRef(function(e,n){let{render:r,className:i,nativeButton:a=!0,disabled:o=!1,id:s,style:c,...l}=e,{state:u,disabled:d,setTouched:f,validationMode:m,validation:h}=yt(),{labelId:g}=t(),v=W(),y=v.useState(`selectionMode`),ee=K(),b=v.useState(`readOnly`),x=v.useState(`required`),ne=v.useState(`positionerElement`),S=v.useState(`listElement`),C=v.useState(`popupElementId`),w=v.useState(`triggerProps`,!0),T=v.useState(`inputInsidePopup`),re=v.useState(`id`),ie=v.useState(`labelId`),E=v.useState(`open`),D=v.useState(`selectedValue`),ae=v.useState(`activeIndex`),oe=v.useState(`selectedIndex`),se=v.useState(`hasSelectedValue`),O=$t(),ce=fe(),k=d||ee||o,le=vn(),ue=_n(v),de=H.useRef(null),me=Je(k,de);pe({id:T?s:void 0});let he=T?s??re:s,ge=Ct(g,ie),_e;E&&T?_e=C??rn(re):E&&(_e=S?.id);let ve=H.useRef(``);function A(e){ve.current=e.pointerType}let{reference:ye}=N(v.interactions,{enabled:!E&&!b&&!ee&&y===`single`,listRef:v.context.labelsRef,activeIndex:ae,selectedIndex:oe,onMatch(e){let t=v.context.valuesRef.current[e];t!==void 0&&v.context.setSelectedValue(t,P(p))}}),{reference:be}=_(v.interactions,{enabled:!ee,event:`mousedown`,stickIfOpen:!1}),{buttonRef:xe,getButtonProps:j}=R({native:a,disabled:k}),Se={...u,readOnly:b,open:E,disabled:k,popupSide:ue,listEmpty:le,placeholder:y!==`none`&&!se},we=v.useStateSetter(`triggerElement`);return te(`button`,e,{ref:[n,xe,de,we],state:Se,props:[w,be,ye,{id:he,tabIndex:T?0:-1,role:T?`combobox`:void 0,"aria-expanded":E,"aria-haspopup":T?`dialog`:`listbox`,"aria-controls":_e,"aria-required":T&&x||void 0,"aria-readonly":T&&b||void 0,"aria-labelledby":ge,onPointerDown:A,onPointerEnter:A,onFocus(){me(!0),k||ce.start(0,v.context.forceMount)},onBlur(e){if(!Me(ne,e.relatedTarget)&&(f(!0),me(!1),m===`onBlur`)){let e=y===`none`?O:D;h.commit(e)}},onMouseDown(e){if(k||(T||v.interactions.set(`anchorElement`,e.currentTarget),v.context.forceMount(),ve.current!==`touch`&&(v.context.inputRef.current?.focus(),T||e.preventDefault()),E))return;let t=Rt(e.currentTarget);function n(e){let t=v.state.triggerElement;if(!t)return;let n=Ot(e),r=v.state.positionerElement,i=v.state.listElement;Me(t,n)||Me(r,n)||Me(i,n)||Ce(e,t)||v.setOpen(!1,P(St,e))}T&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(L(e),v.setOpen(!0,P(Nt,e.nativeEvent)),v.context.inputRef.current?.focus())}},h.getValidationProps(k,l),j],stateAttributesMapping:pn})}),Tn=H.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=G(),r=H.useContext(Tn)||n;return(0,J.jsx)(H.Fragment,{children:r.map(t)})}var Dn=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=W(),l=!!hn(!0),{filteredItems:u,hasItems:d}=G(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,y=u.length===0,ee=c.useStateSetter(`positionerElement`),b=c.useStateSetter(`listElement`),x=H.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(En,{children:o}):o,[o]),ne={empty:y},S=c.useState(`defaultPopupId`),C=te(`div`,e,{state:ne,ref:[t,b,l?null:ee],props:[h,{children:x,tabIndex:-1,id:S,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;L(e),xn(c,t,e.nativeEvent)}}},s]});if(g)return C;let w=d&&!_?void 0:c.context.labelsRef;return(0,J.jsx)(De,{elementsRef:c.context.listRef,labelsRef:w,children:C})}),On=H.createContext(void 0);function kn(){let e=H.useContext(On);if(e===void 0)throw Error(Mt(20));return e}var An=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,i=W(),a=i.useState(`mounted`),o=i.useState(`forceMounted`);return a||n||o?(0,J.jsx)(On.Provider,{value:n,children:(0,J.jsx)(de,{ref:t,...r})}):null}),jn=H.forwardRef(function(e,t){let n=W(),r=kn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=vn(),{element:f,positioning:p,open:m,mounted:h}=F(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??je,lazyFlip:!0},state:{empty:d}});return k(m&&i,a===`touch`,o,s),A(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(mn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(ae,{inert:ce(!m),cutout:l??c??s}),f]})}),Mn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:s,...c}=e,l=W(),u=hn(),f=l.useState(`mounted`),p=l.useState(`open`),m=l.useState(`openMethod`),h=l.useState(`instantType`),g=l.useState(`popupProps`),_=l.useState(`transitionStatus`),v=l.useState(`inputInsidePopup`),y=l.useState(`inputElement`),ee=l.useState(`modal`),b=l.useState(`id`),x=vn(),S=c.id??(v?rn(b):void 0);A(()=>(l.set(`popupElementId`,l.context.popupRef.current?.id||S),()=>{l.set(`popupElementId`,void 0)}),[l,S]),ne({open:p,ref:l.context.popupRef,onComplete(){p&&l.context.onOpenChangeComplete?.(!0)}});let C={open:p,side:u.side,align:u.align,anchorHidden:u.anchorHidden,transitionStatus:_,empty:x,instant:h},w=te(`div`,e,{state:C,ref:[t,l.context.popupRef,l.useStateSetter(`popupElement`)],props:[g,{id:S,role:v?`dialog`:`presentation`,onFocus(e){let t=Ot(e.nativeEvent);m!==`touch`&&(Me(l.state.listElement,t)||t===e.currentTarget)&&l.context.inputRef.current?.focus()}},o(_),c],stateAttributesMapping:bt}),T=a===void 0?v?e=>e===`touch`?l.context.popupRef.current:y:!1:a,re=s??(v?void 0:!1),ie=!v||ee;return(0,J.jsx)(d,{store:l.interactions,disabled:!f,modal:ie,openInteractionType:m,initialFocus:T,returnFocus:re,getInsideElements:()=>[l.context.startDismissRef.current,l.context.endDismissRef.current],children:(0,J.jsxs)(H.Fragment,{children:[w,ie&&(0,J.jsx)(gn,{ref:l.context.endDismissRef})]})})}),$=H.createContext(void 0),Nn=H.createContext(!1);function Pn(){return H.useContext(Nn)}var Fn=ze(kt(),1);function In(e){let{componentProps:t,forwardedRef:n,virtualized:r,indexFromFilter:i}=e,{render:a,className:o,style:s,value:c=null,index:l,disabled:u=!1,nativeButton:d=!1,...f}=t,p=mt({guess:!0,index:l}),m=W(),h=Pn(),g=en(),{props:_,id:v,selectionMode:y,disabled:ee,readOnly:b,isItemEqualToValue:x}=m.useState(`itemRoot`),ne=ee||u,S=y!==`none`,C=l??i??p.index,w=C!==-1,T=m.useState(`isActive`,C),re=m.useState(`isSelected`,c),ie=H.useRef(null),E=v!=null&&w?`${v}-${C}`:void 0,D=!!re&&S;A(()=>{if(!w||!r&&l==null)return;let e=m.context.listRef.current;return e[C]=ie.current,()=>{delete e[C]}},[w,r,C,l,m]),A(()=>{if(!w||g)return;let e=m.context.valuesRef.current;return e[C]=c,()=>{delete e[C]}},[w,g,C,c,m]),A(()=>{if(!w||g)return;let e=m.state.selectedValue,t=m.state.selectedIndex;m.state.selectionMode===`multiple`&&Array.isArray(e)?t=Pe(C,c,m.context.valuesRef.current,e,x,t):Ke(c,e,x)&&(t=C),m.set(`selectedIndex`,t)},[w,g,m,C,c,x]);let{getButtonProps:ae,buttonRef:oe}=R({disabled:ne,focusableWhenDisabled:!0,native:d,composite:!0}),se={disabled:ne,selected:D,highlighted:T};function O(e){function t(){m.context.handleSelection(e,c)}m.state.submitOnItemClick?(Fn.flushSync(t),m.context.requestSubmit()):t()}let ce={id:E,role:h?`gridcell`:`option`,"aria-selected":S?D:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(m.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){ne||b||O(e.nativeEvent)},onMouseUp(e){let t=m.context.pointerDownItemRef.current===e.currentTarget;m.context.pointerDownItemRef.current=null,ne||b||e.button!==0||t||!T||O(e.nativeEvent)}},k=te(`div`,t,{ref:[oe,n,p.ref,ie],state:se,props:[_,ce,f,ae]});return(0,J.jsx)($.Provider,{value:D,children:k})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=G(),a=t.value??null,o=gt(i,a,r);return(0,J.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,J.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),c=o.useState(`hasSelectionChips`),l=H.useRef([]),u=te(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[c?{role:`toolbar`}:s,{onMouseDown(e){Cn(e,o,o.state.disabled)}},a]});return(0,J.jsx)(X.Provider,{value:l,children:(0,J.jsx)(De,{elementsRef:l,children:u})})}),Bn=H.createContext(void 0);function Vn(){let e=H.useContext(Bn);if(e===void 0)throw Error(Mt(17));return e}var Hn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=Z(),c=ot(),u=o.useState(`disabled`),d=o.useState(`readOnly`),f=o.useState(`selectedValue`),{ref:m,index:h}=mt();function g(e){let t=h,[n,r]=yn(c);return e.key===n?(e.preventDefault(),t=h>0?h-1:void 0):e.key===r?(e.preventDefault(),t=h<s.current.length-1?h+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(h,f.length),L(e),Fn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:l,event:e.nativeEvent}),o.context.setSelectedValue(f.filter((e,t)=>t!==h),P(p,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(L(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(L(e),Fn.flushSync(()=>{o.setOpen(!0,P(Nt,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let _=te(`div`,e,{ref:[t,m],state:{disabled:u,readOnly:d},props:[{tabIndex:-1,"aria-disabled":u||void 0,onKeyDown(e){if(u||d)return;let t=g(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Bn.Provider,{value:h,children:_})}),Un=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,style:o,...s}=e,c=W(),l=Vn(),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`selectedValue`),p=c.useState(`isItemEqualToValue`),m=u||i,{buttonRef:h,getButtonProps:g}=R({native:a,disabled:m||d,focusableWhenDisabled:!0}),_={disabled:m};function v(e){let t=e.nativeEvent,n=P(Ue,t),r=c.state.activeIndex;if(r!=null){let e=gt(c.context.valuesRef.current,f[l],p);e!==-1&&r===e&&c.context.setIndices({activeIndex:null,type:be(t),event:t})}return c.context.setSelectedValue(f.filter((e,t)=>t!==l),n),c.context.inputRef.current?.focus(),n}return te(`button`,e,{ref:[t,h],state:_,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){v(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||v(e).isPropagationAllowed||L(e)}},s,g]})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=G(),c=W(),l=Kt(),u=s.length===0?a:null;return te(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...Xe,...I},Kn=H.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,nativeButton:a=!0,keepMounted:o=!1,style:s,...c}=e,{disabled:l}=yt(),u=W(),d=u.useState(`selectionMode`),f=u.useState(`disabled`),p=u.useState(`readOnly`),m=u.useState(`open`),h=u.useState(`selectedValue`),g=u.useState(`hasSelectionChips`),_=$t(),v=!1;v=d===`none`?_!==``:d===`single`?h!=null:g;let y=l||f||i,{buttonRef:ee,getButtonProps:b}=R({native:a,disabled:y}),{mounted:x,transitionStatus:S,setMounted:C}=ke(v),w={disabled:y,visible:v,open:m,transitionStatus:S};ne({open:v,ref:u.context.clearRef,onComplete(){v||C(!1)}});let T=te(`button`,e,{state:w,ref:[t,ee,u.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(y||p)return;let t=be(e);u.context.setInputValue(``,P(lt,e.nativeEvent)),d===`none`?u.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(u.context.setSelectedValue(Array.isArray(h)?[]:null,P(lt,e.nativeEvent)),u.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),u.context.inputRef.current?.focus()}},c,b],stateAttributesMapping:Gn});return o||x?T:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,J.jsx)(Ne,{children:(0,J.jsx)(un,{autoHighlight:e,...t})})}var Yn=Y;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:r,openLabel:i,className:o,style:s,ref:c,...l}){let u=Ge(qn,{clear:r,open:i});return(0,J.jsx)(Q,{className:se(`ui-combobox`,o),style:s,render:(0,J.jsx)(a,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,J.jsx)(M,{icon:Oe,size:at[e]})}),(0,J.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${ft}`,"aria-label":u.open,children:(0,J.jsx)(M,{icon:Ze,size:at[e]})})]})}),children:(0,J.jsx)(Sn,{ref:It(c),className:`ui-field-box__control`,...l})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:i,...o}){let s=It(i);return(0,J.jsx)(Q,{className:se(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(a,{size:`large`}),children:(0,J.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(Y,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Sn,{ref:s,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...o})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=Ge(qn,{remove:e});return(0,J.jsxs)(Hn,{className:se(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${ft}`,"aria-label":i.remove,children:(0,J.jsx)(M,{icon:Oe,size:12})})]})}function $n({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,J.jsxs)(wn,{ref:It(i),className:E(e,n),...a,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,J.jsx)(M,{icon:Ze,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:r=6,search:i,empty:o,foot:s,container:c,className:l,children:u,...d}){let f=Ge(qn),[p,m]=z();return(0,J.jsx)(An,{container:Be(c),children:(0,J.jsx)(jn,{ref:m,className:se(`ui-option-positioner`,p),positionMethod:`fixed`,side:e,align:t,sideOffset:r,collisionPadding:12,children:(0,J.jsxs)(Mn,{className:Se(l),...d,children:[i!==void 0&&(0,J.jsx)(a,{className:`ui-combobox-search`,leading:(0,J.jsx)(M,{icon:n}),children:(0,J.jsx)(Sn,{className:`ui-field-box__control`,placeholder:i,"aria-label":i})}),(0,J.jsx)(Wn,{className:`ui-combobox-empty`,children:o??f.empty}),(0,J.jsx)(Ut,{children:(0,J.jsx)(Dn,{className:`ui-option-list`,children:u})}),s!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:s})]})})})}function tr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(Rn,{className:c(r),...a,children:(0,J.jsx)(me,{icon:e,tag:t,description:n,text:y(i),label:i})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=Ie({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=xt(rr);return(0,J.jsxs)(Jn,{items:e.cities,children:[(0,J.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=xt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=xt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=xt(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,J.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,J.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,J.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,J.jsx)(er,{search:t.byName,empty:t.none,foot:(0,J.jsx)(qe,{tone:`plain`,size:`small`,leading:(0,J.jsx)(M,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=xt(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,H.useState)(t.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,J.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)(Qn,{children:e.label},e.value))}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=xt(rr);return(0,J.jsxs)($e,{children:[(0,J.jsx)(nt,{id:`basic`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.typing,note:e.typingNote,of:ir}),(0,J.jsx)(nt,{id:`chosen`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.chosen,of:ar}),(0,J.jsx)(nt,{id:`disabled`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:or}),(0,J.jsx)(nt,{id:`owner`,code:{ja:`import { Plus } from "lucide-react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.inside,note:e.insideNote,of:sr}),(0,J.jsx)(nt,{id:`guests`,code:{ja:`import { useState } from "react";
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