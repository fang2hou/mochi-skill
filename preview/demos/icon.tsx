import {
  Calendar,
  Check,
  ChevronDown,
  Mic,
  Pencil,
  Search,
  Settings,
  Sparkles,
  Trash2,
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
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "アイコン", zh: "图标", en: "Icon" },
  group: "basics",
  order: 2,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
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
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={{ display: "flex", gap: "var(--space-6)" }}>
        <Icon icon={Search} size={14} />
        <Icon icon={Calendar} size={14} />
        <Icon icon={Settings} size={14} />
        <Icon icon={Pencil} size={14} />
        <Icon icon={Trash2} size={14} />
        <Icon icon={Sparkles} size={14} />
        <Icon icon={Check} size={14} />
        <Icon icon={X} size={14} />
      </div>
      <div style={{ display: "flex", gap: "var(--space-6)" }}>
        <Icon icon={Search} size={16} />
        <Icon icon={Calendar} size={16} />
        <Icon icon={Settings} size={16} />
        <Icon icon={Pencil} size={16} />
        <Icon icon={Trash2} size={16} />
        <Icon icon={Sparkles} size={16} />
        <Icon icon={Check} size={16} />
        <Icon icon={X} size={16} />
      </div>
      <div style={{ display: "flex", gap: "var(--space-6)" }}>
        <Icon icon={Search} size={20} />
        <Icon icon={Calendar} size={20} />
        <Icon icon={Settings} size={20} />
        <Icon icon={Pencil} size={20} />
        <Icon icon={Trash2} size={20} />
        <Icon icon={Sparkles} size={20} />
        <Icon icon={Check} size={20} />
        <Icon icon={X} size={20} />
      </div>
      <div style={{ display: "flex", gap: "var(--space-6)" }}>
        <Icon icon={Search} size={24} />
        <Icon icon={Calendar} size={24} />
        <Icon icon={Settings} size={24} />
        <Icon icon={Pencil} size={24} />
        <Icon icon={Trash2} size={24} />
        <Icon icon={Sparkles} size={24} />
        <Icon icon={Check} size={24} />
        <Icon icon={X} size={24} />
      </div>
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
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <PauseGlyph size={16} />
      <PauseGlyph size={20} />
      <PauseGlyph size={24} />
      <StopGlyph />
    </div>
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
      <Example title={t.basic} of={Basic} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.optical} note={t.opticalNote} of={OpticalSize} />
      <Example title={t.own} note={t.ownNote} of={OwnShapes} />
      <Example title={t.scene} note={t.sceneNote} of={RecordingControls} />
    </Examples>
  );
}
