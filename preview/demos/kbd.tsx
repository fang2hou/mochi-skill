import { Kbd, Shortcut } from "../../registry/ui/kbd";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./kbd.css";

export const meta: DemoMeta = { title: "按键", group: "展示", order: 8 };

const actions: readonly (readonly [string, readonly string[]])[] = [
  ["検索を開く", ["mod", "K"]],
  ["元に戻す", ["mod", "Z"]],
  ["やり直す", ["mod", "shift", "Z"]],
  ["段落を上へ移動", ["alt", "up"]],
  ["閉じる", ["escape"]],
];

export default function KbdDemo() {
  return (
    <>
      <DemoSection title="单个按键" note="Kbd">
        <DemoRow>
          {["A", "7", "/", "Esc", "Enter", "Space"].map((key) => (
            <Kbd key={key}>{key}</Kbd>
          ))}
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="场景"
        note="Shortcut：mod 在 Apple 设备上是 ⌘，其他系统上是 Ctrl"
      >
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
