import { Kbd, Shortcut } from "../../registry/ui/kbd";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./kbd.css";

export const meta: DemoMeta = {
  title: { ja: "キー表記", zh: "按键", en: "Keyboard key" },
  group: "display",
  order: 8,
};

const texts = defineTexts({
  ja: {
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

export default function KbdDemo() {
  const t = useTexts(texts);
  const actions: readonly (readonly [string, readonly string[]])[] = [
    [t.open, ["mod", "K"]],
    [t.undo, ["mod", "Z"]],
    [t.redo, ["mod", "shift", "Z"]],
    [t.up, ["alt", "up"]],
    [t.close, ["escape"]],
  ];
  return (
    <>
      <DemoSection title={t.one} props={["Kbd"]}>
        <DemoRow>
          {["A", "7", "/", "Esc", "Enter", "Space"].map((key) => (
            <Kbd key={key}>{key}</Kbd>
          ))}
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene} props={["Shortcut"]} note={t.sceneNote}>
        <dl className="pv-kbd-list">
          {actions.map(([name, keys]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <Shortcut keys={keys} />
              </dd>
            </div>
          ))}
        </dl>
      </DemoSection>
    </>
  );
}
