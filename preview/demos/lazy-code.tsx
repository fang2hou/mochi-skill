import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import {
  type LazyCode,
  lazyCode,
  useLazyCode,
} from "../../registry/ui/lazy-code";
import { Skeleton } from "../../registry/ui/skeleton";
import { StableText } from "../../registry/ui/stable-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "遅延読み込み", zh: "按需加载", en: "Lazy code" },
  group: "motion",
  order: 3,
};

const texts = defineTexts({
  ja: {
    lazy: "必要になってから読み込む",
    lazyNote:
      "ポインターが重なった時点で先に読み込みます。届いたあとはすぐに描かれ、スケルトンはちらつきません。",
    write: "本文を入力できます。",
    closed: "編集画面は閉じています。",
    close: "閉じる",
    edit: "編集する",
  },
  zh: {
    lazy: "用到时才加载",
    lazyNote: "悬停时预先加载。代码到达后立即画出，骨架不会闪现。",
    write: "可以输入正文了。",
    closed: "编辑界面已关闭。",
    close: "关闭",
    edit: "编辑",
  },
  en: {
    lazy: "Loaded when it is needed",
    lazyNote:
      "Hovering loads it ahead. Code that has arrived is drawn at once, without a flash of skeleton.",
    write: "You can write here now.",
    closed: "The editor is closed.",
    close: "Close",
    edit: "Edit",
  },
});

function Editor() {
  const t = useTexts(texts);
  return <p style={{ margin: 0 }}>{t.write}</p>;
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

function WhenNeeded() {
  const t = useTexts(texts);
  const [code, setCode] = useState(slowEditor);
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="ghost"
        onPointerEnter={() => void code.preload()}
        onClick={() => {
          if (open) setCode(slowEditor);
          setOpen(!open);
        }}
      >
        <StableText
          current={open ? t.close : t.edit}
          variants={[t.close, t.edit]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : t.closed}
      </Card>
    </div>
  );
}

export default function LazyCodeDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.lazy} note={t.lazyNote} ground="desk" of={WhenNeeded} />
    </Examples>
  );
}
