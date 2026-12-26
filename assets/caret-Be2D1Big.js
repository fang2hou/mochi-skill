import{Cl as e,Nc as t,Sl as n,ci as r,g as i,h as a,oi as o}from"./index-m7bek6sq.js";/* empty css              */var s=e(n(),1);function c(e){let t=document.createElement(`span`);t.className=`ui-caret`,t.hidden=!0,t.setAttribute(`aria-hidden`,`true`),e.append(t);let n=``;return{place:e=>{if(e===void 0){t.hidden=!0,n=``;return}let r=`${e.left} ${e.top} ${e.height}`;if(r!==n){n=r,t.style.translate=`${e.left}px ${e.top}px`,t.style.height=`${e.height}px`,t.hidden=!1;for(let e of t.getAnimations())e.currentTime=0}},destroy:()=>t.remove()}}function l(e,t){let n=t.getBoundingClientRect();return{left:Math.round(e.left-n.left-1),top:Math.round(e.top-n.top),height:Math.round(e.height)}}var u=[`font-family`,`font-size`,`font-style`,`font-weight`,`font-variant`,`font-stretch`,`font-feature-settings`,`line-height`,`letter-spacing`,`word-spacing`,`text-indent`,`text-transform`,`tab-size`,`padding-top`,`padding-right`,`padding-bottom`,`padding-left`,`word-break`,`line-break`,`text-autospace`,`overflow-wrap`,`text-wrap-style`];function d(e){let t=e.parentElement;if(t===null)return()=>void 0;let n=c(t),r=document.createElement(`div`);r.setAttribute(`aria-hidden`,`true`),Object.assign(r.style,{position:`absolute`,boxSizing:`border-box`,top:`0`,left:`-9999px`,visibility:`hidden`,whiteSpace:`pre-wrap`,overflow:`hidden`}),r.lang=e.closest(`[lang]`)?.lang??``,document.body.append(r);let i=()=>{if(document.activeElement!==e||e.selectionStart!==e.selectionEnd)return;let n=getComputedStyle(e);for(let e of u)r.style.setProperty(e,n.getPropertyValue(e));r.style.width=`${e.clientWidth}px`,r.textContent=e.value.slice(0,e.selectionStart);let i=document.createElement(`span`);i.textContent=e.value.slice(e.selectionStart)||`.`,r.append(i);let a=i.getClientRects()[0]??i.getBoundingClientRect(),o=r.getBoundingClientRect(),s=a.top-o.top-e.scrollTop,c=a.left-o.left-e.scrollLeft;if(s<0||s+a.height>e.clientHeight)return;let d=e.getBoundingClientRect();return l({left:d.left+e.clientLeft+c,top:d.top+e.clientTop+s,height:a.height},t)},a=0,o=!1,s=``,d=()=>{let t=`${e.selectionStart} ${e.selectionEnd} ${e.scrollTop} ${e.scrollLeft}`;t!==s&&n.place(i()),s=t,a=o?requestAnimationFrame(d):0},f=()=>{s=``,cancelAnimationFrame(a),a=requestAnimationFrame(d)},p=()=>{o=!0,f()},m=()=>{o=!1,f()},h=[`focus`,`blur`,`input`,`scroll`,`keydown`,`keyup`,`selectionchange`];for(let t of h)e.addEventListener(t,f);e.addEventListener(`pointerdown`,p),document.addEventListener(`pointerup`,m,!0),document.addEventListener(`pointercancel`,m,!0),document.addEventListener(`selectionchange`,f);let g=new ResizeObserver(f);return g.observe(e),f(),()=>{cancelAnimationFrame(a);for(let t of h)e.removeEventListener(t,f);e.removeEventListener(`pointerdown`,p),document.removeEventListener(`pointerup`,m,!0),document.removeEventListener(`pointercancel`,m,!0),document.removeEventListener(`selectionchange`,f),g.disconnect(),r.remove(),n.destroy()}}function f(e,t,n=``){(0,s.useLayoutEffect)(()=>{let t=e.current;t!==null&&(t.style.height=`auto`,t.style.height=`${t.scrollHeight}px`)},[e,t,n])}var p=t(),m={title:{ja:`文字カーソル`,zh:`文字光标`,en:`Caret`},group:`motion`,order:2},h=o({ja:{caret:`墨色のカーソル`,caretNote:`太さは 2px です。入力欄は内容に合わせて伸びます。`,start:`公開日は3月10日とし、
説明会を2月中に2回開きます。`,memo:`メモ`},zh:{caret:`墨色的光标`,caretNote:`光标宽 2px，输入框随内容增高。`,start:`3 月 10 日正式发布，
2 月内举办两场说明会。`,memo:`备忘`},en:{caret:`A caret in ink`,caretNote:`It is 2px wide, and the field grows with its content.`,start:`We go public on 10 March
and hold two briefings in February.`,memo:`Notes`}});function g(){let e=r(h),t=(0,s.useRef)(null),[n,i]=(0,s.useState)(e.start),[a,o]=(0,s.useState)(!1);return f(t,n),(0,s.useEffect)(()=>{let e=t.current;return e===null?void 0:d(e)},[]),(0,p.jsx)(`div`,{style:{position:`relative`,width:420,maxWidth:`100%`,padding:`var(--space-6) var(--space-7)`,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,boxShadow:a?`inset 0 0 0 1.5px var(--color-accent)`:`inset 0 0 0 1px var(--color-border-strong)`},children:(0,p.jsx)(`textarea`,{ref:t,"aria-label":e.memo,rows:1,value:n,onChange:e=>i(e.target.value),onFocus:()=>o(!0),onBlur:()=>o(!1),style:{display:`block`,width:`100%`,padding:0,border:0,background:`none`,color:`inherit`,caretColor:`transparent`,font:`inherit`,lineHeight:`24px`,outline:`none`,resize:`none`}})})}function _(){let e=r(h);return(0,p.jsx)(i,{children:(0,p.jsx)(a,{id:`basic`,code:{ja:`import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "./ui/caret";
import { useAutoHeight } from "./ui/use-auto-height";

export function Basic() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState(
    "公開日は3月10日とし、\\n説明会を2月中に2回開きます。",
  );
  const [focused, setFocused] = useState(false);
  useAutoHeight(field, value);
  useEffect(() => {
    const element = field.current;
    return element === null ? undefined : attachTextareaCaret(element);
  }, []);
  return (
    <div
      style={{
        position: "relative",
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-6) var(--space-7)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
        boxShadow: focused
          ? "inset 0 0 0 1.5px var(--color-accent)"
          : "inset 0 0 0 1px var(--color-border-strong)",
      }}
    >
      <textarea
        ref={field}
        aria-label="メモ"
        rows={1}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: 0,
          background: "none",
          color: "inherit",
          caretColor: "transparent",
          font: "inherit",
          lineHeight: "24px",
          outline: "none",
          resize: "none",
        }}
      />
    </div>
  );
}`,zh:`import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "./ui/caret";
import { useAutoHeight } from "./ui/use-auto-height";

export function Basic() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState(
    "3 月 10 日正式发布，\\n2 月内举办两场说明会。",
  );
  const [focused, setFocused] = useState(false);
  useAutoHeight(field, value);
  useEffect(() => {
    const element = field.current;
    return element === null ? undefined : attachTextareaCaret(element);
  }, []);
  return (
    <div
      style={{
        position: "relative",
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-6) var(--space-7)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
        boxShadow: focused
          ? "inset 0 0 0 1.5px var(--color-accent)"
          : "inset 0 0 0 1px var(--color-border-strong)",
      }}
    >
      <textarea
        ref={field}
        aria-label="备忘"
        rows={1}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: 0,
          background: "none",
          color: "inherit",
          caretColor: "transparent",
          font: "inherit",
          lineHeight: "24px",
          outline: "none",
          resize: "none",
        }}
      />
    </div>
  );
}`,en:`import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "./ui/caret";
import { useAutoHeight } from "./ui/use-auto-height";

export function Basic() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState(
    "We go public on 10 March\\nand hold two briefings in February.",
  );
  const [focused, setFocused] = useState(false);
  useAutoHeight(field, value);
  useEffect(() => {
    const element = field.current;
    return element === null ? undefined : attachTextareaCaret(element);
  }, []);
  return (
    <div
      style={{
        position: "relative",
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-6) var(--space-7)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
        boxShadow: focused
          ? "inset 0 0 0 1.5px var(--color-accent)"
          : "inset 0 0 0 1px var(--color-border-strong)",
      }}
    >
      <textarea
        ref={field}
        aria-label="Notes"
        rows={1}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: 0,
          background: "none",
          color: "inherit",
          caretColor: "transparent",
          font: "inherit",
          lineHeight: "24px",
          outline: "none",
          resize: "none",
        }}
      />
    </div>
  );
}`},needs:{parts:[`use-auto-height`],packages:[]},title:e.caret,note:e.caretNote,of:g})})}export{_ as default,m as meta};