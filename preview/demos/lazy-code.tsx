import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import {
  type LazyCode,
  lazyCode,
  useLazyCode,
} from "../../registry/ui/lazy-code";
import { Skeleton } from "../../registry/ui/skeleton";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = { title: "按需加载", group: "动效", order: 3 };

function Editor() {
  return <p style={{ margin: 0 }}>本文を入力できます。</p>;
}

const slowEditor = () =>
  lazyCode(
    () =>
      new Promise<typeof Editor>((resolve) => {
        window.setTimeout(() => resolve(Editor), 1200);
      }),
  );

function LazyEditor({ code }: { readonly code: LazyCode<typeof Editor> }) {
  const Loaded = useLazyCode(code);
  return Loaded === undefined ? <Skeleton width={180} line={22} /> : <Loaded />;
}

export default function LazyCodeDemo() {
  const [code, setCode] = useState(slowEditor);
  const [open, setOpen] = useState(false);
  return (
    <DemoSection
      title="useLazyCode"
      note="悬停时预加载；已经到达的代码在同一次渲染里直接画出，不闪骨架"
    >
      <div className="pv-desk">
        <Card style={{ width: "min(100%, 420px)" }}>
          {open ? <LazyEditor code={code} /> : "編集画面は閉じています。"}
        </Card>
        <Button
          tone="ghost"
          onPointerEnter={() => void code.preload()}
          onClick={() => {
            if (open) setCode(slowEditor);
            setOpen(!open);
          }}
        >
          {open ? "閉じる" : "編集する"}
        </Button>
      </div>
    </DemoSection>
  );
}
