import{Cs as e,Hc as t,Ts as n,Uc as r,Za as i,ai as a,cr as o,ks as s,ri as c,sc as l,si as u,sr as d}from"./index-6cQKwXtY.js";var f=r(t(),1),p=l(),m={title:{ja:`表示と退場`,zh:`出场与退场`,en:`Presence`},group:`motion`,order:1},h=c({ja:{own:`自分で置くパネル`,ownNote:`Base UI を通さないパネルでも、同じ動きで開き、同じ動きで閉じます。`,panel:`自前の面`,stays:`閉じるときも、動きが終わるまで残ります。`,below:`下に開く`,above:`上に開く`,right:`右に開く`},zh:{own:`自己摆放的面板`,ownNote:`不经过 Base UI 的面板，也用同一套进出动效。`,panel:`自己的面板`,stays:`关闭时也会留到动作结束。`,below:`向下打开`,above:`向上打开`,right:`向右打开`},en:{own:`Panels you place yourself`,ownNote:`A panel outside Base UI opens and closes with the same motion.`,panel:`A panel of your own`,stays:`On closing it stays until the motion is over.`,below:`Open below`,above:`Open above`,right:`Open to the right`}});function g({placement:t,label:r}){let o=a(h),[c,l]=(0,f.useState)(!1),d=(0,f.useRef)(null),m=(0,f.useRef)(null),g=n(c);return i(d,m,g.mounted,{placement:t}),(0,p.jsxs)(`span`,{style:{position:`relative`},children:[(0,p.jsx)(s,{ref:d,tone:`secondary`,"aria-expanded":c,onClick:()=>l(!c),children:r}),g.mounted&&(0,p.jsxs)(u,{ref:m,outlined:!0,radius:`control`,className:`ui-pop`,...e(g.closing),style:{display:`grid`,gap:`var(--space-2)`,width:240,padding:`var(--space-6)`,boxShadow:`var(--shadow-popover)`,zIndex:`var(--layer-panel)`},children:[(0,p.jsx)(`strong`,{children:o.panel}),(0,p.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-sm)`},children:o.stays})]})]})}function _(){let e=a(h);return(0,p.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:[(0,p.jsx)(g,{placement:`bottom-start`,label:e.below}),(0,p.jsx)(g,{placement:`top-start`,label:e.above}),(0,p.jsx)(g,{placement:`right-start`,label:e.right})]})}function v(){let e=a(h);return(0,p.jsx)(o,{children:(0,p.jsx)(d,{id:`panels`,code:{ja:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { useAnchoredPopover } from "./ui/floating-placement";
import { popMotion, presenceProps, usePresence } from "./ui/presence";
import { Surface } from "./ui/surface";

function OwnPanel({
  placement,
  label,
}: {
  readonly placement: "bottom-start" | "top-start" | "right-start";
  readonly label: string;
}) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const presence = usePresence(open);
  useAnchoredPopover(anchor, panel, presence.mounted, { placement });
  return (
    <span style={{ position: "relative" }}>
      <Button
        ref={anchor}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
      </Button>
      {presence.mounted && (
        <Surface
          ref={panel}
          outlined
          radius="control"
          className={popMotion}
          {...presenceProps(presence.closing)}
          style={{
            display: "grid",
            gap: "var(--space-2)",
            width: 240,
            padding: "var(--space-6)",
            boxShadow: "var(--shadow-popover)",
            zIndex: "var(--layer-panel)",
          }}
        >
          <strong>自前の面</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            閉じるときも、動きが終わるまで残ります。
          </span>
        </Surface>
      )}
    </span>
  );
}

export function Panels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label="下に開く" />
      <OwnPanel placement="top-start" label="上に開く" />
      <OwnPanel placement="right-start" label="右に開く" />
    </div>
  );
}`,zh:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { useAnchoredPopover } from "./ui/floating-placement";
import { popMotion, presenceProps, usePresence } from "./ui/presence";
import { Surface } from "./ui/surface";

function OwnPanel({
  placement,
  label,
}: {
  readonly placement: "bottom-start" | "top-start" | "right-start";
  readonly label: string;
}) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const presence = usePresence(open);
  useAnchoredPopover(anchor, panel, presence.mounted, { placement });
  return (
    <span style={{ position: "relative" }}>
      <Button
        ref={anchor}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
      </Button>
      {presence.mounted && (
        <Surface
          ref={panel}
          outlined
          radius="control"
          className={popMotion}
          {...presenceProps(presence.closing)}
          style={{
            display: "grid",
            gap: "var(--space-2)",
            width: 240,
            padding: "var(--space-6)",
            boxShadow: "var(--shadow-popover)",
            zIndex: "var(--layer-panel)",
          }}
        >
          <strong>自己的面板</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            关闭时也会留到动作结束。
          </span>
        </Surface>
      )}
    </span>
  );
}

export function Panels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label="向下打开" />
      <OwnPanel placement="top-start" label="向上打开" />
      <OwnPanel placement="right-start" label="向右打开" />
    </div>
  );
}`,en:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { useAnchoredPopover } from "./ui/floating-placement";
import { popMotion, presenceProps, usePresence } from "./ui/presence";
import { Surface } from "./ui/surface";

function OwnPanel({
  placement,
  label,
}: {
  readonly placement: "bottom-start" | "top-start" | "right-start";
  readonly label: string;
}) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const presence = usePresence(open);
  useAnchoredPopover(anchor, panel, presence.mounted, { placement });
  return (
    <span style={{ position: "relative" }}>
      <Button
        ref={anchor}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
      </Button>
      {presence.mounted && (
        <Surface
          ref={panel}
          outlined
          radius="control"
          className={popMotion}
          {...presenceProps(presence.closing)}
          style={{
            display: "grid",
            gap: "var(--space-2)",
            width: 240,
            padding: "var(--space-6)",
            boxShadow: "var(--shadow-popover)",
            zIndex: "var(--layer-panel)",
          }}
        >
          <strong>A panel of your own</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            On closing it stays until the motion is over.
          </span>
        </Surface>
      )}
    </span>
  );
}

export function Panels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label="Open below" />
      <OwnPanel placement="top-start" label="Open above" />
      <OwnPanel placement="right-start" label="Open to the right" />
    </div>
  );
}`},needs:[`button`,`floating-placement`,`surface`],title:e.own,note:e.ownNote,of:_})})}export{v as default,m as meta};