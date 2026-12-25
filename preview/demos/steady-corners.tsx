import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { leading, trailing } from "../../registry/ui/glide";
import { useSteadyCorners } from "../../registry/ui/steady-corners";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./steady-corners.css";

export const meta: DemoMeta = { title: "稳定的圆角", group: "动效", order: 1 };

export default function SteadyCornersDemo() {
  const [open, setOpen] = useState(false);
  const [far, setFar] = useState(false);
  const corners = useSteadyCorners<HTMLElement>();
  return (
    <>
      <DemoSection
        title="useSteadyCorners"
        note="Motion 的 layout 动画会拉伸盒子；圆角在整个过程中保持原样"
      >
        <DemoRow label="有">
          <motion.section
            layout
            {...corners}
            className="pv-steady-card"
            transition={leading}
          >
            <Content open={open} />
          </motion.section>
        </DemoRow>
        <DemoRow label="没有">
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
            開閉する
          </Button>
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="glide"
        note="前缘 leading 比后缘 trailing 先到，移动的东西会在途中伸长"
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
            動かす
          </Button>
        </DemoRow>
      </DemoSection>
    </>
  );
}

function Content({ open }: { readonly open: boolean }) {
  return (
    <>
      <motion.strong layout="position">確認候補</motion.strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}
