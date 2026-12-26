import {
  Copy,
  FileText,
  FolderInput,
  Link,
  Pencil,
  Pin,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../../registry/ui/context-menu";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow } from "../../registry/ui/list";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コンテキストメニュー", zh: "右键菜单", en: "Context menu" },
  group: "overlays",
  order: 7,
};

const texts = defineTexts({
  ja: {
    radio: "一つを選ぶ項目",
    sort: "並び順",
    byName: "名前順",
    byDate: "日付順",
    area: "範囲で開く",
    areaNote: "右クリックか、タッチ画面では長押しで開きます。",
    here: "ここを右クリック",
    copy: "コピー",
    copyLink: "リンクをコピー",
    edit: "編集",
    scene: "ファイルの一覧",
    sceneNote: "行ごとに自分のメニューがあります。",
    file1: "キックオフの議事録",
    file2: "来期の計画メモ",
    file3: "お客様インタビューのまとめ",
    actionsOf: (title: string) => `${title}の操作`,
    rename: "名前を変更",
    duplicate: "複製",
    move: "移動",
    meetings: "会議",
    planning: "企画",
    research: "調査",
    pin: "上部に固定",
    remove: "削除",
  },
  zh: {
    radio: "单选项",
    sort: "排序方式",
    byName: "按名称",
    byDate: "按日期",
    area: "区域",
    areaNote: "右键打开，触屏上长按打开。",
    here: "在这里点右键",
    copy: "复制",
    copyLink: "复制链接",
    edit: "编辑",
    scene: "文件列表",
    sceneNote: "列表的每一行都有自己的菜单。",
    file1: "启动会纪要",
    file2: "下一季度计划备忘",
    file3: "客户访谈汇总",
    actionsOf: (title: string) => `${title}的操作`,
    rename: "重命名",
    duplicate: "创建副本",
    move: "移动",
    meetings: "会议",
    planning: "策划",
    research: "调研",
    pin: "固定在顶部",
    remove: "删除",
  },
  en: {
    radio: "Radio items",
    sort: "Sort by",
    byName: "Name",
    byDate: "Date",
    area: "On an area",
    areaNote: "Opens on a right click, or a long press on a touch screen.",
    here: "Right-click here",
    copy: "Copy",
    copyLink: "Copy link",
    edit: "Edit",
    scene: "A list of files",
    sceneNote: "Every row has a menu of its own.",
    file1: "Kick-off minutes",
    file2: "Plans for next quarter",
    file3: "Summary of customer interviews",
    actionsOf: (title: string) => `Actions for ${title}`,
    rename: "Rename",
    duplicate: "Duplicate",
    move: "Move",
    meetings: "Meetings",
    planning: "Planning",
    research: "Research",
    pin: "Pin to the top",
    remove: "Delete",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger
        style={{
          display: "grid",
          placeItems: "center",
          width: 420,
          maxWidth: "100%",
          height: 140,
          border: "1px dashed var(--color-border-strong)",
          borderColor: open ? "var(--color-accent)" : undefined,
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
          color: "var(--color-text-3)",
          fontSize: "var(--text-sm)",
          userSelect: "none",
        }}
      >
        {t.here}
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Icon icon={Copy} />
          {t.copy}
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Link} />
          {t.copyLink}
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Icon icon={Pencil} />
          {t.edit}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function RadioItems() {
  const t = useTexts(texts);
  const [order, setOrder] = useState("name");
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<Button tone="ghost" />}>
        {t.here}
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>{t.sort}</ContextMenuLabel>
          <ContextMenuRadioGroup value={order} onValueChange={setOrder}>
            <ContextMenuRadioItem value="name">{t.byName}</ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">{t.byDate}</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function FileList() {
  const t = useTexts(texts);
  return (
    <List
      size="compact"
      style={{
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-button-group)",
        cornerShape: "squircle",
      }}
    >
      <FileRow title={t.file1} />
      <FileRow title={t.file2} />
      <FileRow title={t.file3} />
    </List>
  );
}

function FileRow({ title }: { readonly title: string }) {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger render={<ListItem />}>
        <ListRow
          render={<div />}
          style={{
            background: open ? "var(--color-sunken)" : undefined,
            userSelect: "none",
          }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, fontWeight: 500 }}>{title}</span>
          {pinned && <Icon icon={Pin} />}
        </ListRow>
      </ContextMenuTrigger>
      <ContextMenuContent label={t.actionsOf(title)}>
        <ContextMenuItem>
          <Icon icon={Pencil} />
          {t.rename}
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Copy} />
          {t.duplicate}
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Icon icon={FolderInput} />
            {t.move}
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>{t.meetings}</ContextMenuItem>
            <ContextMenuItem>{t.planning}</ContextMenuItem>
            <ContextMenuItem>{t.research}</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          <Icon icon={Pin} />
          {t.pin}
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <Icon icon={Trash2} />
          {t.remove}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export default function ContextMenuDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.area} note={t.areaNote} of={Basic} />
      <Example title={t.radio} of={RadioItems} />
      <Example title={t.scene} note={t.sceneNote} of={FileList} />
    </Examples>
  );
}
