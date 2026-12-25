import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  MoreHorizontal,
  Redo2,
  Share2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { Button, IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Tooltip,
  type TooltipAlign,
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  type TooltipSide,
  TooltipTrigger,
} from "../../registry/ui/tooltip";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./tooltip.css";

export const meta: DemoMeta = { title: "文字提示", group: "浮层", order: 5 };

const sides: readonly (readonly [TooltipSide, string])[] = [
  ["top", "上に表示"],
  ["right", "右に表示"],
  ["bottom", "下に表示"],
  ["left", "左に表示"],
];

const aligns: readonly (readonly [TooltipAlign, string])[] = [
  ["start", "先頭にそろえる"],
  ["center", "中央にそろえる"],
  ["end", "末尾にそろえる"],
];

const formats = [
  [Bold, "太字", "⌘B"],
  [Italic, "斜体", "⌘I"],
  [Strikethrough, "取り消し線", "⌘⇧X"],
  [Link, "リンクを挿入", "⌘K"],
] as const;

const lists = [
  [List, "箇条書き", "⌘⇧8"],
  [ListOrdered, "番号付きリスト", "⌘⇧7"],
] as const;

export default function TooltipDemo() {
  return (
    <>
      <DemoSection title="方向与对齐" note="side / align">
        <DemoRow label="方向">
          {sides.map(([side, label]) => (
            <Tooltip key={side} label={label} side={side}>
              <Button tone="secondary">{side}</Button>
            </Tooltip>
          ))}
        </DemoRow>
        <DemoRow label="对齐">
          {aligns.map(([align, label]) => (
            <Tooltip key={align} label={label} align={align}>
              <Button tone="secondary">{align}</Button>
            </Tooltip>
          ))}
        </DemoRow>
        <DemoRow label="常开">
          <Tooltip label="共有リンクをコピー" open side="right">
            <IconButton label="共有" tooltip={false} tone="secondary">
              <Icon icon={Share2} size={20} />
            </IconButton>
          </Tooltip>
        </DemoRow>
      </DemoSection>

      <DemoSection title="内容" note="快捷键、长文案、禁用">
        <DemoRow label="快捷键">
          <Tooltip label="元に戻す" shortcut="⌘Z">
            <IconButton label="元に戻す" tooltip={false} tone="secondary">
              <Icon icon={Undo2} size={20} />
            </IconButton>
          </Tooltip>
          <Tooltip label="やり直す" shortcut="⌘⇧Z">
            <IconButton label="やり直す" tooltip={false} tone="secondary">
              <Icon icon={Redo2} size={20} />
            </IconButton>
          </Tooltip>
        </DemoRow>
        <DemoRow label="长文案">
          <Tooltip label="共有すると、リンクを知っている全員がこの議事録を閲覧できるようになります。編集はできません。">
            <Button tone="secondary" leading={<Icon icon={Share2} />}>
              共有する
            </Button>
          </Tooltip>
        </DemoRow>
        <DemoRow label="禁用">
          <Tooltip label="表示されません" disabled>
            <Button tone="ghost">ヒントなし</Button>
          </Tooltip>
        </DemoRow>
      </DemoSection>

      <DemoSection
        title="不被裁切"
        note="左：按钮自带的 CSS 提示会被容器裁掉；右：Tooltip 走 portal，并避开视口边缘"
      >
        <DemoRow label="滚动容器">
          <div className="pv-tooltip-clip">
            <span className="pv-tooltip-clip__name">週次定例のメモ</span>
            <IconButton label="その他の操作">
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          </div>
          <div className="pv-tooltip-clip">
            <span className="pv-tooltip-clip__name">週次定例のメモ</span>
            <Tooltip label="その他の操作">
              <IconButton label="その他の操作" tooltip={false}>
                <Icon icon={MoreHorizontal} size={20} />
              </IconButton>
            </Tooltip>
          </div>
        </DemoRow>
        <DemoRow label="视口边缘">
          <div className="pv-tooltip-edge">
            <Tooltip label="この会議の参加者全員に通知を送ります" side="right">
              <Button tone="secondary">右端のボタン</Button>
            </Tooltip>
          </div>
        </DemoRow>
      </DemoSection>

      <DemoSection
        title="场景：编辑器工具栏"
        note="TooltipProvider：第一个提示等 400 ms，相邻按钮随即显示"
      >
        <DemoRow>
          <TooltipProvider>
            <div className="pv-tooltip-bar" role="toolbar" aria-label="書式">
              {formats.map(([icon, label, shortcut]) => (
                <Tooltip key={label} label={label} shortcut={shortcut}>
                  <IconButton label={label} tooltip={false} size="small">
                    <Icon icon={icon} />
                  </IconButton>
                </Tooltip>
              ))}
              <span className="pv-tooltip-bar__rule" />
              {lists.map(([icon, label, shortcut]) => (
                <Tooltip key={label} label={label} shortcut={shortcut}>
                  <IconButton label={label} tooltip={false} size="small">
                    <Icon icon={icon} />
                  </IconButton>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </DemoRow>
        <DemoRow label="组合部件">
          <TooltipRoot>
            <TooltipTrigger render={<Button tone="ghost" />}>
              保存の状態
            </TooltipTrigger>
            <TooltipContent side="top" align="start">
              3 分前に自動保存しました
            </TooltipContent>
          </TooltipRoot>
        </DemoRow>
      </DemoSection>
    </>
  );
}
