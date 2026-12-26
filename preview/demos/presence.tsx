import { useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import { useAnchoredPopover } from "../../registry/ui/floating-placement";
import {
  popMotion,
  presenceProps,
  usePresence,
} from "../../registry/ui/presence";
import { Surface } from "../../registry/ui/surface";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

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
          <strong>{t.panel}</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            {t.stays}
          </span>
        </Surface>
      )}
    </span>
  );
}

function Panels() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label={t.below} />
      <OwnPanel placement="top-start" label={t.above} />
      <OwnPanel placement="right-start" label={t.right} />
    </div>
  );
}

export default function PresenceDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.own} note={t.ownNote} of={Panels} />
    </Examples>
  );
}
