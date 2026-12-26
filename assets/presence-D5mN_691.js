import{Es as e,Gc as t,Kc as n,Ms as r,Os as i,ci as a,dr as o,eo as s,fr as c,oi as l,uc as u}from"./index-B9DE45x2.js";/* empty css               */var d=n(t(),1),f=u(),p={title:{ja:`表示と退場`,zh:`出场与退场`,en:`Presence`},group:`motion`,order:1},m=l({ja:{own:`自分で置くパネル`,ownNote:`Base UI を通さないパネルでも、同じ動きで開き、同じ動きで閉じます。`,panel:`自前の面`,stays:`閉じるときも、動きが終わるまで残ります。`,below:`下に開く`,above:`上に開く`,right:`右に開く`},zh:{own:`自己摆放的面板`,ownNote:`不经过 Base UI 的面板，也用同一套进出动效。`,panel:`自己的面板`,stays:`关闭时也会留到动作结束。`,below:`向下打开`,above:`向上打开`,right:`向右打开`},en:{own:`Panels you place yourself`,ownNote:`A panel outside Base UI opens and closes with the same motion.`,panel:`A panel of your own`,stays:`On closing it stays until the motion is over.`,below:`Open below`,above:`Open above`,right:`Open to the right`}});function h({placement:t,label:n}){let o=a(m),[c,l]=(0,d.useState)(!1),u=(0,d.useRef)(null),p=(0,d.useRef)(null),h=i(c);return s(u,p,h.mounted,{placement:t}),(0,f.jsxs)(`span`,{className:`pv-presence-anchor`,children:[(0,f.jsx)(r,{ref:u,tone:`secondary`,"aria-expanded":c,onClick:()=>l(!c),children:n}),h.mounted&&(0,f.jsxs)(`div`,{ref:p,className:`ui-popover ui-pop pv-presence-panel`,...e(h.closing),children:[(0,f.jsx)(`strong`,{children:o.panel}),(0,f.jsx)(`span`,{className:`pv-overlay-note`,children:o.stays})]})]})}function g(){let e=a(m);return(0,f.jsx)(c,{title:e.own,props:[`usePresence`,`presenceProps`,`useAnchoredPopover`],note:e.ownNote,code:{ja:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { useAnchoredPopover } from "./ui/floating-placement";
import { popMotion, presenceProps, usePresence } from "./ui/presence";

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
    <span>
      <Button
        ref={anchor}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
      </Button>
      {presence.mounted && (
        <div
          ref={panel}
          className={\`ui-popover \${popMotion} pv-presence-panel\`}
          {...presenceProps(presence.closing)}
        >
          <strong>自前の面</strong>
          <span>閉じるときも、動きが終わるまで残ります。</span>
        </div>
      )}
    </span>
  );
}

<OwnPanel placement="bottom-start" label="下に開く" />
<OwnPanel placement="top-start" label="上に開く" />
<OwnPanel placement="right-start" label="右に開く" />`,zh:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { useAnchoredPopover } from "./ui/floating-placement";
import { popMotion, presenceProps, usePresence } from "./ui/presence";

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
    <span>
      <Button
        ref={anchor}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
      </Button>
      {presence.mounted && (
        <div
          ref={panel}
          className={\`ui-popover \${popMotion} pv-presence-panel\`}
          {...presenceProps(presence.closing)}
        >
          <strong>自己的面板</strong>
          <span>关闭时也会留到动作结束。</span>
        </div>
      )}
    </span>
  );
}

<OwnPanel placement="bottom-start" label="向下打开" />
<OwnPanel placement="top-start" label="向上打开" />
<OwnPanel placement="right-start" label="向右打开" />`,en:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { useAnchoredPopover } from "./ui/floating-placement";
import { popMotion, presenceProps, usePresence } from "./ui/presence";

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
    <span>
      <Button
        ref={anchor}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
      </Button>
      {presence.mounted && (
        <div
          ref={panel}
          className={\`ui-popover \${popMotion} pv-presence-panel\`}
          {...presenceProps(presence.closing)}
        >
          <strong>A panel of your own</strong>
          <span>On closing it stays until the motion is over.</span>
        </div>
      )}
    </span>
  );
}

<OwnPanel placement="bottom-start" label="Open below" />
<OwnPanel placement="top-start" label="Open above" />
<OwnPanel placement="right-start" label="Open to the right" />`},children:(0,f.jsxs)(o,{children:[(0,f.jsx)(h,{placement:`bottom-start`,label:e.below}),(0,f.jsx)(h,{placement:`top-start`,label:e.above}),(0,f.jsx)(h,{placement:`right-start`,label:e.right})]})})}export{g as default,p as meta};