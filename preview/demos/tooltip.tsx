import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  type LucideIcon,
  MoreHorizontal,
  Redo2,
  Share2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "../../registry/ui/tooltip";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ツールチップ", zh: "文字提示", en: "Tooltip" },
  group: "overlays",
  order: 5,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    sideTitle: "向き",
    alignTitle: "そろえ方",
    alwaysOpen: "開いたまま",
    edgeTitle: "画面の端",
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
    basic: "基本用法",
    sideTitle: "方向",
    alignTitle: "对齐",
    alwaysOpen: "保持打开",
    edgeTitle: "视口边缘",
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
    basic: "Basic",
    sideTitle: "Side",
    alignTitle: "Alignment",
    alwaysOpen: "Held open",
    edgeTitle: "At the edge",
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

function Basic() {
  const t = useTexts(texts);
  return (
    <Tooltip label={t.copyShared}>
      <Button tone="secondary">{t.share}</Button>
    </Tooltip>
  );
}

function Sides() {
  const t = useTexts(texts);
  return (
    <Variants by="side">
      <Tooltip label={t.top} side="top">
        <Button tone="secondary">top</Button>
      </Tooltip>
      <Tooltip label={t.right} side="right">
        <Button tone="secondary">right</Button>
      </Tooltip>
      <Tooltip label={t.bottom} side="bottom">
        <Button tone="secondary">bottom</Button>
      </Tooltip>
      <Tooltip label={t.left} side="left">
        <Button tone="secondary">left</Button>
      </Tooltip>
    </Variants>
  );
}

function Alignment() {
  const t = useTexts(texts);
  return (
    <Variants by="align">
      <Tooltip label={t.start} align="start">
        <Button tone="secondary">start</Button>
      </Tooltip>
      <Tooltip label={t.center} align="center">
        <Button tone="secondary">center</Button>
      </Tooltip>
      <Tooltip label={t.end} align="end">
        <Button tone="secondary">end</Button>
      </Tooltip>
    </Variants>
  );
}

function HeldOpen() {
  const t = useTexts(texts);
  return (
    <Tooltip label={t.copyShared} open side="right">
      <IconButton label={t.share} tooltip={false} tone="secondary">
        <Icon icon={Share2} size={20} />
      </IconButton>
    </Tooltip>
  );
}

function WithShortcut() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", gap: "var(--space-4)" }}>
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
    </div>
  );
}

function LongText() {
  const t = useTexts(texts);
  return (
    <Tooltip label={t.longText}>
      <Button tone="secondary" leading={<Icon icon={Share2} />}>
        {t.shareIt}
      </Button>
    </Tooltip>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Tooltip label={t.never} disabled>
      <Button tone="ghost">{t.noHint}</Button>
    </Tooltip>
  );
}

const box = {
  "--holder-height": "52px",
  "--holder-radius": "var(--surface-radius-control)",
  "--holder-inset": "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-8)",
  width: 320,
  height: 52,
  padding: "0 var(--space-4) 0 var(--space-7)",
  overflow: "hidden",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-subtle)",
} as CSSProperties;

function NeverCutOff() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div className="ui-holder" style={box}>
        <strong>{t.weekly}</strong>
        <IconButton
          label={t.moreActions}
          style={{ borderRadius: "var(--inner-radius)" }}
        >
          <Icon icon={MoreHorizontal} size={20} />
        </IconButton>
      </div>
      <div className="ui-holder" style={box}>
        <strong>{t.weekly}</strong>
        <Tooltip label={t.moreActions}>
          <IconButton
            label={t.moreActions}
            tooltip={false}
            style={{ borderRadius: "var(--inner-radius)" }}
          >
            <Icon icon={MoreHorizontal} size={20} />
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
}

function AtTheEdge() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
      <Tooltip label={t.notifyAll} side="right">
        <Button tone="secondary">{t.edgeButton}</Button>
      </Tooltip>
    </div>
  );
}

function Tool({
  icon,
  label,
  shortcut,
}: {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly shortcut: string;
}) {
  return (
    <Tooltip label={label} shortcut={shortcut}>
      <IconButton
        label={label}
        tooltip={false}
        size="small"
        style={{ borderRadius: "var(--inner-radius)" }}
      >
        <Icon icon={icon} />
      </IconButton>
    </Tooltip>
  );
}

function EditorToolbar() {
  const t = useTexts(texts);
  return (
    <TooltipProvider>
      <div
        role="toolbar"
        aria-label={t.format}
        className="ui-holder"
        style={
          {
            "--holder-height": "42px",
            "--holder-radius": "var(--radius-button-group)",
            "--holder-inset": "5px",
            display: "flex",
            alignItems: "center",
            gap: "var(--control-gap)",
            padding: "var(--space-2)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--holder-corner)",
            cornerShape: "squircle",
            background: "var(--color-surface)",
            boxShadow: "var(--shadow-raised)",
          } as CSSProperties
        }
      >
        <Tool icon={Bold} label={t.bold} shortcut="⌘B" />
        <Tool icon={Italic} label={t.italic} shortcut="⌘I" />
        <Tool icon={Strikethrough} label={t.strike} shortcut="⌘⇧X" />
        <Tool icon={Link} label={t.link} shortcut="⌘K" />
        <span
          style={{
            height: 20,
            margin: "0 var(--space-2)",
            borderInlineStart: "1px solid var(--color-border)",
          }}
        />
        <Tool icon={List} label={t.bullets} shortcut="⌘⇧8" />
        <Tool icon={ListOrdered} label={t.numbers} shortcut="⌘⇧7" />
      </div>
    </TooltipProvider>
  );
}

function FromParts() {
  const t = useTexts(texts);
  return (
    <TooltipRoot>
      <TooltipTrigger render={<Button tone="ghost" />}>
        {t.saving}
      </TooltipTrigger>
      <TooltipContent side="top" align="start">
        {t.savedAgo}
      </TooltipContent>
    </TooltipRoot>
  );
}

export default function TooltipDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.sideTitle} of={Sides} />
      <Example title={t.alignTitle} of={Alignment} />
      <Example title={t.alwaysOpen} of={HeldOpen} />
      <Example title={t.shortcut} of={WithShortcut} />
      <Example title={t.long} of={LongText} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.parts} of={FromParts} />
      <Example title={t.clipped} note={t.clippedNote} of={NeverCutOff} />
      <Example title={t.edgeTitle} of={AtTheEdge} />
      <Example title={t.scene} note={t.sceneNote} of={EditorToolbar} />
    </Examples>
  );
}
