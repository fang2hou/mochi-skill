import {
  ArrowRight,
  Check,
  Copy,
  Download,
  MoreHorizontal,
  Pencil,
  Plus,
  Settings,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import {
  Button,
  IconButton,
  type ButtonSize,
  type ButtonTone,
  type IconButtonTone,
} from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./button.css";

export const meta: DemoMeta = { title: "按钮", group: "基础", order: 1 };

const tones: readonly (readonly [ButtonTone, string])[] = [
  ["primary", "保存する"],
  ["secondary", "下書きに戻す"],
  ["ghost", "キャンセル"],
  ["quiet", "詳細を見る"],
  ["plain", "あとで"],
  ["surface", "並べ替え"],
  ["danger", "削除する"],
  ["danger-soft", "取り消す"],
  ["danger-tint", "退出する"],
  ["warning", "上書きする"],
  ["warning-soft", "確認する"],
  ["ai", "要約を作成"],
];

const sizes: readonly (readonly [ButtonSize, string])[] = [
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];

const iconTones: readonly IconButtonTone[] = [
  "quiet",
  "plain",
  "ghost",
  "secondary",
  "danger",
  "success",
];

const iconSizeBySize = {
  regular: 20,
  small: 16,
  compact: 16,
  tiny: 14,
} as const;

export default function ButtonDemo() {
  const [pinned, setPinned] = useState(true);
  return (
    <>
      <DemoSection title="色调" note="tone">
        <DemoRow>
          {tones.map(([tone, label]) => (
            <Button key={tone} tone={tone}>
              {label}
            </Button>
          ))}
        </DemoRow>
        <DemoRow label="禁用">
          {tones.slice(0, 4).map(([tone, label]) => (
            <Button key={tone} tone={tone} disabled>
              {label}
            </Button>
          ))}
        </DemoRow>
      </DemoSection>

      <DemoSection
        title="尺寸"
        note="圆角只随高度变化：36 与 32 → 10，28 → 8，24 → 6"
      >
        {sizes.map(([size, height]) => (
          <DemoRow key={size} label={`${size} · ${height}px`}>
            <Button tone="primary" size={size}>
              会議を開始
            </Button>
            <Button
              tone="ghost"
              size={size}
              leading={<Icon icon={Plus} size={size === "tiny" ? 14 : 16} />}
            >
              項目を追加
            </Button>
            <Button
              tone="secondary"
              size={size}
              trailing={
                <Icon icon={ArrowRight} size={size === "tiny" ? 14 : 16} />
              }
            >
              次へ進む
            </Button>
            <IconButton label="設定" size={size}>
              <Icon icon={Settings} size={iconSizeBySize[size]} />
            </IconButton>
          </DemoRow>
        ))}
      </DemoSection>

      <DemoSection title="图标按钮" note="悬停或聚焦时显示名称">
        <DemoRow label="色调">
          {iconTones.map((tone) => (
            <IconButton key={tone} label={tone} tone={tone}>
              <Icon icon={tone === "danger" ? Trash2 : Pencil} size={20} />
            </IconButton>
          ))}
        </DemoRow>
        <DemoRow label="按下状态">
          <IconButton
            label="ピン留め"
            tone="ghost"
            aria-pressed={pinned}
            onClick={() => setPinned((value) => !value)}
          >
            <Icon icon={Check} size={20} />
          </IconButton>
          <IconButton
            label="ピン留め"
            tone="secondary"
            aria-pressed={pinned}
            onClick={() => setPinned((value) => !value)}
          >
            <Icon icon={Check} size={20} />
          </IconButton>
          <IconButton label="コピー" disabled>
            <Icon icon={Copy} size={20} />
          </IconButton>
        </DemoRow>
      </DemoSection>

      <DemoSection title="场景" note="同级按钮等宽，主操作只有一个">
        <div className="pv-button-scene">
          <header className="pv-button-scene__head">
            <strong>議事録を書き出す</strong>
            <IconButton label="閉じる" tone="plain" size="small">
              <Icon icon={X} size={16} />
            </IconButton>
          </header>
          <p className="pv-button-scene__text">
            決定事項と宿題をまとめた議事録を、参加者に共有できる形式で保存します。
          </p>
          <footer className="pv-button-scene__actions">
            <IconButton label="その他" tone="ghost">
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
            <Button
              tone="ai"
              leading={<Icon icon={Sparkles} size={16} />}
              className="pv-button-scene__grow"
            >
              要約を整える
            </Button>
            <Button
              tone="primary"
              leading={<Icon icon={Download} size={16} />}
              className="pv-button-scene__grow"
            >
              書き出す
            </Button>
          </footer>
        </div>
      </DemoSection>
    </>
  );
}
