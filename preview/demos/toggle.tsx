import { Bell, Bold, Eye, Pin, Star } from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import {
  Toggle,
  type ToggleSize,
  type ToggleTone,
} from "../../registry/ui/toggle";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "トグルボタン", zh: "切换按钮", en: "Toggle" },
  group: "inputs",
  order: 16,
};

const texts = defineTexts({
  ja: {
    tones: "色調",
    tonesNote: "オンにすると文字は太くなりますが、幅は変わりません。",
    unread: "未読のみ",
    pin: "ピン留め",
    disabled: "無効",
    sizes: "サイズ",
    star: "お気に入り",
    mine: "自分の担当",
    bold: "太字",
    scene: "更新を受け取る",
    follow: "更新を受け取る",
  },
  zh: {
    tones: "色调",
    tonesNote: "按下后文字变粗，宽度不变。",
    unread: "仅看未读",
    pin: "置顶",
    disabled: "禁用",
    sizes: "尺寸",
    star: "收藏",
    mine: "我负责的",
    bold: "粗体",
    scene: "关注更新",
    follow: "关注更新",
  },
  en: {
    tones: "Tones",
    tonesNote: "Pressed, the label turns bold and the width stays.",
    unread: "Unread only",
    pin: "Pin",
    disabled: "Disabled",
    sizes: "Sizes",
    star: "Favourite",
    mine: "Mine",
    bold: "Bold",
    scene: "Following updates",
    follow: "Follow updates",
  },
});

const tones: readonly ToggleTone[] = ["outline", "quiet", "plain"];
const sizes: readonly ToggleSize[] = ["regular", "small", "compact", "tiny"];

export default function ToggleDemo() {
  const t = useTexts(texts);
  const [followed, setFollowed] = useState(false);
  return (
    <>
      <DemoSection title={t.tones} note={t.tonesNote}>
        {tones.map((tone) => (
          <DemoRow key={tone} name={tone}>
            <Toggle tone={tone}>{t.unread}</Toggle>
            <Toggle tone={tone} defaultPressed>
              {t.unread}
            </Toggle>
            <Toggle tone={tone} label={t.pin}>
              <Icon icon={Pin} />
            </Toggle>
            <Toggle tone={tone} label={t.pin} defaultPressed>
              <Icon icon={Pin} />
            </Toggle>
          </DemoRow>
        ))}
        <DemoRow label={t.disabled}>
          <Toggle disabled>{t.unread}</Toggle>
          <Toggle disabled defaultPressed>
            {t.unread}
          </Toggle>
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.sizes}>
        {sizes.map((size) => (
          <DemoRow key={size} name={size}>
            <Toggle
              size={size}
              leading={<Icon icon={Star} size={size === "tiny" ? 14 : 16} />}
            >
              {t.star}
            </Toggle>
            <Toggle size={size} count={12} defaultPressed>
              {t.mine}
            </Toggle>
            <Toggle size={size} label={t.bold} tone="plain">
              <Icon icon={Bold} size={size === "tiny" ? 14 : 16} />
            </Toggle>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title={t.scene}>
        <DemoRow>
          <Toggle
            pressed={followed}
            onPressedChange={setFollowed}
            leading={<Icon icon={followed ? Bell : Eye} />}
          >
            {t.follow}
          </Toggle>
        </DemoRow>
      </DemoSection>
    </>
  );
}
