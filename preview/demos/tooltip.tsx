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
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./tooltip.css";

export const meta: DemoMeta = {
  title: { ja: "ツールチップ", zh: "文字提示", en: "Tooltip" },
  group: "overlays",
  order: 5,
};

const texts = defineTexts({
  ja: {
    placing: "向きとそろえ方",
    top: "上に表示",
    right: "右に表示",
    bottom: "下に表示",
    left: "左に表示",
    start: "先頭にそろえる",
    center: "中央にそろえる",
    end: "末尾にそろえる",
    copyShared: "共有リンクをコピー",
    share: "共有",
    content: "中身",
    shortcut: "ショートカット",
    undo: "元に戻す",
    redo: "やり直す",
    long: "長い文",
    longText:
      "共有すると、リンクを知っている全員がこの議事録を閲覧できるようになります。編集はできません。",
    shareIt: "共有する",
    disabled: "無効",
    never: "表示されません",
    noHint: "ヒントなし",
    clipped: "途中で切れない",
    clippedNote:
      "左のボタンの簡易な名前表示は枠で切れます。右の Tooltip は枠の外に出て、画面の端も避けます。",
    inScroll: "スクロールする枠",
    weekly: "週次定例のメモ",
    moreActions: "その他の操作",
    atEdge: "画面の端",
    notifyAll: "この会議の参加者全員に通知を送ります",
    edgeButton: "右端のボタン",
    scene: "編集画面のツールバー",
    sceneNote: "最初の一つは 400 ms 待って現れ、隣のボタンではすぐに出ます。",
    format: "書式",
    bold: "太字",
    italic: "斜体",
    strike: "取り消し線",
    link: "リンクを挿入",
    bullets: "箇条書き",
    numbers: "番号付きリスト",
    parts: "部品で組む",
    saving: "保存の状態",
    savedAgo: "3分前に自動保存しました",
  },
  zh: {
    placing: "方向与对齐",
    top: "显示在上方",
    right: "显示在右侧",
    bottom: "显示在下方",
    left: "显示在左侧",
    start: "对齐起点",
    center: "居中对齐",
    end: "对齐终点",
    copyShared: "复制分享链接",
    share: "分享",
    content: "内容",
    shortcut: "快捷键",
    undo: "撤销",
    redo: "重做",
    long: "长文案",
    longText: "分享后，知道链接的人都能查看这份纪要，但不能编辑。",
    shareIt: "分享",
    disabled: "禁用",
    never: "不会显示",
    noHint: "没有提示",
    clipped: "不被裁切",
    clippedNote:
      "左边按钮自带的提示会被容器裁掉；右边的 Tooltip 能越过容器，也会避开窗口边缘。",
    inScroll: "滚动容器",
    weekly: "每周例会备忘",
    moreActions: "更多操作",
    atEdge: "视口边缘",
    notifyAll: "向这次会议的所有参会人发送通知",
    edgeButton: "最右侧的按钮",
    scene: "编辑器工具栏",
    sceneNote: "第一个提示等 400 ms 才出现，移到相邻按钮则立即显示。",
    format: "格式",
    bold: "粗体",
    italic: "斜体",
    strike: "删除线",
    link: "插入链接",
    bullets: "项目符号",
    numbers: "编号列表",
    parts: "组合部件",
    saving: "保存状态",
    savedAgo: "3 分钟前已自动保存",
  },
  en: {
    placing: "Side and alignment",
    top: "Shown above",
    right: "Shown on the right",
    bottom: "Shown below",
    left: "Shown on the left",
    start: "Aligned to the start",
    center: "Aligned to the centre",
    end: "Aligned to the end",
    copyShared: "Copy the shared link",
    share: "Share",
    content: "Content",
    shortcut: "Shortcut",
    undo: "Undo",
    redo: "Redo",
    long: "Longer text",
    longText:
      "Once shared, anyone with the link can read these minutes. They cannot edit them.",
    shareIt: "Share",
    disabled: "Disabled",
    never: "Never shown",
    noHint: "No hint",
    clipped: "Never cut off",
    clippedNote:
      "The simple label on the left is cut off by its box. The Tooltip on the right leaves the box and keeps clear of the window’s edge.",
    inScroll: "In a scrolling box",
    weekly: "Weekly meeting notes",
    moreActions: "More actions",
    atEdge: "At the edge",
    notifyAll: "Notifies everyone in this meeting",
    edgeButton: "Button at the edge",
    scene: "Toolbar of an editor",
    sceneNote:
      "The first one waits 400 ms; on the buttons beside it the next appears at once.",
    format: "Formatting",
    bold: "Bold",
    italic: "Italic",
    strike: "Strikethrough",
    link: "Insert link",
    bullets: "Bulleted list",
    numbers: "Numbered list",
    parts: "From its parts",
    saving: "State of saving",
    savedAgo: "Saved three minutes ago",
  },
});

export default function TooltipDemo() {
  const t = useTexts(texts);
  const sides: readonly (readonly [TooltipSide, string])[] = [
    ["top", t.top],
    ["right", t.right],
    ["bottom", t.bottom],
    ["left", t.left],
  ];
  const aligns: readonly (readonly [TooltipAlign, string])[] = [
    ["start", t.start],
    ["center", t.center],
    ["end", t.end],
  ];
  const formats = [
    [Bold, t.bold, "⌘B"],
    [Italic, t.italic, "⌘I"],
    [Strikethrough, t.strike, "⌘⇧X"],
    [Link, t.link, "⌘K"],
  ] as const;
  const lists = [
    [List, t.bullets, "⌘⇧8"],
    [ListOrdered, t.numbers, "⌘⇧7"],
  ] as const;
  return (
    <>
      <DemoSection title={t.placing} props={["side", "align"]}>
        <DemoRow name="side">
          {sides.map(([side, label]) => (
            <Tooltip key={side} label={label} side={side}>
              <Button tone="secondary">{side}</Button>
            </Tooltip>
          ))}
        </DemoRow>
        <DemoRow name="align">
          {aligns.map(([align, label]) => (
            <Tooltip key={align} label={label} align={align}>
              <Button tone="secondary">{align}</Button>
            </Tooltip>
          ))}
        </DemoRow>
        <DemoRow name="open">
          <Tooltip label={t.copyShared} open side="right">
            <IconButton label={t.share} tooltip={false} tone="secondary">
              <Icon icon={Share2} size={20} />
            </IconButton>
          </Tooltip>
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.content}>
        <DemoRow label={t.shortcut}>
          <Tooltip label={t.undo} shortcut="⌘Z">
            <IconButton label={t.undo} tooltip={false} tone="secondary">
              <Icon icon={Undo2} size={20} />
            </IconButton>
          </Tooltip>
          <Tooltip label={t.redo} shortcut="⌘⇧Z">
            <IconButton label={t.redo} tooltip={false} tone="secondary">
              <Icon icon={Redo2} size={20} />
            </IconButton>
          </Tooltip>
        </DemoRow>
        <DemoRow label={t.long}>
          <Tooltip label={t.longText}>
            <Button tone="secondary" leading={<Icon icon={Share2} />}>
              {t.shareIt}
            </Button>
          </Tooltip>
        </DemoRow>
        <DemoRow label={t.disabled}>
          <Tooltip label={t.never} disabled>
            <Button tone="ghost">{t.noHint}</Button>
          </Tooltip>
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.clipped} note={t.clippedNote}>
        <DemoRow label={t.inScroll}>
          <div className="pv-tooltip-clip">
            <span className="pv-tooltip-clip__name">{t.weekly}</span>
            <IconButton label={t.moreActions}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          </div>
          <div className="pv-tooltip-clip">
            <span className="pv-tooltip-clip__name">{t.weekly}</span>
            <Tooltip label={t.moreActions}>
              <IconButton label={t.moreActions} tooltip={false}>
                <Icon icon={MoreHorizontal} size={20} />
              </IconButton>
            </Tooltip>
          </div>
        </DemoRow>
        <DemoRow label={t.atEdge}>
          <div className="pv-tooltip-edge">
            <Tooltip label={t.notifyAll} side="right">
              <Button tone="secondary">{t.edgeButton}</Button>
            </Tooltip>
          </div>
        </DemoRow>
      </DemoSection>

      <DemoSection
        title={t.scene}
        props={["TooltipProvider"]}
        note={t.sceneNote}
      >
        <DemoRow>
          <TooltipProvider>
            <div
              className="pv-tooltip-bar"
              role="toolbar"
              aria-label={t.format}
            >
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
        <DemoRow label={t.parts}>
          <TooltipRoot>
            <TooltipTrigger render={<Button tone="ghost" />}>
              {t.saving}
            </TooltipTrigger>
            <TooltipContent side="top" align="start">
              {t.savedAgo}
            </TooltipContent>
          </TooltipRoot>
        </DemoRow>
      </DemoSection>
    </>
  );
}
