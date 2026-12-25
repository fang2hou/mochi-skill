import { useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import { useAnchoredPopover } from "../../registry/ui/floating-placement";
import {
  popMotion,
  presenceProps,
  usePresence,
} from "../../registry/ui/presence";
import "../../registry/ui/popover.css";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./dialog.css";
import "./presence.css";

export const meta: DemoMeta = {
  title: { ja: "表示と退場", zh: "出场与退场", en: "Presence" },
  group: "motion",
  order: 1,
};

const texts = defineTexts({
  ja: {
    own: "自分で置くパネル",
    ownNote:
      "Base UI を通さないパネルでも、同じ動きで開き、同じ動きで閉じます。",
    panel: "自前の面",
    stays: "閉じるときも、動きが終わるまで残ります。",
    below: "下に開く",
    above: "上に開く",
    right: "右に開く",
  },
  zh: {
    own: "自己摆放的面板",
    ownNote: "不经过 Base UI 的面板，也用同一套进出动效。",
    panel: "自己的面板",
    stays: "关闭时也会留到动作结束。",
    below: "向下打开",
    above: "向上打开",
    right: "向右打开",
  },
  en: {
    own: "Panels you place yourself",
    ownNote: "A panel outside Base UI opens and closes with the same motion.",
    panel: "A panel of your own",
    stays: "On closing it stays until the motion is over.",
    below: "Open below",
    above: "Open above",
    right: "Open to the right",
  },
});

function OwnPanel({
  placement,
  label,
}: {
  readonly placement: "bottom-start" | "top-start" | "right-start";
  readonly label: string;
}) {
  const t = useTexts(texts);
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
          <strong>{t.panel}</strong>
          <span className="pv-overlay-note">{t.stays}</span>
        </div>
      )}
    </span>
  );
}

export default function PresenceDemo() {
  const t = useTexts(texts);
  return (
    <DemoSection
      title={t.own}
      props={["usePresence", "presenceProps", "useAnchoredPopover"]}
      note={t.ownNote}
    >
      <DemoRow>
        <OwnPanel placement="bottom-start" label={t.below} />
        <OwnPanel placement="top-start" label={t.above} />
        <OwnPanel placement="right-start" label={t.right} />
      </DemoRow>
    </DemoSection>
  );
}
