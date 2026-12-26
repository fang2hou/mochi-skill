import {
  Avatar,
  AvatarGroup,
  type AvatarSize,
  type AvatarTone,
} from "../../registry/ui/avatar";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./avatar.css";

export const meta: DemoMeta = {
  title: { ja: "アバター", zh: "头像", en: "Avatar" },
  group: "display",
  order: 4,
};

const texts = defineTexts({
  ja: {
    sizes: "サイズ",
    sizesNote: "角の丸みは高さに合わせて変わり、同じ高さのボタンとそろいます。",
    names: "名前ごとの表示",
    tonesImage: "色調と画像",
    tonesNote: "画像を読み込めないときは、名前が残ります。",
    failed: "読み込めない画像",
    scene: "会議の参加者",
    sceneNote: "並べるときは少し間を空け、重ねません。",
    review: "月次レビュー",
    six: "参加者 6名",
    guests: "参加者",
    others: "ほか3名",
    sato: "佐藤 美咲",
    takahashi: "高橋 健",
    nakamura: "中村 葵",
    watanabe: "渡辺 翔",
  },
  zh: {
    sizes: "尺寸",
    sizesNote: "圆角随高度变化，与同高的按钮一致。",
    names: "不同的姓名",
    tonesImage: "色调与图片",
    tonesNote: "图片加载失败时，会显示姓名。",
    failed: "加载失败",
    scene: "会议参会人",
    sceneNote: "并排时留一点间隙，互不重叠。",
    review: "月度回顾",
    six: "6 人参加",
    guests: "参会人",
    others: "另外 3 人",
    sato: "林 晓雯",
    takahashi: "陈 宇",
    nakamura: "王 思远",
    watanabe: "吴 磊",
  },
  en: {
    sizes: "Sizes",
    sizesNote:
      "The corner follows the height, as on a button of the same size.",
    names: "Names",
    tonesImage: "Tone and image",
    tonesNote: "If the image does not load, the initials remain.",
    failed: "Image that fails",
    scene: "Guests of a meeting",
    sceneNote: "Side by side they keep a small gap and never overlap.",
    review: "Monthly review",
    six: "6 guests",
    guests: "Guests",
    others: "3 more",
    sato: "Maya Reed",
    takahashi: "Owen Clarke",
    nakamura: "Ines Duarte",
    watanabe: "Sam Weber",
  },
});

const sizes: readonly (readonly [AvatarSize, string])[] = [
  ["large", "48"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];
const names = [
  "佐々木 健",
  "林 晓雯",
  "김 민수",
  "Emma Clark",
  "アレクサンドラ",
] as const;
const tones: readonly AvatarTone[] = [
  "neutral",
  "accent",
  "success",
  "warning",
  "danger",
  "ai",
];
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}`;

export default function AvatarDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection title={t.sizes} note={t.sizesNote}>
        {sizes.map(([size, height]) => (
          <DemoRow key={size} name={size} measure={`${height}px`}>
            <Avatar size={size} name={t.sato} />
            <Avatar size={size} name="Emma Clark" tone="accent" />
            <Avatar size={size} name={t.takahashi} src={portrait} />
          </DemoRow>
        ))}
        <DemoRow label={t.names}>
          {names.map((name) => (
            <Avatar key={name} name={name} />
          ))}
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.tonesImage} note={t.tonesNote}>
        <DemoRow name="tone">
          {tones.map((tone) => (
            <Avatar key={tone} tone={tone} name={t.nakamura} />
          ))}
        </DemoRow>
        <DemoRow label={t.failed}>
          <Avatar name={t.watanabe} src="data:image/png;base64,AAAA" />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-avatar-scene">
          <span className="ui-ink-box">
            <strong>{t.review}</strong>
            <span className="pv-avatar-note">{t.six}</span>
          </span>
          <AvatarGroup aria-label={t.guests}>
            <Avatar size="compact" name={t.sato} tone="accent" />
            <Avatar size="compact" name={t.takahashi} src={portrait} />
            <Avatar size="compact" name={t.nakamura} tone="success" />
            <Avatar size="compact" aria-label={t.others} role="img">
              +3
            </Avatar>
          </AvatarGroup>
        </div>
      </DemoSection>
    </>
  );
}
