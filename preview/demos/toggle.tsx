import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import { Bell, Bold, Bookmark, Pin, Star } from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import { Toggle } from "../../registry/ui/toggle";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "トグルボタン", zh: "切换按钮", en: "Toggle" },
  group: "inputs",
  order: 16,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    pressed: "オンの状態",
    pressedTones: "オンの色調",
    iconOnly: "アイコンだけ",
    pressedIcons: "オンのアイコン",
    counted: "件数付き",
    iconSizes: "アイコンのサイズ",
    iconNote: "名前は label に書きます。",
    tones: "色調",
    tonesNote: "オンにすると文字は太くなりますが、幅は変わりません。",
    unread: "未読のみ",
    pin: "ピン留め",
    disabled: "無効",
    sizes: "サイズ",
    star: "お気に入り",
    filled: "オンで塗りになるアイコン",
    filledNote: "オンのあいだに見せる塗りのアイコンを pressedIcon に渡します。",
    bookmark: "ブックマーク",
    notify: "通知",
    mine: "自分の担当",
    bold: "太字",
    scene: "更新を受け取る",
    follow: "更新を受け取る",
  },
  zh: {
    basic: "基本用法",
    pressed: "按下状态",
    pressedTones: "按下时的色调",
    iconOnly: "只有图标",
    pressedIcons: "按下的图标",
    counted: "带数量",
    iconSizes: "图标按钮尺寸",
    iconNote: "名称写在 label 里。",
    tones: "色调",
    tonesNote: "按下后文字变粗，宽度不变。",
    unread: "仅看未读",
    pin: "置顶",
    disabled: "禁用",
    sizes: "尺寸",
    star: "收藏",
    filled: "开启后变为实心",
    filledNote: "把开启时显示的实心图标传给 pressedIcon。",
    bookmark: "书签",
    notify: "通知",
    mine: "我负责的",
    bold: "粗体",
    scene: "关注更新",
    follow: "关注更新",
  },
  en: {
    basic: "Basic",
    pressed: "Pressed",
    pressedTones: "Tones, pressed",
    iconOnly: "Icon alone",
    pressedIcons: "Icons, pressed",
    counted: "With a count",
    iconSizes: "Icon sizes",
    iconNote: "The name goes into label.",
    tones: "Tones",
    tonesNote: "Pressed, the label turns bold and the width stays.",
    unread: "Unread only",
    pin: "Pin",
    disabled: "Disabled",
    sizes: "Sizes",
    star: "Favourite",
    filled: "Filled when on",
    filledNote: "The filled icon to show while it is on goes into pressedIcon.",
    bookmark: "Bookmark",
    notify: "Notifications",
    mine: "Mine",
    bold: "Bold",
    scene: "Following updates",
    follow: "Follow updates",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Toggle>{t.unread}</Toggle>;
}

function Pressed() {
  const t = useTexts(texts);
  return <Toggle defaultPressed>{t.unread}</Toggle>;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Toggle tone="outline">{t.unread}</Toggle>
      <Toggle tone="quiet">{t.unread}</Toggle>
      <Toggle tone="plain">{t.unread}</Toggle>
    </Variants>
  );
}

function PressedTones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Toggle tone="outline" defaultPressed>
        {t.unread}
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        {t.unread}
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        {t.unread}
      </Toggle>
    </Variants>
  );
}

function IconOnly() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Toggle
        tone="outline"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
    </Variants>
  );
}

function PressedIcons() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Toggle
        tone="outline"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
    </Variants>
  );
}

function FilledWhenOn() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        label={t.star}
        pressedIcon={<Icon icon={StarFilled} />}
        defaultPressed
      >
        <Icon icon={Star} />
      </Toggle>
      <Toggle label={t.bookmark} pressedIcon={<Icon icon={BookmarkFilled} />}>
        <Icon icon={Bookmark} />
      </Toggle>
      <Toggle label={t.notify} pressedIcon={<Icon icon={BellFilled} />}>
        <Icon icon={Bell} />
      </Toggle>
    </div>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>{t.unread}</Toggle>
      <Toggle disabled defaultPressed>
        {t.unread}
      </Toggle>
    </div>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Toggle
        size="regular"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        {t.star}
      </Toggle>
      <Toggle
        size="small"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        {t.star}
      </Toggle>
      <Toggle
        size="compact"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        {t.star}
      </Toggle>
      <Toggle
        size="tiny"
        leading={<Icon icon={Star} size={14} />}
        pressedIcon={<Icon icon={StarFilled} size={14} />}
      >
        {t.star}
      </Toggle>
    </Variants>
  );
}

function WithCount() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Toggle size="regular" count={12} defaultPressed>
        {t.mine}
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        {t.mine}
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        {t.mine}
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        {t.mine}
      </Toggle>
    </Variants>
  );
}

function IconSizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Toggle size="regular" label={t.bold} tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label={t.bold} tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label={t.bold} tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label={t.bold} tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </Variants>
  );
}

function Following() {
  const t = useTexts(texts);
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={Bell} />}
      pressedIcon={<Icon icon={BellFilled} />}
    >
      {t.follow}
    </Toggle>
  );
}

export default function ToggleDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.tonesNote} of={Basic} />
      <Example title={t.pressed} of={Pressed} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.pressedTones} of={PressedTones} />
      <Example title={t.iconOnly} note={t.iconNote} of={IconOnly} />
      <Example title={t.pressedIcons} of={PressedIcons} />
      <Example title={t.filled} note={t.filledNote} of={FilledWhenOn} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.counted} of={WithCount} />
      <Example title={t.iconSizes} of={IconSizes} />
      <Example title={t.scene} of={Following} />
    </Examples>
  );
}
