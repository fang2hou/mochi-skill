import {
  BellFilled,
  BookmarkFilled,
  FolderOpenDuotone,
  InboxDuotone,
  PinFilled,
  SearchXDuotone,
  StarFilled,
} from "lucide-extended-react";
import {
  Bell,
  Bookmark,
  ChevronDown,
  Mic,
  Pin,
  Search,
  Settings,
  Star,
  X,
} from "lucide-react";
import { Button, IconButton } from "../../registry/ui/button";
import { Icon, PauseGlyph, StopGlyph } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "アイコン", zh: "图标", en: "Icon" },
  group: "basics",
  order: 2,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "ふだんは線のアイコンを使い、lucide-react から選びます。",
    filled: "塗り",
    filledNote:
      "塗りはオンになっているものの印で、lucide-extended-react から選びます。",
    duotone: "2トーン",
    duotoneNote:
      "空の画面のような広く静かな場所に20px以上で使い、ライトの画面でいちばん映えます。同じく lucide-extended-react から選びます。",
    off: "オフ",
    on: "オン",
    sizes: "サイズ",
    sizesNote:
      "線の太さは大きさに合わせて変わり、どの大きさでも同じ濃さに見えます。",
    optical: "見た目の大きさ",
    opticalNote: "輪郭が小さい図柄を、隣と同じ大きさに見えるまで広げます。",
    before: "補正前",
    after: "補正後",
    own: "独自の図形",
    ownNote: "Lucide にない、もっとしっかりした形が要るときに使います。",
    scene: "録音の操作",
    sceneNote: "アイコンはボタンに直接置き、色のついた四角には載せません。",
    stop: "録音を終了",
    pause: "一時停止",
    mic: "マイクを確認",
    search: "検索",
  },
  zh: {
    basic: "基本用法",
    basicNote: "平时用线条图标，取自 lucide-react。",
    filled: "实心",
    filledNote: "实心表示已经开启，取自 lucide-extended-react。",
    duotone: "双色",
    duotoneNote:
      "用在空状态这类宽敞安静的地方，至少 20px，浅色界面下最好看，同样取自 lucide-extended-react。",
    off: "关闭",
    on: "开启",
    sizes: "尺寸",
    sizesNote: "线宽随尺寸变化，各种尺寸看起来一样浓。",
    optical: "视觉大小",
    opticalNote: "让轮廓偏小的图标看起来与旁边的一样大。",
    before: "未修正",
    after: "已修正",
    own: "自绘图形",
    ownNote: "用于 Lucide 里没有、需要更饱满的形状。",
    scene: "录音操作",
    sceneNote: "图标直接放在按钮里，不垫有底色的方块。",
    stop: "结束录音",
    pause: "暂停",
    mic: "检查麦克风",
    search: "搜索",
  },
  en: {
    basic: "Basic",
    basicNote: "Outline is the rule, and lucide-react has it.",
    filled: "Filled",
    filledNote:
      "Filled says that something is on; these come from lucide-extended-react.",
    duotone: "Duotone",
    duotoneNote:
      "For large, quiet places such as an empty state, from 20 px up and best in the light; also from lucide-extended-react.",
    off: "Off",
    on: "On",
    sizes: "Sizes",
    sizesNote:
      "The stroke changes with the size, so every size looks equally dark.",
    optical: "Optical size",
    opticalNote:
      "Enlarges a slight glyph until it looks as big as its neighbours.",
    before: "Before",
    after: "After",
    own: "Shapes of its own",
    ownNote: "For the solid shapes that Lucide does not have.",
    scene: "Recording controls",
    sceneNote: "Icons sit in the button itself, never on a tinted tile.",
    stop: "Stop recording",
    pause: "Pause",
    mic: "Check microphone",
    search: "Search",
  },
});

function Basic() {
  return <Icon icon={Search} />;
}

function Sizes() {
  return (
    <Variants by="size">
      <Icon icon={Settings} size={12} />
      <Icon icon={Settings} size={14} />
      <Icon icon={Settings} size={16} />
      <Icon icon={Settings} size={20} />
      <Icon icon={Settings} size={24} />
    </Variants>
  );
}

function Filled() {
  const t = useTexts(texts);
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>{t.off}</span>
        <Icon icon={Pin} size={20} />
        <Icon icon={Star} size={20} />
        <Icon icon={Bookmark} size={20} />
        <Icon icon={Bell} size={20} />
      </div>
      <div style={row}>
        <span>{t.on}</span>
        <Icon icon={PinFilled} size={20} />
        <Icon icon={StarFilled} size={20} />
        <Icon icon={BookmarkFilled} size={20} />
        <Icon icon={BellFilled} size={20} />
      </div>
    </div>
  );
}

function Duotone() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Icon icon={InboxDuotone} size={24} />
      <Icon icon={FolderOpenDuotone} size={24} />
      <Icon icon={SearchXDuotone} size={24} />
    </div>
  );
}

function OpticalSize() {
  const t = useTexts(texts);
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>{t.before}</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} />
        <Icon icon={ChevronDown} size={20} />
      </div>
      <div style={row}>
        <span>{t.after}</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} opticalScale={1.15} />
        <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
      </div>
    </div>
  );
}

function OwnShapes() {
  return (
    <Variants by="size">
      <PauseGlyph size={16} />
      <PauseGlyph size={20} />
      <PauseGlyph size={24} />
      <StopGlyph size={20} />
    </Variants>
  );
}

function RecordingControls() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <Button tone="danger" leading={<StopGlyph />}>
        {t.stop}
      </Button>
      <Button tone="ghost" leading={<PauseGlyph />}>
        {t.pause}
      </Button>
      <Button tone="secondary" leading={<Icon icon={Mic} />}>
        {t.mic}
      </Button>
      <IconButton label={t.search}>
        <Icon icon={Search} size={20} />
      </IconButton>
    </div>
  );
}

export default function IconDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.filled} note={t.filledNote} of={Filled} />
      <Example title={t.duotone} note={t.duotoneNote} of={Duotone} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.optical} note={t.opticalNote} of={OpticalSize} />
      <Example title={t.own} note={t.ownNote} of={OwnShapes} />
      <Example title={t.scene} note={t.sceneNote} of={RecordingControls} />
    </Examples>
  );
}
