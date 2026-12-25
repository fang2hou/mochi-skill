import {
  Avatar,
  AvatarGroup,
  type AvatarSize,
  type AvatarTone,
} from "../../registry/ui/avatar";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./avatar.css";

export const meta: DemoMeta = { title: "头像", group: "展示", order: 4 };

const sizes: readonly (readonly [AvatarSize, string])[] = [
  ["large", "48"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];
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
  return (
    <>
      <DemoSection title="尺寸" note="圆角随高度变化，与同高的按钮一致">
        {sizes.map(([size, height]) => (
          <DemoRow key={size} label={`${size} · ${height}`}>
            <Avatar size={size} name="佐藤 美咲" />
            <Avatar size={size} name="Emma Clark" tone="accent" />
            <Avatar size={size} name="高橋 健" src={portrait} />
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="色调与图片" note="图片加载失败时留下姓名首字">
        <DemoRow label="tone">
          {tones.map((tone) => (
            <Avatar key={tone} tone={tone} name="中村 葵" />
          ))}
        </DemoRow>
        <DemoRow label="加载失败">
          <Avatar name="渡辺 翔" src="data:image/png;base64,AAAA" />
        </DemoRow>
      </DemoSection>
      <DemoSection title="场景" note="并排时留一点间隙，彼此不相接">
        <div className="pv-avatar-scene">
          <span>
            <strong>月次レビュー</strong>
            <span className="pv-avatar-note">参加者 6名</span>
          </span>
          <AvatarGroup aria-label="参加者">
            <Avatar size="compact" name="佐藤 美咲" tone="accent" />
            <Avatar size="compact" name="高橋 健" src={portrait} />
            <Avatar size="compact" name="中村 葵" tone="success" />
            <Avatar size="compact" aria-label="ほか3名" role="img">
              +3
            </Avatar>
          </AvatarGroup>
        </div>
      </DemoSection>
    </>
  );
}
