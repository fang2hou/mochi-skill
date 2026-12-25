import { useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import { useAnchoredPopover } from "../../registry/ui/floating-placement";
import {
  popMotion,
  presenceProps,
  usePresence,
} from "../../registry/ui/presence";
import "../../registry/ui/popover.css";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./dialog.css";
import "./presence.css";

export const meta: DemoMeta = { title: "出场与退场", group: "动效", order: 1 };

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
    <span className="pv-presence-anchor">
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
          className={`ui-popover ${popMotion} pv-presence-panel`}
          {...presenceProps(presence.closing)}
        >
          <strong>自前の面</strong>
          <span className="pv-overlay-note">
            閉じるときも、動きが終わるまで残ります。
          </span>
        </div>
      )}
    </span>
  );
}

export default function PresenceDemo() {
  return (
    <DemoSection
      title="自己摆放的面板"
      note="usePresence + presenceProps + useAnchoredPopover：不经过 Base UI 的面板（如编辑器菜单）也用同一套进出动效"
    >
      <DemoRow>
        <OwnPanel placement="bottom-start" label="下に開く" />
        <OwnPanel placement="top-start" label="上に開く" />
        <OwnPanel placement="right-start" label="右に開く" />
      </DemoRow>
    </DemoSection>
  );
}
