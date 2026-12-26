import {
  Archive,
  Copy,
  ExternalLink,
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
  MenuLinkItem,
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
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メニュー", zh: "菜单", en: "Menu" },
  group: "overlays",
  order: 6,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    shortcuts: "ショートカット",
    disabled: "無効な項目",
    danger: "削除する項目",
    links: "リンクの項目",
    help: "ヘルプ",
    viewOptions: "表示の設定",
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
    ofActions: "の操作",
    rename: "名前を変更",
    move: "移動",
    meetings: "会議",
    planning: "企画",
    hiring: "採用",
  },
  zh: {
    basic: "基本用法",
    shortcuts: "快捷键",
    disabled: "禁用项",
    danger: "删除项",
    links: "链接项",
    help: "帮助",
    viewOptions: "显示设置",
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
    ofActions: "的操作",
    rename: "重命名",
    move: "移动",
    meetings: "会议",
    planning: "策划",
    hiring: "招聘",
  },
  en: {
    basic: "Basic",
    shortcuts: "With shortcuts",
    disabled: "Disabled item",
    danger: "Destructive item",
    links: "Links",
    help: "Help",
    viewOptions: "View options",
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
    ofActions: " actions",
    rename: "Rename",
    move: "Move",
    meetings: "Meetings",
    planning: "Planning",
    hiring: "Hiring",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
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
  );
}

function FromIcon() {
  const t = useTexts(texts);
  return (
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
  );
}

function Shortcuts() {
  const t = useTexts(texts);
  return (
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
      </MenuContent>
    </Menu>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>
        {t.actions}
      </MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Pencil} />
          {t.edit}
        </MenuItem>
        <MenuItem disabled>
          <Icon icon={Archive} />
          {t.archive}
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

function Destructive() {
  const t = useTexts(texts);
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>
        {t.actions}
      </MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Copy} />
          {t.duplicate}
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">
          <Icon icon={Trash2} />
          {t.remove}
          <MenuShortcut>⌫</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

function Links() {
  const t = useTexts(texts);
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>{t.help}</MenuTrigger>
      <MenuContent align="start">
        <MenuLinkItem href="https://base-ui.com" target="_blank">
          <Icon icon={ExternalLink} />
          Base UI
        </MenuLinkItem>
      </MenuContent>
    </Menu>
  );
}

function OneOfSeveral() {
  const t = useTexts(texts);
  const [order, setOrder] = useState("updated");
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>{t.order}</MenuTrigger>
      <MenuContent align="start">
        <MenuChoices
          label={t.order}
          value={order}
          options={[
            { value: "updated", label: t.orders.updated },
            { value: "created", label: t.orders.created },
            { value: "title", label: t.orders.title },
          ]}
          onChange={setOrder}
        />
      </MenuContent>
    </Menu>
  );
}

function ViewOptions() {
  const t = useTexts(texts);
  const [density, setDensity] = useState("regular");
  const [showOwner, setShowOwner] = useState(true);
  const [showUpdated, setShowUpdated] = useState(false);
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>{t.view}</MenuTrigger>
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
          <MenuCheckboxItem checked={showOwner} onCheckedChange={setShowOwner}>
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
  );
}

function Submenu() {
  const t = useTexts(texts);
  return (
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
  );
}

function Controlled() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <Menu open={open} onOpenChange={setOpen}>
      <MenuTrigger render={<Button tone="ghost" />}>
        {open ? t.isOpen : t.isClosed}
      </MenuTrigger>
      <MenuContent align="start">
        <MenuItem onClick={() => setOpen(false)}>{t.close}</MenuItem>
      </MenuContent>
    </Menu>
  );
}

function RowMenu({ title }: { readonly title: string }) {
  const t = useTexts(texts);
  return (
    <Menu>
      <MenuTrigger
        render={
          <IconButton label={title + t.ofActions} size="small">
            <Icon icon={MoreHorizontal} />
          </IconButton>
        }
      />
      <MenuContent label={title + t.ofActions}>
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

function InAList() {
  const t = useTexts(texts);
  const notes = [
    { title: t.note1, updated: t.at1 },
    { title: t.note2, updated: t.at2 },
    { title: t.note3, updated: t.at3 },
  ];
  return (
    <ul
      style={{
        width: 520,
        margin: 0,
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
        listStyle: "none",
      }}
    >
      {notes.map((note, index) => (
        <li
          key={note.title}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-5)",
            height: 45,
            padding: "0 var(--space-3) 0 var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, minWidth: 0, fontWeight: 500 }}>
            {note.title}
          </span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-xs)",
            }}
          >
            {note.updated}
          </span>
          <RowMenu title={note.title} />
        </li>
      ))}
    </ul>
  );
}

export default function MenuDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.byIcon} of={FromIcon} />
      <Example title={t.shortcuts} of={Shortcuts} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.danger} of={Destructive} />
      <Example title={t.links} of={Links} />
      <Example title={t.single} of={OneOfSeveral} />
      <Example title={t.viewOptions} of={ViewOptions} />
      <Example title={t.subRow} of={Submenu} />
      <Example title={t.controlled} of={Controlled} />
      <Example title={t.scene} note={t.sceneNote} of={InAList} />
    </Examples>
  );
}
