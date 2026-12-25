import { Bell, Bold, Eye, Pin, Star } from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import {
  Toggle,
  type ToggleSize,
  type ToggleTone,
} from "../../registry/ui/toggle";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";

export const meta: DemoMeta = { title: "切换按钮", group: "输入", order: 16 };

const tones: readonly ToggleTone[] = ["outline", "quiet", "plain"];
const sizes: readonly ToggleSize[] = ["regular", "small", "compact", "tiny"];

export default function ToggleDemo() {
  const [followed, setFollowed] = useState(false);
  return (
    <>
      <DemoSection title="色调" note="按下后文字变粗，宽度不变">
        {tones.map((tone) => (
          <DemoRow key={tone} label={tone}>
            <Toggle tone={tone}>未読のみ</Toggle>
            <Toggle tone={tone} defaultPressed>
              未読のみ
            </Toggle>
            <Toggle tone={tone} label="ピン留め">
              <Icon icon={Pin} />
            </Toggle>
            <Toggle tone={tone} label="ピン留め" defaultPressed>
              <Icon icon={Pin} />
            </Toggle>
          </DemoRow>
        ))}
        <DemoRow label="禁用">
          <Toggle disabled>未読のみ</Toggle>
          <Toggle disabled defaultPressed>
            未読のみ
          </Toggle>
        </DemoRow>
      </DemoSection>
      <DemoSection title="尺寸">
        {sizes.map((size) => (
          <DemoRow key={size} label={size}>
            <Toggle
              size={size}
              leading={<Icon icon={Star} size={size === "tiny" ? 14 : 16} />}
            >
              お気に入り
            </Toggle>
            <Toggle size={size} count={12} defaultPressed>
              自分の担当
            </Toggle>
            <Toggle size={size} label="太字" tone="plain">
              <Icon icon={Bold} size={size === "tiny" ? 14 : 16} />
            </Toggle>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="场景：关注">
        <DemoRow>
          <Toggle
            pressed={followed}
            onPressedChange={setFollowed}
            leading={<Icon icon={followed ? Bell : Eye} />}
          >
            更新を受け取る
          </Toggle>
        </DemoRow>
      </DemoSection>
    </>
  );
}
