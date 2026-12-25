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
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../../registry/ui/context-menu";
import { Icon } from "../../registry/ui/icon";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./context-menu.css";

export const meta: DemoMeta = {
  title: { ja: "コンテキストメニュー", zh: "右键菜单", en: "Context menu" },
  group: "overlays",
  order: 7,
};

const texts = defineTexts({
  ja: {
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

function FileRow({ title }: { readonly title: string }) {
  const t = useTexts(texts);

  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu>
      <ContextMenuTrigger className="pv-context-menu-row" render={<li />}>
        <Icon icon={FileText} size={20} />
        <span className="pv-context-menu-row__title">{title}</span>
        {pinned && <Icon icon={Pin} />}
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
  const files = [t.file1, t.file2, t.file3] as const;
  return (
    <>
      <DemoSection title={t.area} note={t.areaNote}>
        <DemoRow>
          <ContextMenu>
            <ContextMenuTrigger className="pv-context-menu-area">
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
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.scene} note={t.sceneNote}>
        <ul className="pv-context-menu-list">
          {files.map((title) => (
            <FileRow key={title} title={title} />
          ))}
        </ul>
      </DemoSection>
    </>
  );
}
