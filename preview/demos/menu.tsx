import {
  Archive,
  Copy,
  FileDown,
  FileText,
  FolderInput,
  Link,
  MoreHorizontal,
  Pencil,
  Plus,
  Share2,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuCheckboxItem,
  MenuChoices,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "../../registry/ui/menu";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./menu.css";

export const meta: DemoMeta = {
  title: { ja: "メニュー", zh: "菜单", en: "Menu" },
  group: "overlays",
  order: 6,
};

const texts = defineTexts({
  ja: {
    items: "操作の項目",
    byButton: "ボタンから",
    create: "新規作成",
    blank: "空のノート",
    fromFile: "ファイルから読み込む",
    actions: "操作",
    edit: "編集",
    duplicate: "複製",
    archive: "アーカイブ",
    remove: "削除",
    byIcon: "アイコンから",
    moreActions: "その他の操作",
    share: "共有",
    copyLink: "リンクをコピー",
    choosing: "選択の項目",
    single: "一つだけ選ぶ",
    order: "並び順",
    orders: {
      updated: "更新が新しい順",
      created: "作成が新しい順",
      title: "タイトル順",
    },
    view: "表示",
    rowHeight: "行の高さ",
    compact: "コンパクト",
    regular: "標準",
    relaxed: "ゆったり",
    columns: "表示する項目",
    owner: "担当者",
    updatedAt: "更新日時",
    sub: "下の階層と外からの開閉",
    subRow: "下の階層",
    exportIt: "書き出す",
    asFile: "ファイルとして保存",
    controlled: "外から開閉",
    isOpen: "開いています",
    isClosed: "閉じています",
    close: "閉じる",
    scene: "ノートの一覧",
    sceneNote: "行ごとに操作のメニューを置きます。",
    note1: "週次定例の議事録",
    note2: "新機能の要件メモ",
    note3: "採用面談の振り返り",
    at1: "今日 14:20",
    at2: "昨日",
    at3: "12月18日",
    actionsOf: (title: string) => `${title}の操作`,
    rename: "名前を変更",
    move: "移動",
    meetings: "会議",
    planning: "企画",
    hiring: "採用",
  },
  zh: {
    items: "操作项",
    byButton: "按钮触发",
    create: "新建",
    blank: "空白笔记",
    fromFile: "从文件导入",
    actions: "操作",
    edit: "编辑",
    duplicate: "创建副本",
    archive: "归档",
    remove: "删除",
    byIcon: "图标触发",
    moreActions: "更多操作",
    share: "分享",
    copyLink: "复制链接",
    choosing: "选择",
    single: "单选",
    order: "排序方式",
    orders: { updated: "最近更新", created: "最近创建", title: "按标题" },
    view: "显示",
    rowHeight: "行高",
    compact: "紧凑",
    regular: "标准",
    relaxed: "宽松",
    columns: "显示的项目",
    owner: "负责人",
    updatedAt: "更新时间",
    sub: "子菜单与受控",
    subRow: "子菜单",
    exportIt: "导出",
    asFile: "保存为文件",
    controlled: "受控",
    isOpen: "已打开",
    isClosed: "已关闭",
    close: "关闭",
    scene: "笔记列表",
    sceneNote: "每一行都有自己的操作菜单。",
    note1: "每周例会纪要",
    note2: "新功能需求备忘",
    note3: "候选人面试小结",
    at1: "今天 14:20",
    at2: "昨天",
    at3: "12 月 18 日",
    actionsOf: (title: string) => `${title}的操作`,
    rename: "重命名",
    move: "移动",
    meetings: "会议",
    planning: "策划",
    hiring: "招聘",
  },
  en: {
    items: "Items",
    byButton: "From a button",
    create: "New",
    blank: "Blank note",
    fromFile: "Import from a file",
    actions: "Actions",
    edit: "Edit",
    duplicate: "Duplicate",
    archive: "Archive",
    remove: "Delete",
    byIcon: "From an icon",
    moreActions: "More actions",
    share: "Share",
    copyLink: "Copy link",
    choosing: "Choices",
    single: "One of several",
    order: "Sort by",
    orders: {
      updated: "Last updated",
      created: "Last created",
      title: "Title",
    },
    view: "View",
    rowHeight: "Row height",
    compact: "Compact",
    regular: "Regular",
    relaxed: "Relaxed",
    columns: "Columns",
    owner: "Owner",
    updatedAt: "Updated",
    sub: "Submenus and control from outside",
    subRow: "Submenu",
    exportIt: "Export",
    asFile: "Save as a file",
    controlled: "Controlled",
    isOpen: "Open",
    isClosed: "Closed",
    close: "Close",
    scene: "A list of notes",
    sceneNote: "Every row has a menu of its own.",
    note1: "Weekly meeting minutes",
    note2: "Requirements for the new feature",
    note3: "Notes from the interviews",
    at1: "Today 14:20",
    at2: "Yesterday",
    at3: "18 Dec",
    actionsOf: (title: string) => `Actions for ${title}`,
    rename: "Rename",
    move: "Move",
    meetings: "Meetings",
    planning: "Planning",
    hiring: "Hiring",
  },
});

type Order = "updated" | "created" | "title";

function RowMenu({ title }: { readonly title: string }) {
  const t = useTexts(texts);

  return (
    <Menu>
      <MenuTrigger
        render={
          <IconButton label={t.actionsOf(title)} size="small">
            <Icon icon={MoreHorizontal} />
          </IconButton>
        }
      />
      <MenuContent label={t.actionsOf(title)}>
        <MenuItem>
          <Icon icon={Pencil} />
          {t.rename}
        </MenuItem>
        <MenuItem>
          <Icon icon={Copy} />
          {t.duplicate}
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <Icon icon={FolderInput} />
            {t.move}
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>{t.meetings}</MenuItem>
            <MenuItem>{t.planning}</MenuItem>
            <MenuItem>{t.hiring}</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem tone="danger">
          <Icon icon={Trash2} />
          {t.remove}
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export default function MenuDemo() {
  const t = useTexts(texts);
  const orders: readonly { readonly value: Order; readonly label: string }[] = [
    { value: "updated", label: t.orders.updated },
    { value: "created", label: t.orders.created },
    { value: "title", label: t.orders.title },
  ];
  const notes = [
    { title: t.note1, updated: t.at1 },
    { title: t.note2, updated: t.at2 },
    { title: t.note3, updated: t.at3 },
  ] as const;
  const [order, setOrder] = useState<Order>("updated");
  const [density, setDensity] = useState("regular");
  const [showOwner, setShowOwner] = useState(true);
  const [showUpdated, setShowUpdated] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <>
      <DemoSection title={t.items} props={["MenuItem", "tone", "disabled"]}>
        <DemoRow label={t.byButton}>
          <Menu>
            <MenuTrigger
              render={<Button tone="primary" leading={<Icon icon={Plus} />} />}
            >
              {t.create}
            </MenuTrigger>
            <MenuContent align="start">
              <MenuItem>
                <Icon icon={FileText} />
                {t.blank}
              </MenuItem>
              <MenuItem>
                <Icon icon={FileDown} />
                {t.fromFile}
              </MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button tone="secondary" />}>
              {t.actions}
            </MenuTrigger>
            <MenuContent align="start">
              <MenuItem>
                <Icon icon={Pencil} />
                {t.edit}
                <MenuShortcut>⌘E</MenuShortcut>
              </MenuItem>
              <MenuItem>
                <Icon icon={Copy} />
                {t.duplicate}
                <MenuShortcut>⌘D</MenuShortcut>
              </MenuItem>
              <MenuItem disabled>
                <Icon icon={Archive} />
                {t.archive}
              </MenuItem>
              <MenuSeparator />
              <MenuItem tone="danger">
                <Icon icon={Trash2} />
                {t.remove}
                <MenuShortcut>⌫</MenuShortcut>
              </MenuItem>
            </MenuContent>
          </Menu>
        </DemoRow>
        <DemoRow label={t.byIcon}>
          <Menu>
            <MenuTrigger
              render={
                <IconButton label={t.moreActions}>
                  <Icon icon={MoreHorizontal} size={20} />
                </IconButton>
              }
            />
            <MenuContent label={t.moreActions}>
              <MenuItem>
                <Icon icon={Share2} />
                {t.share}
              </MenuItem>
              <MenuItem>
                <Icon icon={Link} />
                {t.copyLink}
              </MenuItem>
            </MenuContent>
          </Menu>
        </DemoRow>
      </DemoSection>

      <DemoSection
        title={t.choosing}
        props={["MenuChoices", "MenuRadioItem", "MenuCheckboxItem"]}
      >
        <DemoRow label={t.single}>
          <Menu>
            <MenuTrigger render={<Button tone="secondary" />}>
              {t.order}
            </MenuTrigger>
            <MenuContent align="start">
              <MenuChoices
                label={t.order}
                value={order}
                options={orders}
                onChange={setOrder}
              />
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button tone="secondary" />}>
              {t.view}
            </MenuTrigger>
            <MenuContent align="start">
              <MenuRadioGroup value={density} onValueChange={setDensity}>
                <MenuLabel>{t.rowHeight}</MenuLabel>
                <MenuRadioItem value="compact">{t.compact}</MenuRadioItem>
                <MenuRadioItem value="regular">{t.regular}</MenuRadioItem>
                <MenuRadioItem value="relaxed">{t.relaxed}</MenuRadioItem>
              </MenuRadioGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuLabel>{t.columns}</MenuLabel>
                <MenuCheckboxItem
                  checked={showOwner}
                  onCheckedChange={setShowOwner}
                >
                  {t.owner}
                </MenuCheckboxItem>
                <MenuCheckboxItem
                  checked={showUpdated}
                  onCheckedChange={setShowUpdated}
                >
                  {t.updatedAt}
                </MenuCheckboxItem>
              </MenuGroup>
            </MenuContent>
          </Menu>
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.sub} props={["MenuSub", "open"]}>
        <DemoRow label={t.subRow}>
          <Menu>
            <MenuTrigger render={<Button tone="secondary" />}>
              {t.exportIt}
            </MenuTrigger>
            <MenuContent align="start">
              <MenuItem>
                <Icon icon={Link} />
                {t.copyLink}
              </MenuItem>
              <MenuSub>
                <MenuSubTrigger>
                  <Icon icon={FileDown} />
                  {t.asFile}
                </MenuSubTrigger>
                <MenuSubContent>
                  <MenuItem>Markdown</MenuItem>
                  <MenuItem>PDF</MenuItem>
                  <MenuItem>Word</MenuItem>
                </MenuSubContent>
              </MenuSub>
            </MenuContent>
          </Menu>
        </DemoRow>
        <DemoRow label={t.controlled}>
          <Menu open={open} onOpenChange={setOpen}>
            <MenuTrigger render={<Button tone="ghost" />}>
              {open ? t.isOpen : t.isClosed}
            </MenuTrigger>
            <MenuContent align="start">
              <MenuItem onClick={() => setOpen(false)}>{t.close}</MenuItem>
            </MenuContent>
          </Menu>
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.scene} note={t.sceneNote}>
        <ul className="pv-menu-list">
          {notes.map((note) => (
            <li key={note.title} className="pv-menu-list__row">
              <Icon icon={FileText} size={20} />
              <span className="pv-menu-list__title">{note.title}</span>
              <span className="pv-menu-list__time">{note.updated}</span>
              <RowMenu title={note.title} />
            </li>
          ))}
        </ul>
      </DemoSection>
    </>
  );
}
