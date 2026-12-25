import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { leading, trailing } from "../../registry/ui/glide";
import { useSteadyCorners } from "../../registry/ui/steady-corners";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./steady-corners.css";

export const meta: DemoMeta = {
  title: { ja: "変わらない角丸", zh: "稳定的圆角", en: "Steady corners" },
  group: "motion",
  order: 1,
};

const texts = defineTexts({
  ja: {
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

export default function SteadyCornersDemo() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const [far, setFar] = useState(false);
  const corners = useSteadyCorners<HTMLElement>();
  return (
    <>
      <DemoSection
        title={t.corners}
        props={["useSteadyCorners"]}
        note={t.cornersNote}
      >
        <DemoRow label={t.with}>
          <motion.section
            layout
            {...corners}
            className="pv-steady-card"
            transition={leading}
          >
            <Content open={open} />
          </motion.section>
        </DemoRow>
        <DemoRow label={t.without}>
          <motion.section
            layout
            className="pv-steady-card"
            transition={leading}
          >
            <Content open={open} />
          </motion.section>
        </DemoRow>
        <DemoRow>
          <Button tone="ghost" onClick={() => setOpen((now) => !now)}>
            {t.toggle}
          </Button>
        </DemoRow>
      </DemoSection>
      <DemoSection
        title={t.glide}
        props={["leading", "trailing"]}
        note={t.glideNote}
      >
        <div className="pv-steady-track">
          <motion.span
            className="pv-steady-dot"
            initial={false}
            animate={{ x: far ? 280 : 0 }}
            transition={leading}
          />
          <motion.span
            className="pv-steady-dot"
            initial={false}
            animate={{ x: far ? 280 : 0 }}
            transition={trailing}
          />
        </div>
        <DemoRow>
          <Button tone="ghost" onClick={() => setFar((now) => !now)}>
            {t.move}
          </Button>
        </DemoRow>
      </DemoSection>
    </>
  );
}

function Content({ open }: { readonly open: boolean }) {
  const t = useTexts(texts);
  return (
    <>
      <motion.strong layout="position">{t.candidate}</motion.strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {t.candidateText}
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}
