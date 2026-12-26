import{t as e}from"./plus-DhVjsjne.js";import{$a as t,$s as n,Ai as r,Ao as i,As as a,Bi as o,Bo as s,Cc as c,Co as l,Do as u,Ds as d,Ec as f,Eo as p,Fc as m,Fn as h,Ga as ee,Gc as g,Gn as _,Go as v,Ha as te,Ho as ne,Ic as y,In as b,Ja as x,Ka as re,Lc as S,Li as C,Ln as w,Lo as T,Ls as E,Mc as D,Mn as O,Mo as k,Nc as A,Nn as ie,No as ae,Oc as oe,Oo as j,Os as se,Pn as ce,Po as le,Qa as ue,Qs as de,Rc as fe,Ri as pe,Rn as me,Ro as he,Sc as M,Ss as ge,Tc as _e,To as ve,Ua as ye,Un as be,Uo as xe,Vi as Se,Vn as Ce,Vo as we,Wn as N,Wo as P,Xa as Te,Xo as Ee,Xs as De,Ya as Oe,Yc as ke,Yo as Ae,Za as je,Zo as Me,_c as Ne,_o as Pe,_s as Fe,_t as Ie,ac as Le,ai as Re,ao as ze,as as Be,bc as Ve,bs as He,cc as Ue,cl as We,ct as Ge,dc as Ke,dt as qe,fc as Je,ft as Ye,g as Xe,gc as Ze,gl as Qe,go as $e,gt as et,h as tt,hc as nt,hl as rt,ho as F,hs as it,ht as at,ic as I,io as ot,is as st,ji as ct,jo as lt,kc as ut,ki as dt,ko as ft,la as pt,ls as mt,lt as ht,mc as gt,ml as _t,ms as vt,mt as yt,no as bt,ns as L,os as xt,pc as St,po as Ct,pt as wt,qa as Tt,qo as Et,rc as Dt,rs as Ot,si as kt,st as At,tc as jt,ts as Mt,ut as Nt,vc as Pt,vs as Ft,vt as It,wo as Lt,ws as Rt,xc as R,ya as zt,yr as z,ys as Bt,yt as Vt,zc as Ht,zi as B,zo as Ut}from"./index-cJFtIsY0.js";var Wt=new Map;function V(e={}){let{locale:t,...n}=e,r={usage:`search`,sensitivity:`base`,ignorePunctuation:!0,...n},i=`${z(t)}|${JSON.stringify(r)}`,a=Wt.get(i);if(a)return a;let o=new Intl.Collator(t,r),s={contains(e,t,n){if(!t)return!0;let r=w(e,n);for(let e=0;e<=r.length-t.length;e+=1)if(o.compare(r.slice(e,e+t.length),t)===0)return!0;return!1},startsWith(e,t,n){if(!t)return!0;let r=w(e,n);return o.compare(r.slice(0,t.length),t)===0},endsWith(e,t,n){if(!t)return!0;let r=w(e,n),i=t.length;return r.length>=i&&o.compare(r.slice(r.length-i),t)===0}};return Wt.set(i,s),s}var H=Qe(rt(),1),Gt=`⁠`;function U(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),n=null;for(;t.nextNode();){let e=t.currentNode;e.nodeValue!==``&&(n=e)}return n}function Kt(e=!0){let t=a(),n=H.useRef(null);return H.useEffect(()=>{if(!e||Pt)return;let r=n.current;if(r==null)return;let i=U(r);if(i==null)return;let a=i.data,o=`${a}${Gt}`;return i.nodeValue=o,t.start(200,()=>{i.nodeValue===o&&(i.nodeValue=a)}),()=>{t.clear(),i.nodeValue===o&&(i.nodeValue=a)}},[e,n,t]),n}function qt(e,t,n,r,i,a,o,s,c,l=2){let u=ae(n.current,{event:e,orientation:r,loopFocus:i,rtl:a,cols:l,disabledIndices:o,minIndex:s,maxIndex:c,prevIndex:t>c?s:t,stopEvent:!0});return le(n.current,u)?void 0:u}var Jt=H.createContext(void 0),Yt=H.createContext(void 0),Xt=H.createContext(!1),Zt=H.createContext(``),Qt=H.createContext(!1);function W(){let e=H.useContext(Jt);if(!e)throw Error(Ve(22));return e}function G(){let e=H.useContext(Yt);if(!e)throw Error(Ve(24));return e}function $t(){return H.useContext(Zt)}function en(){return H.useContext(Xt)}function K(){return H.useContext(Qt)}var tn={...Nt,items:e=>e.items,hasNullItemLabel:(e,t)=>t?ie(e.items):!1,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:n}=e;return t==null?!1:n===`multiple`&&Array.isArray(t)?t.length>0:!0},inline:e=>e.inline,isSelected:(e,t)=>{let n=e.isItemEqualToValue,r=e.selectedValue;return Array.isArray(r)?r.some(e=>qe(t,e,n)):qe(t,r,n)},listProps:e=>e.listProps,inputProps:e=>e.inputProps,itemRoot:e=>e.itemRoot,popupElementId:e=>e.popupElementId,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,interactionOpen:e=>Me.open(e)||e.inline,interactionPositionerElement:e=>e.positionerElement,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,name:e=>e.name,form:e=>e.form,grid:e=>e.grid,virtualized:e=>e.virtualized,autoHighlight:e=>e.autoHighlight,adaptiveOrigin:e=>e.adaptiveOrigin},nn=class extends ht{interactions=q(this);getAnchorElement(e){return e.inputInsidePopup?e.triggerElement:e.inputElement}isOpenChangeIgnored(e){return e===this.select(`open`)}prepareUnmount(){return this.context.handleUnmount(),{}}};function q(e){let t=e=>e===`open`?`interactionOpen`:e===`positionerElement`?`interactionPositionerElement`:e;return{select:n=>e.select(t(n)),useState:n=>e.useState(t(n)),set:(t,n)=>e.set(t,n),setOpen:e.setOpen,context:e.context,clearPositioning:()=>e.clearPositioning()}}function rn(e){return e==null?void 0:`${e}-popup`}function an(e,t){return(n,r)=>n!=null&&e.contains(n,r,t)}function on(e,t,n){let r=t.trim(),i=n.trim();return r!==``&&r.length===i.length&&e.contains(r,i)}var sn=V;function cn(e,t,n){let r=e.get(t);if(r!==void 0||n===Ye)return r;for(let[r,i]of e)if(qe(r,t,n))return i}var J=oe();function ln(e){let{id:n,onOpenChangeComplete:r,defaultSelectedValue:i=null,selectedValue:a,onSelectedValueChange:o,defaultInputValue:l,inputValue:p,open:h,defaultOpen:ee=!1,selectionMode:g,name:v,form:b,disabled:C=!1,readOnly:E=!1,required:D=!1,inputRef:ie,grid:ae=!1,items:oe,filteredItems:j,filter:le,filterQuery:ue,openOnInputClick:de=!0,autoHighlight:pe=!1,keepHighlight:_e=!1,highlightItemOnHover:ve=!0,loopFocus:Se=!0,itemToStringLabel:Ce,itemToStringValue:N,isItemEqualToValue:P=Ye,virtualized:Te=!1,inline:De=!1,fillInputOnItemPress:Oe=!0,modal:ke=!1,limit:je=-1,autoComplete:Me=`list`,formAutoComplete:Ne,locale:Pe,submitOnItemClick:Ie=!1}=e,{clearErrors:Le}=te(),{setDirty:Re,validityData:ze,setFilled:Be,name:He,disabled:Ue,setTouched:We,setFocused:Xe,validationMode:Ze,validation:Qe,setValidityData:$e}=t(),tt=u(),nt=x({id:n}),rt=sn({locale:Pe}),F=Array.isArray(oe)?null:oe;if(F&&typeof F.label!=`function`)throw Error(Ve(100));let I=F?F.data:oe,ot=F?.value,st=ot?void 0:I,ct=H.useMemo(()=>{if(!j||!ot)return;let e=O(j),t=e.map(ot),n;return{values:t,findItem(r,i){if(!n){n=new Map;for(let r=0;r<t.length;r+=1)n.has(t[r])||n.set(t[r],e[r])}return cn(n,r,i)}}},[j,ot]),ut=H.useMemo(()=>F?e=>F.label(e,P,e=>{let t=ct?.findItem(e,P);return t==null?w(e,Ce):F.itemLabel(t)}):Ce,[F,Ce,ct,P]),dt=H.useMemo(()=>F?Object.assign(e=>F.itemLabel(e),{selected:e=>w(e,ut)}):Ce,[F,ut,Ce]);function ft(e){return w(e,ut)}let[pt,mt]=H.useState(!1),[ht,_t]=H.useState(null),bt=H.useRef(ht),L=H.useRef([]),xt=H.useRef([]),Ct=H.useRef(null),Et=H.useRef(null),Dt=H.useRef(null),Ot=H.useRef(null),kt=H.useRef(null),At=H.useRef(null),jt=H.useRef(!1),Nt=H.useRef(null),Pt=H.useRef(null),Lt=H.useRef(null),z=Ht(()=>({index:-1,query:null})).current,B=H.useRef(null),Ut=H.useRef([]),Wt=H.useRef(null),V=Ue||C,Gt=He??v,U=g===`multiple`,Kt=g===`single`,W=p!==void 0||l!==void 0,G=I!==void 0,$t=j!==void 0,en=G||$t,K;K=pe===`always`?`always`:pe?`input-change`:!1;let[q,rn]=re({controlled:a,default:U?i??m:i,name:`Combobox`,state:`selectedValue`}),ln=H.useMemo(()=>le===null?()=>!0:le===void 0?an(rt,dt):le,[le,rt,dt]),un=Ht(()=>W?l??``:Kt?ft(q):``).current,[Y,dn]=re({controlled:p,default:un,name:`Combobox`,state:`inputValue`}),fn={id:nt,selectedValue:q,items:st,inline:De,selectionMode:g,name:Gt,form:b,disabled:V,readOnly:E,required:D,grid:ae,virtualized:Te,openOnInputClick:de,itemToStringLabel:ut,modal:ke,autoHighlight:K,isItemEqualToValue:P,submitOnItemClick:Ie,hasInputValue:W},pn=Ht(()=>({target:Ct,get current(){return this.target.current}})).current,{store:X,open:Z,transitionStatus:mn}=xe({open:h,defaultOpen:ee,onOpenChange:(e,t)=>Jn(e,t),onOpenChangeComplete:r,actionsRef:e.actionsRef},(e,t)=>new nn({...Ae(t),...e,...fn,labelId:void 0,forceMounted:!1,activeIndex:null,selectedIndex:null,listProps:{},inputProps:{},itemRoot:{props:y,id:nt,selectionMode:g,disabled:V,readOnly:E,isItemEqualToValue:P},listElement:null,popupElementId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:g===`none`,instantType:void 0,adaptiveOrigin:void 0},{...Ee(),handleUnmount:S,setInputValue:S,setSelectedValue:S,setIndices:S,handleSelection:S,forceMount:S,requestSubmit:S,listRef:L,labelsRef:xt,popupRef:Ct,emptyRef:At,inputRef:Et,startDismissRef:Ot,endDismissRef:kt,chipsContainerRef:Nt,clearRef:Pt,valuesRef:Ut,pointerDownItemRef:Wt,selectionEventRef:Lt},tn),pn),hn=ce(I),gn=!Z&&ht!==null?ht:String(Y).trim(),_n=Kt?ft(q):``,vn=Kt&&!pt&&gn!==``&&on(rt,_n,gn),yn=ue??gn,bn=vn?``:yn,xn=G&&$t&&vn&&(!F||F.hasValue(q,P)),Sn=H.useMemo(()=>I?O(I):m,[I]),Cn=H.useMemo(()=>{if(j&&!xn)return j;if(!I)return m;if(hn){let e=I,t=[],n=0;for(let r of e){if(je>-1&&n>=je)break;let e=je>-1?je-n:1/0,i=bn===``?r.items.slice(0,e):[];if(bn!==``)for(let t of r.items){if(i.length>=e)break;ln(t,bn,dt)&&i.push(t)}if(i.length>0){let e={...r,items:i};t.push(e),n+=i.length}}return t}if(bn===``)return je>-1?Sn.slice(0,je):Sn;let e=[];for(let t of Sn){if(je>-1&&e.length>=je)break;ln(t,bn,dt)&&e.push(t)}return e},[j,xn,I,hn,bn,je,ln,dt,Sn]),Q=H.useMemo(()=>{if(ct&&Cn===j)return ct.values;let e=O(Cn);return ot?e.map(e=>ot(e)):e},[Cn,j,ct,ot]);Vt(()=>{De&&Z&&G&&g!==`none`&&X.set(`selectedIndex`,yt(Q,q,P,U))});let wn=g===`none`?Y:q,Tn=H.useMemo(()=>g===`none`?wn:Array.isArray(q)?q.map(e=>me(e,N)):me(q,N),[wn,N,g,q]),En=X.useState(`activeIndex`),Dn=X.useState(`selectedIndex`),On=X.useState(`positionerElement`),kn=X.useState(`listElement`),An=X.useState(`triggerElement`),jn=X.useState(`inputElement`),Mn=X.useState(`inputGroupElement`),$=X.useState(`inline`),Nn=X.useState(`inputInsidePopup`),Pn=X.useState(`inputOwnsFormValue`),Fn=Kt&&!W&&!Nn,In=Fn&&!pt,Ln=en&&(Z||$)?In?_n:yn:null,Rn=Kt&&!Nn&&Y===_n,zn=s(An),{openMethod:Bn,triggerProps:Vn}=lt(Z),Hn=M(()=>Tn);ye(Nn?zn:Et,nt,wn,Hn,!V,v);let Un=M(()=>{I?xt.current=Q.map(ft):X.set(`forceMounted`,!0)});function Wn(t,n,r,i){if(n===-1&&z.index===-1)return;z.value=t,z.index=n,r!==void 0&&(z.pointer=r===Rt,z.query=n===-1||r===`none`?null:Ln,z.selection=q);let a=i&&r?r:ge,o=z.pointer?void 0:e.onInlineHighlight;e.onItemHighlighted?.(t,se(a,i,{index:n})),o?.(t)}let Gn=M(e=>{let t={};e.activeIndex!==void 0&&(t.activeIndex=e.activeIndex),e.selectedIndex!==void 0&&(t.selectedIndex=e.selectedIndex),X.update(t);let n=e.activeIndex;n!==void 0&&Wn(n===null?void 0:Ut.current[n],n??-1,e.type||`none`,e.event)}),Kn=M((t,n)=>{if(e.onInputValueChange?.(t,n),!n.isCanceled){if(jt.current=n.reason===it,n.reason===`input-change`){Z&&ht!==null&&_t(null);let e=n.event,r=e.inputType;if(e.type===`compositionend`||r!=null&&r!==``&&r!==`insertReplacementText`){let e=t.trim()!==``;e&&mt(!0),B.current={hasQuery:e};let n=X.state.listElement;if(!X.state.virtualized&&n){let e=Ct.current;for(let t of c(n.firstElementChild??n)){if(!f(t)||(e?!St(e,t):t.getAttribute(`role`)===`dialog`))break;if(zt(t)){t.scrollTop=0;break}}}e&&K&&X.state.activeIndex==null&&(Z||$)&&X.set(`activeIndex`,0)}}else n.reason===`input-clear`&&t===``&&X.state.inputInsidePopup&&(B.current={hasQuery:!1,selection:!0});dn(t)}}),qn=M(e=>{let t=!e&&Nn&&!$&&Y!==``&&(String(Y).trim()===ht||Y===_n);!e&&(t||Y===``||Rn)&&mt(!1),_t(null),t&&Kn(``,d(it))}),Jn=M((t,n)=>{if(n.reason===`escape-key`&&G&&Q.length===0&&!At.current&&n.allowPropagation(),e.onOpenChange?.(t,n),B.current?.hasQuery&&n.reason===`input-change`===n.isCanceled&&(B.current=null),!n.isCanceled&&(z.openedByKey=t&&n.reason===`list-navigation`,t&&ht!==null&&qn(n.reason===vt),!t&&pt&&(Kt?($||_t(gn),gn===``&&mt(!1)):U&&($||_t(gn),Nn&&Gn({activeIndex:null}),(!Nn||$)&&Kn(``,d(it,n.event,void 0,{isItemPress:n.reason===Ft})))),!t&&Nn&&(n.reason===`focus-out`||n.reason===`outside-press`)&&(We(!0),Xe(!1),Ze===`onBlur`))){let e=g===`none`?Y:q;Qe.commit(e)}}),Yn=M((e,t)=>{o?.(e,t),t.isCanceled||(rn(e),(g===`none`&&Ct.current&&Oe||Kt&&!X.state.inputInsidePopup)&&Kn(ft(e),d(t.reason,t.event)))}),Xn=M((e,t)=>{let n=gt(e),r=Lt.current??e;Lt.current=null;let i=d(Ft,r),a=Je(n,`a`)?.getAttribute(`href`);if(a)a.startsWith(`#`)&&X.setOpen(!1,i);else if(U){let e=Array.isArray(q)?q:[],n=It(e,t,P),r=n?et(e,t,P):[...e,t];if(Yn(r,i),i.isCanceled||!(Et.current&&Et.current.value.trim()!==``))return;if(X.state.inputInsidePopup){Kn(``,d(it,i.event,void 0,{isItemPress:!0}));let e=B.current;e&&!n&&(e.toggledValue=t)}else X.setOpen(!1,i)}else{if(Yn(t,i),i.isCanceled)return;X.setOpen(!1,i)}}),Zn=M(()=>{let e=Dt.current?.form??X.state.inputElement?.form;e&&typeof e.requestSubmit==`function`&&e.requestSubmit()}),Qn=M(()=>{if(mt(!1),_t(null),Gn(g===`none`?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),Kt||U&&!jt.current){let e=Kt&&!X.state.inputInsidePopup?ft(q):``;Et.current&&Et.current.value!==e&&Kn(e,d(e===``?it:ge))}}),$n=H.useMemo(()=>$&&On?{current:Je(On,`[role="dialog"]`)}:Ct,[$,On]);R(()=>{pn.target=$n},[pn,$n]),R(function(){let e=bt.current!==null&&ht===null;if(bt.current=ht,Z&&(!e||!G)||(Z||(Wt.current=null),g===`none`))return;let t=G?Q:Ut.current;Gn({selectedIndex:yt(t,q,P,U)})},[Z,ht,q,g,U,G,Q,P,Gn]),R(()=>{I&&(Ut.current=Q,L.current.length=Q.length)},[I,Q]),R(()=>{!Z&&B.current?.hasQuery&&(B.current=null)},[Z]);let er=M(()=>{if((z.query!==Ln||B.current)&&(z.query=null),!Z&&$&&$n.current){z.query=null,B.current=null;return}let e=en?Q:Ut.current,t=B.current;if(t){let n=Z||$||X.state.positionerElement?.hidden===!1;if(t.hasQuery){let t=Et.current;!K||String(Y).trim()===``||$&&K!==`always`&&(!t||Ke(t.ownerDocument)!==t)?B.current=null:n&&(e[0]!==void 0||!en)&&(X.set(`activeIndex`,0),B.current=null)}else if(String(Y).trim()===``&&(B.current=null,n)){let e=t.selection;K===`always`&&!e&&X.state.selectionMode===`none`&&X.set(`activeIndex`,0),queueMicrotask(()=>{if(!X.select(`open`)&&(!X.state.inline||$n.current)||Et.current&&Et.current.value.trim()!==``)return;let n=X.state.selectedValue,r=X.state.selectionMode===`multiple`;if(r&&Array.isArray(n)?n.length>0:X.state.selectionMode!==`none`&&n!=null){let e=en?Q:Ut.current,i=wt(e,t.toggledValue,X.state.isItemEqualToValue);X.set(`activeIndex`,i===-1?yt(e,n,X.state.isItemEqualToValue,r):i)}else e?X.set(`activeIndex`,null):K===`always`&&X.set(`activeIndex`,0)})}}if(!Z&&!$)return;let n=X.state.activeIndex;if(n==null){if(K===`always`&&e.length>0){X.set(`activeIndex`,0);return}Wn(void 0,-1,ge);return}let r=e[n],i=z.value,a=qe(r,i,P);if(z.query!==null&&i!==void 0&&z.index===n&&!a){let e=wt(Q,i,P);if(e!==-1){X.set(`activeIndex`,e),Wn(Q[e],e);return}}n>=e.length?(Wn(void 0,-1,ge),X.set(`activeIndex`,null)):z.index===n&&a||Wn(r,n,ge)});R(er,[En,K,er,z,Ln,en,Q,$,Z,$n,X,Y]),R(()=>{Be(g===`none`?String(Y)!==``:U?Array.isArray(q)&&q.length>0:q!=null)},[Be,g,Y,q,U]),H.useEffect(()=>{G&&K&&Q.length===0&&Gn({activeIndex:null})},[G,K,Q.length,Gn]);function tr(){Z&&gn!==``&&gn!==String(un)&&!Rn&&mt(!0)}function nr(){Z&&ht!==null&&qn(!1)}let rr=!1;function ir(){!rr&&Y!==_n&&(rr=!0,Kn(_n,d(ge)))}function ar(){g!==`none`&&(Le(Gt),Re(at(q,ze.initialValue,P)),Qe.change(q),Fn&&ir())}function or(){In&&ir()}function sr(){g===`none`&&(Le(Gt),Re(Y!==ze.initialValue),Qe.change(Y))}k(gn,tr),k(Z,nr),k(q,ar),k(_n,or),k(I,or),k(Y,sr);let cr=ae?`grid`:`listbox`,lr=Z||$,ur=lr?`true`:`false`,dr=lr?kn?.id:void 0,fr=H.useMemo(()=>{let e=jn?.tagName===`INPUT`,t=jn==null||e,n=t||lr,r=t?{autoComplete:`off`,spellCheck:`false`,autoCorrect:`off`,autoCapitalize:`none`}:{};return n&&(r.role=`combobox`,r[`aria-expanded`]=ur,r[`aria-haspopup`]=cr,r[`aria-controls`]=dr,r[`aria-autocomplete`]=E?`none`:Me),{reference:r,floating:{role:`presentation`}}},[jn,lr,ur,cr,dr,Me,E]),pr=we(X.interactions,{enabled:!V&&de,event:`mousedown-only`,toggle:!1,touchOpenDelay:Nn?0:100,reason:Fe}),mr=Mt(X.interactions,{enabled:!V&&!$,outsidePressEvent:{mouse:`sloppy`,touch:`intentional`},bubbles:$?!0:void 0,outsidePress(e){let t=gt(e);return!St(An,t)&&!St(Pt.current,t)&&!St(Nt.current,t)&&!St(Mn,t)}}),hr=_(X.interactions,{enabled:!V,id:nt,listRef:L,activeIndex:En,selectedIndex:Dn,virtual:!0,loopFocus:Se,allowEscape:Se&&!K,focusItemOnOpen:pt||g===`none`&&!K?!1:`auto`,focusItemOnHover:ve,resetOnPointerLeave:!_e,orientation:ae?`horizontal`:void 0,rtl:tt===`rtl`,disabledIndices:m,grid:ae?qt:void 0,onNavigate(e,t){if(!t&&!Z&&!($&&e===null)||!Z&&mn===`ending`)return;let n=z.openedByKey;z.openedByKey=!1;let r=z.selection;!t&&e!==null&&z.query!==null&&(Object.is(r,q)||(U?!at(q,r,P):qe(q,r,P)))||Gn({activeIndex:e,type:n&&!t?Bt:be(t),event:t?.nativeEvent})}}),gr=H.useMemo(()=>A(hr.reference,{onKeyDown(e){ae&&X.state.activeIndex==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&e.preventBaseUIHandler()}},mr.reference,pr.reference,fr.reference),[hr.reference,mr.reference,pr.reference,fr.reference,ae,X]),_r=H.useMemo(()=>A(ne,mr.floating),[mr.floating]),vr=H.useMemo(()=>A(hr.floating,fr.floating),[hr.floating,fr.floating]),yr=H.useMemo(()=>{let e=hr.item;return{props:e?{...e,onFocus:void 0}:y,id:nt,selectionMode:g,disabled:V,readOnly:E,isItemEqualToValue:P}},[hr.item,nt,g,V,E,P]);X.useContextCallback(`handleUnmount`,Qn),X.useContextCallback(`setInputValue`,Kn),X.useContextCallback(`setSelectedValue`,Yn),X.useContextCallback(`setIndices`,Gn),X.useContextCallback(`handleSelection`,Xn),X.useContextCallback(`forceMount`,Un),X.useContextCallback(`requestSubmit`,Zn);let br={popupProps:_r,listProps:vr,inputProps:gr,activeTriggerProps:Vn,itemRoot:yr};Vt(()=>{X.update(br)});let xr={...fn,...br,openMethod:Bn};R(()=>{X.update({...xr,inputOwnsFormValue:g===`none`&&(De||!X.state.inputInsidePopup)})},[X,...Object.values(xr)]);let Sr=fe(ie,Qe.inputRef,Dt),Cr=H.useMemo(()=>({hasItems:G,filteredItems:Cn,flatFilteredValues:Q}),[G,Cn,Q]),wr=H.useMemo(()=>Array.isArray(wn)?``:me(wn,N),[wn,N]),Tr=U&&Array.isArray(q)&&q.length>0,Er=!U&&!(g===`none`&&Pn),Dr=Er?Gt:void 0,Or=H.useMemo(()=>!U||!Array.isArray(q)||!Gt?null:q.map(e=>{let t=me(e,N);return(0,J.jsx)(`input`,{type:`hidden`,form:b,name:Gt,value:t,disabled:V},t)}),[U,q,b,Gt,N,V]),kr=(0,J.jsxs)(H.Fragment,{children:[e.children,(0,J.jsx)(`input`,{...Qe.getValidationProps(V,{onFocus(){Nn?An?.focus():(Et.current||An)?.focus()},onChange(e){if(!Er||e.nativeEvent.defaultPrevented||V||E)return;let t=e.currentTarget.value,n=t.toLowerCase(),r=d(ge,e.nativeEvent),i=()=>Ut.current.findIndex(e=>me(e,N).toLowerCase()===n||ft(e).toLowerCase()===n);function a(){if(g===`none`){Kn(t,r);return}let e=i();e===-1&&(e=Ut.current.findIndex((e,t)=>{let r=xt.current[t];return r!=null&&r.toLowerCase()===n}));let a=Ut.current[e];a!=null&&Yn(a,r)}Kt&&(Un(),I&&i()===-1&&X.set(`forceMounted`,!0)),queueMicrotask(a)}}),id:nt&&Dr==null?`${nt}-hidden-input`:void 0,form:b,name:Dr,type:Ge($e!==S,Gt,Ne,D,ie),autoComplete:Ne,disabled:V,required:D&&!Tr,readOnly:E,value:wr,ref:Sr,style:Dr?T:he,onInvalid:Tt,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Or]});return(0,J.jsx)(Jt.Provider,{value:X,children:(0,J.jsx)(Xt.Provider,{value:G,children:(0,J.jsx)(Yt.Provider,{value:Cr,children:(0,J.jsx)(Zt.Provider,{value:Y,children:(0,J.jsx)(Qt.Provider,{value:V,children:kr})})})})})}function un(e){let{multiple:t=!1,defaultValue:n,value:r,onValueChange:i,autoComplete:a,...o}=e;return(0,J.jsx)(ln,{...o,selectionMode:t?`multiple`:`single`,selectedValue:r,defaultSelectedValue:n,onSelectedValueChange:i,formAutoComplete:a})}function Y(e){let{children:t,placeholder:n}=e,r=W(),i=r.useState(`itemToStringLabel`),a=r.useState(`selectedValue`),o=r.useState(`items`),s=r.useState(`selectionMode`)===`multiple`,c=r.useState(`hasSelectedValue`),l=!c&&n!=null&&t==null,u=r.useState(`hasNullItemLabel`,l),d=null;return d=typeof t==`function`?t(a):t??(!c&&n!=null&&!u?n:s&&Array.isArray(a)?h(a,o,i):b(a,o,i)),(0,J.jsx)(H.Fragment,{children:d})}var dn=`data-popup-side`,fn=`data-list-empty`,pn={...I,...ze,popupSide:e=>e?{[dn]:e}:null,listEmpty:e=>e?{[fn]:``}:null},X=H.createContext(void 0);function Z(){return H.useContext(X)}var mn=H.createContext(void 0);function hn(e){let t=H.useContext(mn);if(t===void 0&&!e)throw Error(Ve(21));return t}var gn=H.forwardRef(function(e,t){let r=W(),{buttonRef:i,getButtonProps:a}=n({native:!1}),o=fe(t,i);function s(e){r.setOpen(!1,d(xt,e.nativeEvent,e.currentTarget))}let c=a({onClick:s});return(0,J.jsx)(`span`,{ref:o,...c,"aria-label":`Dismiss`,tabIndex:void 0,style:T})});function _n(e){let t=e.useState(`mounted`),n=e.useState(`popupSide`),r=e.useState(`positionerElement`);return t&&r?n:null}function vn(){return G().filteredItems.length===0}function yn(e){return e===`rtl`?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`]}function bn(e,t){let n=e>=t-1?t-2:e;return n>=0?n:void 0}function xn(e,t,n){let r=e.context.listRef.current[t];r&&(e.context.selectionEventRef.current=n,r.click(),e.context.selectionEventRef.current=null)}var Sn=H.forwardRef(function(e,n){let{render:r,className:i,disabled:a=!1,id:o,style:s,...c}=e,{state:l,disabled:f,setTouched:p,validationMode:m,validation:h}=t(),{labelId:ee}=Oe(),g=Z(),_=!!hn(!0),v=W(),te=$t(),ne=u(),y=v.useState(`required`),b=K(),x=v.useState(`readOnly`),re=v.useState(`name`),S=v.useState(`form`),C=v.useState(`selectionMode`),w=v.useState(`autoHighlight`),T=v.useState(`inputProps`),E=v.useState(`triggerProps`,!0),O=v.useState(`open`),k=v.useState(`mounted`),A=v.useState(`selectedValue`),ie=v.useState(`id`),ae=v.useState(`inline`),oe=v.useState(`modal`),j=!!w,se=_n(v),ce=f||b||a,le=vn(),de=Te(ce,v.context.inputRef),fe=_||ae,pe=!fe||oe,me=Ut(o??(fe?void 0:ie)),he=_?ot:l,[_e,ve]=H.useState(null),ye=H.useRef(!1),xe=H.useRef(null);R(()=>{O||(xe.current=null)},[O]);let Se=C===`none`&&!_,Ce=M(e=>{let t=_||v.state.inline;t&&!v.state.hasInputValue&&v.context.setInputValue(``,d(ge)),v.update({inputElement:e,inputInsidePopup:t,inputOwnsFormValue:Se})}),we=_?c:h.getValidationProps(ce,c);function N(e){v.context.setIndices({activeIndex:null,selectedIndex:null,type:be(e),event:e})}let P={...he,open:O,disabled:ce,readOnly:x,popupSide:se,listEmpty:le},Ee=D(`input`,e,{state:P,ref:[n,v.context.inputRef,Ce],props:[T,E,{value:_e??te,"aria-readonly":x||void 0,"aria-required":y||void 0,"aria-labelledby":ee,disabled:ce,readOnly:x,required:C===`none`?y:void 0,form:S,...Se&&re&&{name:re},id:me,onFocus(){if(de(!0),!ae)return;let e=xe.current;xe.current=null,e!=null&&Object.hasOwn(v.context.valuesRef.current,e)&&v.context.setIndices({activeIndex:e})},onBlur(){p(!0),de(!1);let e=v.state.activeIndex;if(ae&&e!==null&&w!==`always`&&(xe.current=e,v.context.setIndices({activeIndex:null})),m===`onBlur`){let e=C===`none`?te:A;h.commit(e)}},onCompositionStart(e){Ne||(ye.current=!0,ve(e.currentTarget.value))},onCompositionEnd(e){ye.current=!1;let t=e.currentTarget.value;ve(null),v.context.setInputValue(t,d(vt,e.nativeEvent))},onChange(e){let t=e.nativeEvent,n=t.inputType,r=!n||n===`insertReplacementText`,i=ye.current||!r;function a(e){!x&&!ce&&e&&i&&(v.setOpen(!0,d(vt,t)),j||N(t))}if(ye.current){let n=e.currentTarget.value;ve(n),n===``&&!v.state.openOnInputClick&&!v.state.inputInsidePopup&&v.setOpen(!1,d(it,t));let r=n.trim(),i=j&&r!==``;a(r),O&&v.state.activeIndex!==null&&!i&&N(t);return}let o=d(vt,t);if(v.context.setInputValue(e.currentTarget.value,o),o.isCanceled)return;let s=e.currentTarget.value===``,c=d(it,t);s&&!v.state.inputInsidePopup&&(C===`single`&&v.context.setSelectedValue(null,c),v.state.openOnInputClick||v.setOpen(!1,c)),a(e.currentTarget.value.trim()),O&&v.state.activeIndex!==null&&!j&&N(t)},onKeyDown(e){if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;if(ce||x){x&&e.key===`Enter`&&O&&v.state.activeIndex!==null&&L(e);return}let t=e.currentTarget,n=t.scrollWidth-t.clientWidth,r=ne===`rtl`;if(e.key===`Home`){L(e);let n=Ze&&r?t.value.length:0;t.setSelectionRange(n,n),t.scrollLeft=0}else if(e.key===`End`){L(e);let i=Ze&&r?0:t.value.length;t.setSelectionRange(i,i),t.scrollLeft=r?-n:n}else if(!k&&e.key===`Escape`){let t=C===`multiple`&&Array.isArray(A)?A.length===0:A===null,n=d(mt,e.nativeEvent),r=C===`multiple`?[]:null;v.context.setInputValue(``,n),v.context.setSelectedValue(r,n),t||v.state.inline||n.isPropagationAllowed||e.stopPropagation()}else if(g&&e.key===`Backspace`&&t.value===``&&Array.isArray(A)&&A.length>0){let t=g.current.length,n=t>0?t-1:A.length-1,r=A.filter((e,t)=>t!==n);N(e.nativeEvent),v.context.setSelectedValue(r,d(ge,e.nativeEvent))}else if(g&&e.key===yn(ne)[0]&&(t.selectionStart??0)===0&&A.length>0&&(e.preventDefault(),g.current[g.current.length-1]?.focus()),e.which!==229){if(e.key===` `&&O&&t.value===``)L(e),v.state.activeIndex!==null&&xn(v,v.state.activeIndex,e.nativeEvent);else if(e.key===`Enter`&&O){let t=v.state.activeIndex,n=e.nativeEvent;if(t===null){if(ae)return;v.setOpen(!1,d(ge,n));return}L(e),xn(v,t,n)}}}},we],stateAttributesMapping:pn}),De=_?(0,J.jsx)(ue.Provider,{value:je,children:Ee}):Ee;return(0,J.jsxs)(H.Fragment,{children:[O&&pe&&(0,J.jsx)(gn,{ref:v.context.startDismissRef}),De]})});function Cn(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=gt(e.nativeEvent),a=_e(i)?i:null;a&&!St(e.currentTarget,a)||a!==e.currentTarget&&(r?.(a)||jt(a,e.currentTarget))||(e.preventDefault(),n||(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.setOpen(!0,d(Fe,e.nativeEvent))))}var Q=H.forwardRef(function(e,n){let{render:r,className:i,style:a,...o}=e,{state:s}=t(),c=W(),l=c.useState(`open`),u=c.useState(`disabled`),d=c.useState(`readOnly`),f=c.useState(`hasSelectedValue`),p=c.useState(`selectionMode`),m=_n(c),h=u,ee=vn(),g=p!==`none`&&!f,_={...s,open:l,disabled:h,readOnly:d,popupSide:m,listEmpty:ee,placeholder:g},v=c.useStateSetter(`inputGroupElement`);return D(`div`,e,{ref:[n,v],props:[{role:`group`,onMouseDown(e){Cn(e,c,h,e=>St(c.context.chipsContainerRef.current,e))}},o],state:_,stateAttributesMapping:pn})}),wn=H.forwardRef(function(e,r){let{render:i,className:o,nativeButton:s=!0,disabled:c=!1,id:l,style:u,...f}=e,{state:p,disabled:m,setTouched:h,validationMode:ee,validation:g}=t(),{labelId:_}=Oe(),v=W(),te=v.useState(`selectionMode`),ne=K(),y=v.useState(`readOnly`),b=v.useState(`required`),re=v.useState(`positionerElement`),S=v.useState(`listElement`),C=v.useState(`popupElementId`),w=v.useState(`triggerProps`,!0),T=v.useState(`inputInsidePopup`),E=v.useState(`id`),O=v.useState(`labelId`),k=v.useState(`open`),A=v.useState(`selectedValue`),ie=v.useState(`activeIndex`),ae=v.useState(`selectedIndex`),oe=v.useState(`hasSelectedValue`),j=$t(),se=a(),ce=m||ne||c,le=vn(),ue=_n(v),de=H.useRef(null),fe=Te(ce,de);x({id:T?l:void 0});let pe=T?l??E:l,me=At(_,O),he;k&&T?he=C??rn(E):k&&(he=S?.id);let M=H.useRef(``);function _e(e){M.current=e.pointerType}let{reference:ve}=N(v.interactions,{enabled:!k&&!y&&!ne&&te===`single`,listRef:v.context.labelsRef,activeIndex:ie,selectedIndex:ae,onMatch(e){let t=v.context.valuesRef.current[e];t!==void 0&&v.context.setSelectedValue(t,d(ge))}}),{reference:ye}=we(v.interactions,{enabled:!ne,event:`mousedown`,stickIfOpen:!1}),{buttonRef:be,getButtonProps:xe}=n({native:s,disabled:ce}),Se={...p,readOnly:y,open:k,disabled:ce,popupSide:ue,listEmpty:le,placeholder:te!==`none`&&!oe},P=v.useStateSetter(`triggerElement`);return D(`button`,e,{ref:[r,be,de,P],state:Se,props:[w,ye,ve,{id:pe,tabIndex:T?0:-1,role:T?`combobox`:void 0,"aria-expanded":k,"aria-haspopup":T?`dialog`:`listbox`,"aria-controls":he,"aria-required":T&&b||void 0,"aria-readonly":T&&y||void 0,"aria-labelledby":me,onPointerDown:_e,onPointerEnter:_e,onFocus(){fe(!0),ce||se.start(0,v.context.forceMount)},onBlur(e){if(!St(re,e.relatedTarget)&&(h(!0),fe(!1),ee===`onBlur`)){let e=te===`none`?j:A;g.commit(e)}},onMouseDown(e){if(ce||(T||v.interactions.set(`anchorElement`,e.currentTarget),v.context.forceMount(),M.current!==`touch`&&(v.context.inputRef.current?.focus(),T||e.preventDefault()),k))return;let t=nt(e.currentTarget);function n(e){let t=v.state.triggerElement;if(!t)return;let n=gt(e),r=v.state.positionerElement,i=v.state.listElement;St(t,n)||St(r,n)||St(i,n)||Ce(e,t)||v.setOpen(!1,d(Ot,e))}T&&t.addEventListener(`mouseup`,n,{once:!0})},onKeyDown(e){(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(L(e),v.setOpen(!0,d(He,e.nativeEvent)),v.context.inputRef.current?.focus())}},g.getValidationProps(ce,f),xe],stateAttributesMapping:pn})}),Tn=H.createContext(null);function En(e){let{children:t}=e,{filteredItems:n}=G(),r=H.useContext(Tn)||n;return(0,J.jsx)(H.Fragment,{children:r.map(t)})}var Dn=H.forwardRef(function(e,t){var n;let{render:r,className:i,style:a,children:o,...s}=e,c=W(),l=!!hn(!0),{filteredItems:u,hasItems:d}=G(),f=c.useState(`selectionMode`),p=c.useState(`grid`),m=c.useState(`readOnly`),h=c.useState(`listProps`),g=c.useState(`virtualized`),_=c.useState(`forceMounted`),v=f===`multiple`,te=u.length===0,ne=c.useStateSetter(`positionerElement`),y=c.useStateSetter(`listElement`),b=H.useMemo(()=>typeof o==`function`?n||=(0,J.jsx)(En,{children:o}):o,[o]),x={empty:te},re=c.useState(`defaultPopupId`),S=D(`div`,e,{state:x,ref:[t,y,l?null:ne],props:[h,{children:b,tabIndex:-1,id:re,role:p?`grid`:`listbox`,"aria-multiselectable":v?`true`:void 0,"aria-readonly":!p&&m?!0:void 0,onKeyDown(e){if(!(c.state.disabled||c.state.readOnly)&&e.key===`Enter`){let t=c.state.activeIndex;if(t==null)return;L(e),xn(c,t,e.nativeEvent)}}},s]});if(g)return S;let C=d&&!_?void 0:c.context.labelsRef;return(0,J.jsx)(ee,{elementsRef:c.context.listRef,labelsRef:C,children:S})}),On=H.createContext(void 0);function kn(){let e=H.useContext(On);if(e===void 0)throw Error(Ve(20));return e}var An=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,a=W(),o=a.useState(`mounted`),s=a.useState(`forceMounted`);return o||n||s?(0,J.jsx)(On.Provider,{value:n,children:(0,J.jsx)(i,{ref:t,...r})}):null}),jn=H.forwardRef(function(e,t){let n=W(),r=kn(),i=n.useState(`modal`),a=n.useState(`openMethod`),o=n.useState(`positionerElement`),s=n.useState(`triggerElement`),c=n.useState(`inputElement`),l=n.useState(`inputGroupElement`),u=n.useState(`inputInsidePopup`),d=vn(),{element:f,positioning:p,open:m,mounted:h}=ve(n,e,{forwardedRef:t,keepMounted:r,positioning:{anchor:e.anchor??(u?s:l??c),collisionAvoidance:e.collisionAvoidance??Et,lazyFlip:!0},state:{empty:d}});return Lt(m&&i,a===`touch`,o,s),R(()=>{n.set(`popupSide`,p.side)},[n,p.side]),(0,J.jsxs)(mn.Provider,{value:p,children:[h&&i&&(0,J.jsx)(j,{inert:ft(!m),cutout:l??c??s}),f]})}),Mn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,initialFocus:a,finalFocus:o,...s}=e,c=W(),u=hn(),d=c.useState(`mounted`),f=c.useState(`open`),m=c.useState(`openMethod`),h=c.useState(`instantType`),ee=c.useState(`popupProps`),g=c.useState(`transitionStatus`),_=c.useState(`inputInsidePopup`),v=c.useState(`inputElement`),te=c.useState(`modal`),ne=c.useState(`id`),y=vn(),b=s.id??(_?rn(ne):void 0);R(()=>(c.set(`popupElementId`,c.context.popupRef.current?.id||b),()=>{c.set(`popupElementId`,void 0)}),[c,b]),P({open:f,ref:c.context.popupRef,onComplete(){f&&c.context.onOpenChangeComplete?.(!0)}});let x={open:f,side:u.side,align:u.align,anchorHidden:u.anchorHidden,transitionStatus:g,empty:y,instant:h},re=D(`div`,e,{state:x,ref:[t,c.context.popupRef,c.useStateSetter(`popupElement`)],props:[ee,{id:b,role:_?`dialog`:`presentation`,onFocus(e){let t=gt(e.nativeEvent);m!==`touch`&&(St(c.state.listElement,t)||t===e.currentTarget)&&c.context.inputRef.current?.focus()}},p(g),s],stateAttributesMapping:Dt}),S=a===void 0?_?e=>e===`touch`?c.context.popupRef.current:v:!1:a,C=o??(_?void 0:!1),w=!_||te;return(0,J.jsx)(l,{store:c.interactions,disabled:!d,modal:w,openInteractionType:m,initialFocus:S,returnFocus:C,getInsideElements:()=>[c.context.startDismissRef.current,c.context.endDismissRef.current],children:(0,J.jsxs)(H.Fragment,{children:[re,w&&(0,J.jsx)(gn,{ref:c.context.endDismissRef})]})})}),$=H.createContext(void 0),Nn=H.createContext(!1);function Pn(){return H.useContext(Nn)}var Fn=Qe(_t(),1);function In(e){let{componentProps:t,forwardedRef:r,virtualized:i,indexFromFilter:a}=e,{render:o,className:s,style:c,value:l=null,index:u,disabled:d=!1,nativeButton:f=!1,...p}=t,m=bt({guess:!0,index:u}),h=W(),ee=Pn(),g=en(),{props:_,id:v,selectionMode:te,disabled:ne,readOnly:y,isItemEqualToValue:b}=h.useState(`itemRoot`),x=ne||d,re=te!==`none`,S=u??a??m.index,C=S!==-1,w=h.useState(`isActive`,S),T=h.useState(`isSelected`,l),E=H.useRef(null),O=v!=null&&C?`${v}-${S}`:void 0,k=!!T&&re;R(()=>{if(!C||!i&&u==null)return;let e=h.context.listRef.current;return e[S]=E.current,()=>{delete e[S]}},[C,i,S,u,h]),R(()=>{if(!C||g)return;let e=h.context.valuesRef.current;return e[S]=l,()=>{delete e[S]}},[C,g,S,l,h]),R(()=>{if(!C||g)return;let e=h.state.selectedValue,t=h.state.selectedIndex;h.state.selectionMode===`multiple`&&Array.isArray(e)?t=Ie(S,l,h.context.valuesRef.current,e,b,t):qe(l,e,b)&&(t=S),h.set(`selectedIndex`,t)},[C,g,h,S,l,b]);let{getButtonProps:A,buttonRef:ie}=n({disabled:x,focusableWhenDisabled:!0,native:f,composite:!0}),ae={disabled:x,selected:k,highlighted:w};function oe(e){function t(){h.context.handleSelection(e,l)}h.state.submitOnItemClick?(Fn.flushSync(t),h.context.requestSubmit()):t()}let j={id:O,role:ee?`gridcell`:`option`,"aria-selected":re?k:void 0,tabIndex:void 0,onPointerDownCapture(e){e.isPrimary&&(h.context.pointerDownItemRef.current=e.currentTarget),e.preventDefault()},onMouseDown(e){e.preventDefault()},onClick(e){x||y||oe(e.nativeEvent)},onMouseUp(e){let t=h.context.pointerDownItemRef.current===e.currentTarget;h.context.pointerDownItemRef.current=null,x||y||e.button!==0||t||!w||oe(e.nativeEvent)}},se=D(`div`,t,{ref:[ie,r,m.ref,E],state:ae,props:[_,j,p,A]});return(0,J.jsx)($.Provider,{value:k,children:se})}function Ln(e){let{componentProps:t,forwardedRef:n}=e,r=W().useState(`isItemEqualToValue`),{flatFilteredValues:i}=G(),a=t.value??null,o=wt(i,a,r);return(0,J.jsx)(In,{componentProps:t,forwardedRef:n,virtualized:!0,indexFromFilter:o})}var Rn=H.memo(H.forwardRef(function(e,t){let n=W().useState(`virtualized`);return n&&e.index==null?(0,J.jsx)(Ln,{componentProps:e,forwardedRef:t}):(0,J.jsx)(In,{componentProps:e,forwardedRef:t,virtualized:n,indexFromFilter:void 0})})),zn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=o.useState(`hasSelectionChips`),c=H.useRef([]),l=D(`div`,e,{ref:[t,o.context.chipsContainerRef],props:[s?{role:`toolbar`}:y,{onMouseDown(e){Cn(e,o,o.state.disabled)}},a]});return(0,J.jsx)(X.Provider,{value:c,children:(0,J.jsx)(ee,{elementsRef:c,children:l})})}),Bn=H.createContext(void 0);function Vn(){let e=H.useContext(Bn);if(e===void 0)throw Error(Ve(17));return e}var Hn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=W(),s=Z(),c=u(),l=o.useState(`disabled`),f=o.useState(`readOnly`),p=o.useState(`selectedValue`),{ref:m,index:h}=bt();function ee(e){let t=h,[n,r]=yn(c);return e.key===n?(e.preventDefault(),t=h>0?h-1:void 0):e.key===r?(e.preventDefault(),t=h<s.current.length-1?h+1:void 0):e.key===`Backspace`||e.key===`Delete`?(t=bn(h,p.length),L(e),Fn.flushSync(()=>{o.context.setIndices({activeIndex:null,selectedIndex:null,type:Bt,event:e.nativeEvent}),o.context.setSelectedValue(p.filter((e,t)=>t!==h),d(ge,e.nativeEvent))})):e.key===`Enter`||e.key===` `?(L(e),t=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(L(e),Fn.flushSync(()=>{o.setOpen(!0,d(He,e.nativeEvent))}),t=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(t=void 0),t}let g=D(`div`,e,{ref:[t,m],state:{disabled:l,readOnly:f},props:[{tabIndex:-1,"aria-disabled":l||void 0,onKeyDown(e){if(l||f)return;let t=ee(e);t===void 0?o.context.inputRef.current?.focus():s.current[t]?.focus()}},a]});return(0,J.jsx)(Bn.Provider,{value:h,children:g})}),Un=H.forwardRef(function(e,t){let{render:r,className:i,disabled:a=!1,nativeButton:o=!0,style:s,...c}=e,l=W(),u=Vn(),f=l.useState(`disabled`),p=l.useState(`readOnly`),m=l.useState(`selectedValue`),h=l.useState(`isItemEqualToValue`),ee=f||a,{buttonRef:g,getButtonProps:_}=n({native:o,disabled:ee||p,focusableWhenDisabled:!0}),v={disabled:ee};function te(e){let t=e.nativeEvent,n=d(st,t),r=l.state.activeIndex;if(r!=null){let e=wt(l.context.valuesRef.current,m[u],h);e!==-1&&r===e&&l.context.setIndices({activeIndex:null,type:be(t),event:t})}return l.context.setSelectedValue(m.filter((e,t)=>t!==u),n),l.context.inputRef.current?.focus(),n}return D(`button`,e,{ref:[t,g],state:v,props:[{tabIndex:-1,onMouseDown(e){e.preventDefault()},onClick(e){te(e).isPropagationAllowed||e.stopPropagation()},onKeyDown(e){e.key!==`Enter`&&e.key!==` `||te(e).isPropagationAllowed||L(e)}},c,_]})}),Wn=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,...o}=e,{filteredItems:s}=G(),c=W(),l=Kt(),u=s.length===0?a:null;return D(`div`,e,{ref:[t,c.context.emptyRef,l],props:[{children:u,role:`status`,"aria-live":`polite`,"aria-atomic":!0},o]})}),Gn={...Ue,...Le},Kn=H.forwardRef(function(e,r){let{render:i,className:a,disabled:o=!1,nativeButton:s=!0,keepMounted:c=!1,style:l,...u}=e,{disabled:f}=t(),p=W(),m=p.useState(`selectionMode`),h=p.useState(`disabled`),ee=p.useState(`readOnly`),g=p.useState(`open`),_=p.useState(`selectedValue`),te=p.useState(`hasSelectionChips`),ne=$t(),y=!1;y=m===`none`?ne!==``:m===`single`?_!=null:te;let b=f||h||o,{buttonRef:x,getButtonProps:re}=n({native:s,disabled:b}),{mounted:S,transitionStatus:C,setMounted:w}=v(y),T={disabled:b,visible:y,open:g,transitionStatus:C};P({open:y,ref:p.context.clearRef,onComplete(){y||w(!1)}});let E=D(`button`,e,{state:T,ref:[r,x,p.context.clearRef],props:[{tabIndex:-1,children:`x`,onMouseDown(e){e.preventDefault()},onClick(e){if(b||ee)return;let t=be(e);p.context.setInputValue(``,d(Be,e.nativeEvent)),m===`none`?p.context.setIndices({activeIndex:null,type:t,event:e.nativeEvent}):(p.context.setSelectedValue(Array.isArray(_)?[]:null,d(Be,e.nativeEvent)),p.context.setIndices({activeIndex:null,selectedIndex:null,type:t,event:e.nativeEvent})),p.context.inputRef.current?.focus()}},u,re],stateAttributesMapping:Gn});return c||S?E:null}),qn={ja:{clear:`選択を解除`,open:`候補を開く`,empty:`該当なし`,remove:`外す`},zh:{clear:`清除选择`,open:`展开选项`,empty:`没有匹配项`,remove:`移除`},"zh-Hant":{clear:`清除選擇`,open:`展開選項`,empty:`沒有符合的項目`,remove:`移除`},ko:{clear:`선택 해제`,open:`목록 열기`,empty:`일치하는 항목 없음`,remove:`제거`},en:{clear:`Clear selection`,open:`Show options`,empty:`No matches`,remove:`Remove`}};function Jn({autoHighlight:e=!0,...t}){return(0,J.jsx)(Ct,{children:(0,J.jsx)(un,{autoHighlight:e,...t})})}var Yn=Y;function Xn({size:e=`regular`,leading:t,clearable:n=!0,clearLabel:i,openLabel:a,className:o,style:s,ref:c,...l}){let u=pt(qn,{clear:i,open:a});return(0,J.jsx)(Q,{className:ut(`ui-combobox`,o),style:s,render:(0,J.jsx)(dt,{size:e,leading:t,trailing:(0,J.jsxs)(J.Fragment,{children:[n&&(0,J.jsx)(Kn,{keepMounted:!0,className:`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ui-press`,"aria-label":u.clear,children:(0,J.jsx)(E,{icon:g,size:r[e]})}),(0,J.jsx)(wn,{className:`ui-combobox__button ui-field-box__plate ui-hover-fade ${de}`,"aria-label":u.open,children:(0,J.jsx)(E,{icon:We,size:r[e]})})]})}),children:(0,J.jsx)(Sn,{ref:Pe(c),className:`ui-field-box__control`,...l})})}function Zn({children:e,placeholder:t,className:n,style:r,ref:i,...a}){let o=Pe(i);return(0,J.jsx)(Q,{className:ut(`ui-combobox-chips`,n),style:r,render:(0,J.jsx)(dt,{size:`large`}),children:(0,J.jsx)(zn,{className:`ui-combobox-chips__row`,children:(0,J.jsx)(Y,{children:n=>(0,J.jsxs)(J.Fragment,{children:[e(n),(0,J.jsx)(Sn,{ref:o,className:`ui-field-box__control ui-combobox-chips__input`,placeholder:n.length===0?t:void 0,...a})]})})})})}function Qn({removeLabel:e,className:t,children:n,...r}){let i=pt(qn,{remove:e});return(0,J.jsxs)(Hn,{className:ut(`ui-combobox-chip ui-holder ui-chrome`,t),...r,children:[(0,J.jsx)(`span`,{className:`ui-combobox-chip__text`,children:n}),(0,J.jsx)(Un,{className:`ui-combobox-chip__remove ui-hover-fade ${de}`,"aria-label":i.remove,children:(0,J.jsx)(E,{icon:g,size:12})})]})}function $n({size:e=`regular`,leading:t,className:n,children:r,ref:i,...a}){return(0,J.jsxs)(wn,{ref:Pe(i),className:ct(e,n),...a,children:[t,(0,J.jsx)(`span`,{className:`ui-field-trigger__value`,children:r}),(0,J.jsx)(E,{icon:We,className:`ui-field-trigger__icon`})]})}function er({side:e=`bottom`,align:t=`start`,sideOffset:n=6,search:r,empty:i,foot:a,container:s,className:c,children:l,...u}){let d=pt(qn),[f,p]=F();return(0,J.jsx)(An,{container:$e(s),children:(0,J.jsx)(jn,{ref:p,className:ut(`ui-option-positioner`,f),positionMethod:`fixed`,side:e,align:t,sideOffset:n,collisionPadding:12,children:(0,J.jsxs)(Mn,{className:o(c),...u,children:[r!==void 0&&(0,J.jsx)(dt,{className:`ui-combobox-search`,leading:(0,J.jsx)(E,{icon:ke}),children:(0,J.jsx)(Sn,{className:`ui-field-box__control`,placeholder:r,"aria-label":r})}),(0,J.jsx)(Wn,{className:`ui-combobox-empty`,children:i??d.empty}),(0,J.jsx)(pe,{children:(0,J.jsx)(Dn,{className:`ui-option-list`,children:l})}),a!==void 0&&(0,J.jsx)(`div`,{className:`ui-combobox-foot`,children:a})]})})})}function tr({icon:e,tag:t,description:n,className:r,children:i,...a}){return(0,J.jsx)(Rn,{className:B(r),...a,children:(0,J.jsx)(C,{icon:e,tag:t,description:n,text:Se(i),label:i})})}var nr={title:{ja:`コンボボックス`,zh:`组合框`,en:`Combobox`},group:`inputs`,order:9},rr=Re({ja:{cities:[`札幌市`,`仙台市`,`さいたま市`,`千葉市`,`横浜市`,`川崎市`,`新潟市`,`静岡市`,`名古屋市`,`京都市`,`大阪市`,`神戸市`,`岡山市`,`広島市`,`福岡市`,`熊本市`],typing:`入力しながら探す`,typingNote:`変換を確定する Enter では選択されません。`,chosen:`選択済み`,disabled:`無効`,city:`市`,enterCity:`市を入力`,inside:`開いてから探す`,insideNote:`閉じているあいだは選択欄に見えます。`,owner:`担当者`,chooseOwner:`担当者を選択`,byName:`名前で検索`,none:`該当するメンバーはいません`,invite:`メンバーを招待`,scene:`参加者を選ぶ`,sceneNote:`Backspace で直前の人を外し、左右キーで人の間を移動します。`,guests:`参加者`,addGuest:`参加者を追加`,sendTo:e=>`${e}名に案内を送ります`,sato:`佐藤 美咲`,suzuki:`鈴木 健一`,takahashi:`高橋 由美`,tanaka:`田中 翔太`,ito:`伊藤 さくら`,watanabe:`渡辺 直樹`,sales:`営業部`,dev:`開発部`,design:`デザイン室`,hr:`人事部`},zh:{cities:[`北京市`,`上海市`,`天津市`,`重庆市`,`杭州市`,`南京市`,`苏州市`,`成都市`,`武汉市`,`西安市`,`广州市`,`深圳市`,`厦门市`,`青岛市`,`长沙市`,`昆明市`],typing:`边输入边找`,typingNote:`输入法上屏时的 Enter 只确认文字，不会选中。`,chosen:`已选`,disabled:`禁用`,city:`城市`,enterCity:`输入城市`,inside:`搜索在浮层里`,insideNote:`平时是一个选择框。`,owner:`负责人`,chooseOwner:`选择负责人`,byName:`按姓名搜索`,none:`没有符合的成员`,invite:`邀请成员`,scene:`选择参会人`,sceneNote:`Backspace 删除前一个，左右键在标签间移动。`,guests:`参会人`,addGuest:`添加参会人`,sendTo:e=>`将向 ${e} 人发送通知`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,watanabe:`吴 磊`,sales:`销售部`,dev:`研发部`,design:`设计部`,hr:`人事部`},en:{cities:[`Boston`,`Chicago`,`Dallas`,`Denver`,`Edinburgh`,`Glasgow`,`Leeds`,`Liverpool`,`London`,`Manchester`,`New York`,`Oxford`,`Portland`,`San Diego`,`Seattle`,`Toronto`],typing:`Search while typing`,typingNote:`The Enter that confirms an input method never picks an item.`,chosen:`Chosen`,disabled:`Disabled`,city:`City`,enterCity:`Enter a city`,inside:`Search inside the popup`,insideNote:`Closed, it looks like a select.`,owner:`Owner`,chooseOwner:`Choose an owner`,byName:`Search by name`,none:`No such member`,invite:`Invite a member`,scene:`Choosing guests`,sceneNote:`Backspace removes the last one, and the arrow keys move between them.`,guests:`Guests`,addGuest:`Add a guest`,sendTo:e=>`${e} people will be invited`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,watanabe:`Sam Weber`,sales:`Sales`,dev:`Engineering`,design:`Design`,hr:`People`}});function ir(){let e=kt(rr);return(0,J.jsxs)(Jn,{items:e.cities,children:[(0,J.jsx)(Xn,{placeholder:e.enterCity,"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function ar(){let e=kt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[4],children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function or(){let e=kt(rr);return(0,J.jsxs)(Jn,{items:e.cities,defaultValue:e.cities[9],disabled:!0,children:[(0,J.jsx)(Xn,{"aria-label":e.city,style:{width:260}}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,children:e},e)})]})}function sr(){let t=kt(rr),n=[{value:`sato`,label:t.sato,team:t.sales},{value:`suzuki`,label:t.suzuki,team:t.dev},{value:`takahashi`,label:t.takahashi,team:t.design},{value:`tanaka`,label:t.tanaka,team:t.dev},{value:`ito`,label:t.ito,team:t.hr},{value:`watanabe`,label:t.watanabe,team:t.sales}];return(0,J.jsxs)(Jn,{items:n,defaultValue:n[2],children:[(0,J.jsx)($n,{"aria-label":t.owner,style:{width:260},children:(0,J.jsx)(Yn,{placeholder:t.chooseOwner})}),(0,J.jsx)(er,{search:t.byName,empty:t.none,foot:(0,J.jsx)(De,{tone:`plain`,size:`small`,leading:(0,J.jsx)(E,{icon:e}),style:{width:`100%`},children:t.invite}),children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]})}function cr(){let e=kt(rr),t=[{value:`sato`,label:e.sato,team:e.sales},{value:`suzuki`,label:e.suzuki,team:e.dev},{value:`takahashi`,label:e.takahashi,team:e.design},{value:`tanaka`,label:e.tanaka,team:e.dev},{value:`ito`,label:e.ito,team:e.hr},{value:`watanabe`,label:e.watanabe,team:e.sales}],[n,r]=(0,H.useState)(t.slice(0,2));return(0,J.jsxs)(`div`,{style:{width:440},children:[(0,J.jsxs)(Jn,{multiple:!0,items:t,value:n,onValueChange:r,children:[(0,J.jsx)(Zn,{"aria-label":e.guests,placeholder:e.addGuest,children:e=>e.map(e=>(0,J.jsx)(Qn,{children:e.label},e.value))}),(0,J.jsx)(er,{children:e=>(0,J.jsx)(tr,{value:e,description:e.team,children:e.label},e.value)})]}),(0,J.jsx)(`p`,{style:{margin:`var(--space-4) var(--space-6) 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sendTo(n.length)})]})}function lr(){let e=kt(rr);return(0,J.jsxs)(Xe,{children:[(0,J.jsx)(tt,{id:`basic`,code:{ja:`import {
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