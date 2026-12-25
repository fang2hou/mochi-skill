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
import {
  Icon,
  PauseGlyph,
  StopGlyph,
  type IconSize,
} from "../../registry/ui/icon";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./icon.css";

export const meta: DemoMeta = { title: "图标", group: "基础", order: 2 };

const sizes: readonly IconSize[] = [14, 16, 20, 24];
const glyphs = [Search, Calendar, Settings, Pencil, Trash2, Sparkles, Check, X];

export default function IconDemo() {
  return (
    <>
      <DemoSection
        title="尺寸"
        note="线宽随尺寸变化：14 与 16 → 1.5，20 → 1.75，24 → 2"
      >
        {sizes.map((size) => (
          <DemoRow key={size} label={`${size}px`}>
            {glyphs.map((glyph) => (
              <Icon key={glyph.displayName} icon={glyph} size={size} />
            ))}
          </DemoRow>
        ))}
      </DemoSection>

      <DemoSection
        title="视觉大小"
        note="opticalScale 让轮廓偏小的图标与旁边的一样大"
      >
        <DemoRow label="未修正">
          <span className="pv-icon-pair">
            <Icon icon={Settings} size={20} />
            <Icon icon={X} size={20} />
            <Icon icon={ChevronDown} size={20} />
          </span>
        </DemoRow>
        <DemoRow label="已修正">
          <span className="pv-icon-pair">
            <Icon icon={Settings} size={20} />
            <Icon icon={X} size={20} opticalScale={1.15} />
            <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
          </span>
        </DemoRow>
      </DemoSection>

      <DemoSection title="自绘图形" note="Lucide 里没有、形状需要更实的图形">
        <DemoRow>
          <PauseGlyph size={16} />
          <PauseGlyph size={20} />
          <PauseGlyph size={24} />
          <StopGlyph />
        </DemoRow>
      </DemoSection>

      <DemoSection title="场景" note="图标直接放在按钮里，不放在有底色的方块上">
        <DemoRow>
          <Button tone="danger" leading={<StopGlyph />}>
            録音を終了
          </Button>
          <Button tone="ghost" leading={<PauseGlyph />}>
            一時停止
          </Button>
          <Button tone="secondary" leading={<Icon icon={Mic} />}>
            マイクを確認
          </Button>
          <IconButton label="検索">
            <Icon icon={Search} size={20} />
          </IconButton>
        </DemoRow>
      </DemoSection>
    </>
  );
}
