import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { leading, trailing } from "../../registry/ui/glide";
import { useSteadyCorners } from "../../registry/ui/steady-corners";
import { Surface } from "../../registry/ui/surface";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "変わらない角丸", zh: "稳定的圆角", en: "Steady corners" },
  group: "motion",
  order: 1,
};

const texts = defineTexts({
  ja: {
    compared: "使わない場合と比べる",
    corners: "伸び縮みしても変わらない角",
    cornersNote:
      "Motion の layout アニメーションは箱を引き伸ばしますが、角の形は最後まで変わりません。",
    with: "あり",
    without: "なし",
    toggle: "開閉する",
    glide: "先に着く縁と、あとから着く縁",
    glideNote: "前の縁が先に着くので、動くものは途中で伸びて見えます。",
    move: "動かす",
    candidate: "確認候補",
    candidateText:
      "見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。",
  },
  zh: {
    compared: "与不使用时对比",
    corners: "伸缩时圆角不变",
    cornersNote: "Motion 的 layout 动画会拉伸盒子，圆角在整个过程中保持原样。",
    with: "有",
    without: "没有",
    toggle: "展开或收起",
    glide: "先到与后到的边",
    glideNote: "前缘先到，移动的东西会在途中伸长。",
    move: "移动",
    candidate: "待确认事项",
    candidateText:
      "报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。",
  },
  en: {
    compared: "With and without",
    corners: "Corners that hold while the box stretches",
    cornersNote:
      "A layout animation of Motion stretches the box; the corners keep their shape all the way.",
    with: "With",
    without: "Without",
    toggle: "Open and close",
    glide: "The edge that leads and the edge that follows",
    glideNote:
      "The front edge arrives first, so what moves is stretched on its way.",
    move: "Move",
    candidate: "To check",
    candidateText:
      "The quote expires on another day than the customer wrote. Check with the owner before you send it.",
  },
});

const box = {
  position: "relative",
  boxSizing: "border-box",
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
} as const;

// It lies over the ground and not in it, so nothing that stretches the ground touches a letter.
function Content({ open }: { readonly open: boolean }) {
  const t = useTexts(texts);
  return (
    <div style={{ position: "relative" }}>
      <strong>{t.candidate}</strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={leading}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            {t.candidateText}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Basic() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLDivElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        alignContent: "start",
        justifyItems: "center",
        gap: "var(--space-8)",
        minHeight: 216,
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        {t.toggle}
      </Button>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} {...corners} />}
        />
        <Content open={open} />
      </section>
    </div>
  );
}

function Compared() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLDivElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gridTemplateRows: "auto auto 164px auto 164px",
        justifyItems: "center",
        alignItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        {t.toggle}
      </Button>
      <span>{t.with}</span>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} {...corners} />}
        />
        <Content open={open} />
      </section>
      <span>{t.without}</span>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} />}
        />
        <Content open={open} />
      </section>
    </div>
  );
}

const dot = {
  width: 48,
  height: 28,
  borderRadius: "var(--radius-button-compact)",
  cornerShape: "squircle",
  background: "var(--color-accent)",
} as const;

function LeadAndTrail() {
  const t = useTexts(texts);
  const [far, setFar] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-4)",
        width: 328,
      }}
    >
      <motion.span
        style={dot}
        initial={false}
        animate={{ x: far ? 280 : 0 }}
        transition={leading}
      />
      <motion.span
        style={dot}
        initial={false}
        animate={{ x: far ? 280 : 0 }}
        transition={trailing}
      />
      <Button tone="ghost" onClick={() => setFar(!far)}>
        {t.move}
      </Button>
    </div>
  );
}

export default function SteadyCornersDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.corners} note={t.cornersNote} of={Basic} />
      <Example title={t.compared} of={Compared} />
      <Example title={t.glide} note={t.glideNote} of={LeadAndTrail} />
    </Examples>
  );
}
