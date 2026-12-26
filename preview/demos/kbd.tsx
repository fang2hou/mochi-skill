import { Kbd, Shortcut } from "../../registry/ui/kbd";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "キー表記", zh: "按键", en: "Keyboard key" },
  group: "display",
  order: 8,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    combined: "組み合わせ",
    one: "キー一つ",
    scene: "ショートカット",
    sceneNote: "mod は、Apple の機器では ⌘、ほかでは Ctrl になります。",
    open: "検索を開く",
    undo: "元に戻す",
    redo: "やり直す",
    up: "段落を上へ移動",
    close: "閉じる",
  },
  zh: {
    basic: "基本用法",
    combined: "组合键",
    one: "单个按键",
    scene: "快捷键",
    sceneNote: "mod 在 Apple 设备上是 ⌘，在其他系统上是 Ctrl。",
    open: "打开搜索",
    undo: "撤销",
    redo: "重做",
    up: "段落上移",
    close: "关闭",
  },
  en: {
    basic: "Basic",
    combined: "Keys together",
    one: "A single key",
    scene: "Shortcuts",
    sceneNote: "mod is ⌘ on Apple devices and Ctrl everywhere else.",
    open: "Open search",
    undo: "Undo",
    redo: "Redo",
    up: "Move paragraph up",
    close: "Close",
  },
});

function Basic() {
  return <Kbd>Enter</Kbd>;
}

function SingleKeys() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Kbd>A</Kbd>
      <Kbd>7</Kbd>
      <Kbd>/</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Space</Kbd>
    </div>
  );
}

function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}

function Row({
  name,
  keys,
}: {
  readonly name: string;
  readonly keys: readonly string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 36,
      }}
    >
      <dt>{name}</dt>
      <dd style={{ display: "flex", margin: 0 }}>
        <Shortcut keys={keys} />
      </dd>
    </div>
  );
}

function ShortcutList() {
  const t = useTexts(texts);
  return (
    <dl style={{ width: 320, margin: 0 }}>
      <Row name={t.open} keys={["mod", "K"]} />
      <Row name={t.undo} keys={["mod", "Z"]} />
      <Row name={t.redo} keys={["mod", "shift", "Z"]} />
      <Row name={t.up} keys={["alt", "up"]} />
      <Row name={t.close} keys={["escape"]} />
    </dl>
  );
}

export default function KbdDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.one} of={SingleKeys} />
      <Example title={t.combined} note={t.sceneNote} of={Combined} />
      <Example title={t.scene} of={ShortcutList} />
    </Examples>
  );
}
