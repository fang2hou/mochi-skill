import{Gc as e,Kc as t,ci as n,mr as r,oi as i,uc as a}from"./index-DxttYhgb.js";var o=t(e(),1);function s(e){let t=document.createElement(`span`);t.className=`ui-caret`,t.hidden=!0,t.setAttribute(`aria-hidden`,`true`),e.append(t);let n=``;return{place:e=>{if(e===void 0){t.hidden=!0,n=``;return}let r=`${e.left} ${e.top} ${e.height}`;if(r!==n){n=r,t.style.translate=`${e.left}px ${e.top}px`,t.style.height=`${e.height}px`,t.hidden=!1;for(let e of t.getAnimations())e.currentTime=0}},destroy:()=>t.remove()}}function c(e,t){let n=t.getBoundingClientRect();return{left:Math.round(e.left-n.left-1),top:Math.round(e.top-n.top),height:Math.round(e.height)}}var l=[`font-family`,`font-size`,`font-style`,`font-weight`,`font-variant`,`font-stretch`,`font-feature-settings`,`line-height`,`letter-spacing`,`word-spacing`,`text-indent`,`text-transform`,`tab-size`,`padding-top`,`padding-right`,`padding-bottom`,`padding-left`,`word-break`,`line-break`,`text-autospace`,`overflow-wrap`];function u(e){let t=e.parentElement;if(t===null)return()=>void 0;let n=s(t),r=document.createElement(`div`);r.setAttribute(`aria-hidden`,`true`),Object.assign(r.style,{position:`absolute`,boxSizing:`border-box`,top:`0`,left:`-9999px`,visibility:`hidden`,whiteSpace:`pre-wrap`,overflow:`hidden`}),r.lang=e.closest(`[lang]`)?.lang??``,document.body.append(r);let i=()=>{if(document.activeElement!==e||e.selectionStart!==e.selectionEnd)return;let n=getComputedStyle(e);for(let e of l)r.style.setProperty(e,n.getPropertyValue(e));r.style.width=`${e.clientWidth}px`,r.textContent=e.value.slice(0,e.selectionStart);let i=document.createElement(`span`);i.textContent=e.value.slice(e.selectionStart)||`.`,r.append(i);let a=i.getClientRects()[0]??i.getBoundingClientRect(),o=r.getBoundingClientRect(),s=a.top-o.top-e.scrollTop,u=a.left-o.left-e.scrollLeft;if(s<0||s+a.height>e.clientHeight)return;let d=e.getBoundingClientRect();return c({left:d.left+e.clientLeft+u,top:d.top+e.clientTop+s,height:a.height},t)},a=0,o=!1,u=``,d=()=>{let t=`${e.selectionStart} ${e.selectionEnd} ${e.scrollTop} ${e.scrollLeft}`;t!==u&&n.place(i()),u=t,a=o?requestAnimationFrame(d):0},f=()=>{u=``,cancelAnimationFrame(a),a=requestAnimationFrame(d)},p=()=>{o=!0,f()},m=()=>{o=!1,f()},h=[`focus`,`blur`,`input`,`scroll`,`keydown`,`keyup`,`selectionchange`];for(let t of h)e.addEventListener(t,f);e.addEventListener(`pointerdown`,p),document.addEventListener(`pointerup`,m,!0),document.addEventListener(`pointercancel`,m,!0),document.addEventListener(`selectionchange`,f);let g=new ResizeObserver(f);return g.observe(e),f(),()=>{cancelAnimationFrame(a);for(let t of h)e.removeEventListener(t,f);e.removeEventListener(`pointerdown`,p),document.removeEventListener(`pointerup`,m,!0),document.removeEventListener(`pointercancel`,m,!0),document.removeEventListener(`selectionchange`,f),g.disconnect(),r.remove(),n.destroy()}}function d(e,t,n=``){(0,o.useLayoutEffect)(()=>{let t=e.current;t!==null&&(t.style.height=`auto`,t.style.height=`${t.scrollHeight}px`)},[e,t,n])}var f=a(),p={title:{ja:`文字カーソル`,zh:`文字光标`,en:`Caret`},group:`motion`,order:2},m=i({ja:{caret:`墨色のカーソル`,caretNote:`太さは 2px です。入力欄は内容に合わせて伸びます。`,start:`公開日は3月10日とし、
説明会を2月中に2回開きます。`,memo:`メモ`},zh:{caret:`墨色的光标`,caretNote:`光标宽 2px，输入框随内容增高。`,start:`3 月 10 日正式发布，
2 月内举办两场说明会。`,memo:`备忘`},en:{caret:`A caret in ink`,caretNote:`It is 2px wide, and the field grows with its content.`,start:`We go public on 10 March
and hold two briefings in February.`,memo:`Notes`}});function h(){let e=n(m),t=(0,o.useRef)(null),[i,a]=(0,o.useState)(e.start);return d(t,i),(0,o.useEffect)(()=>{let e=t.current;return e===null?void 0:u(e)},[]),(0,f.jsx)(r,{title:e.caret,props:[`attachTextareaCaret`,`useAutoHeight`],note:e.caretNote,code:{ja:`import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "./ui/caret";
import { useAutoHeight } from "./ui/use-auto-height";

const field = useRef<HTMLTextAreaElement>(null);
const [value, setValue] = useState("公開日は3月10日とし、\\n説明会を2月中に2回開きます。");
useAutoHeight(field, value);
useEffect(() => {
  const element = field.current;
  return element === null ? undefined : attachTextareaCaret(element);
}, []);

<div>
  <textarea
    ref={field}
    aria-label="メモ"
    rows={1}
    value={value}
    onChange={(event) => setValue(event.target.value)}
  />
</div>`,zh:`import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "./ui/caret";
import { useAutoHeight } from "./ui/use-auto-height";

const field = useRef<HTMLTextAreaElement>(null);
const [value, setValue] = useState("3 月 10 日正式发布，\\n2 月内举办两场说明会。");
useAutoHeight(field, value);
useEffect(() => {
  const element = field.current;
  return element === null ? undefined : attachTextareaCaret(element);
}, []);

<div>
  <textarea
    ref={field}
    aria-label="备忘"
    rows={1}
    value={value}
    onChange={(event) => setValue(event.target.value)}
  />
</div>`,en:`import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "./ui/caret";
import { useAutoHeight } from "./ui/use-auto-height";

const field = useRef<HTMLTextAreaElement>(null);
const [value, setValue] = useState("We go public on 10 March\\nand hold two briefings in February.");
useAutoHeight(field, value);
useEffect(() => {
  const element = field.current;
  return element === null ? undefined : attachTextareaCaret(element);
}, []);

<div>
  <textarea
    ref={field}
    aria-label="Notes"
    rows={1}
    value={value}
    onChange={(event) => setValue(event.target.value)}
  />
</div>`},children:(0,f.jsx)(`div`,{className:`pv-caret`,children:(0,f.jsx)(`textarea`,{ref:t,className:`pv-caret__field`,"aria-label":e.memo,rows:1,value:i,onChange:e=>a(e.target.value)})})})}export{h as default,p as meta};