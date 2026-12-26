import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  ChevronDown,
  Italic,
  Link,
  List as ListIcon,
  Redo2,
  Search,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "../../registry/ui/toolbar";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ツールバー", zh: "工具栏", en: "Toolbar" },
  group: "layout",
  order: 7,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    pressed: "オンとオフ",
    disabled: "無効",
    editor: "編集画面",
    editorNote:
      "Tab で止まるのは一度だけで、道具のあいだは矢印キーで移ります。",
    withInput: "入力欄とリンク",
    vertical: "縦向き",
    format: "書式",
    undo: "元に戻す",
    redo: "やり直す",
    heading: "見出し2",
    bold: "太字",
    italic: "斜体",
    strike: "取り消し線",
    link: "リンク",
    bullets: "箇条書き",
    documents: "文書",
    search: "文書を検索",
    guide: "使い方",
    layout: "配置",
    left: "左揃え",
    center: "中央揃え",
    right: "右揃え",
  },
  zh: {
    basic: "基本用法",
    pressed: "开与关",
    disabled: "禁用",
    editor: "编辑器",
    editorNote: "Tab 只停一次，方向键在工具之间移动。",
    withInput: "输入框与链接",
    vertical: "纵向",
    format: "格式",
    undo: "撤销",
    redo: "重做",
    heading: "标题 2",
    bold: "粗体",
    italic: "斜体",
    strike: "删除线",
    link: "链接",
    bullets: "项目符号",
    documents: "文档",
    search: "搜索文档",
    guide: "使用说明",
    layout: "对齐方式",
    left: "左对齐",
    center: "居中",
    right: "右对齐",
  },
  en: {
    basic: "Basic",
    pressed: "On and off",
    disabled: "Disabled",
    editor: "An editor",
    editorNote: "Tab stops here once; the arrow keys move between the tools.",
    withInput: "Input and link",
    vertical: "Upright",
    format: "Formatting",
    undo: "Undo",
    redo: "Redo",
    heading: "Heading 2",
    bold: "Bold",
    italic: "Italic",
    strike: "Strikethrough",
    link: "Link",
    bullets: "Bulleted list",
    documents: "Documents",
    search: "Search documents",
    guide: "Guide",
    layout: "Alignment",
    left: "Align left",
    center: "Centre",
    right: "Align right",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Toolbar aria-label={t.format}>
      <ToolbarIconButton icon={Undo2} label={t.undo} />
      <ToolbarIconButton icon={Redo2} label={t.redo} />
      <ToolbarSeparator />
      <ToolbarButton>{t.heading}</ToolbarButton>
    </Toolbar>
  );
}

function Pressed() {
  const t = useTexts(texts);
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar aria-label={t.format}>
      <ToolbarIconButton
        icon={Bold}
        label={t.bold}
        pressed={bold}
        onClick={() => setBold(!bold)}
      />
      <ToolbarIconButton
        icon={Italic}
        label={t.italic}
        pressed={italic}
        onClick={() => setItalic(!italic)}
      />
    </Toolbar>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Toolbar aria-label={t.format}>
      <ToolbarIconButton icon={Undo2} label={t.undo} />
      <ToolbarIconButton icon={Redo2} label={t.redo} disabled />
    </Toolbar>
  );
}

function WithInput() {
  const t = useTexts(texts);
  return (
    <Toolbar aria-label={t.documents} style={{ width: 420 }}>
      <span
        style={{
          display: "flex",
          marginInline: "var(--space-4) var(--space-2)",
          color: "var(--color-text-3)",
        }}
      >
        <Icon icon={Search} />
      </span>
      <ToolbarInput aria-label={t.search} placeholder={t.search} />
      <ToolbarSeparator />
      <ToolbarLink href="#toolbar">{t.guide}</ToolbarLink>
    </Toolbar>
  );
}

function Upright() {
  const t = useTexts(texts);
  const [alignment, setAlignment] = useState("left");
  return (
    <Toolbar aria-label={t.layout} orientation="vertical">
      <ToolbarIconButton
        icon={AlignLeft}
        label={t.left}
        pressed={alignment === "left"}
        onClick={() => setAlignment("left")}
      />
      <ToolbarIconButton
        icon={AlignCenter}
        label={t.center}
        pressed={alignment === "center"}
        onClick={() => setAlignment("center")}
      />
      <ToolbarIconButton
        icon={AlignRight}
        label={t.right}
        pressed={alignment === "right"}
        onClick={() => setAlignment("right")}
      />
      <ToolbarSeparator />
      <ToolbarIconButton icon={Link} label={t.link} />
    </Toolbar>
  );
}

function Editor() {
  const t = useTexts(texts);
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [struck, setStruck] = useState(false);
  return (
    <Toolbar aria-label={t.format}>
      <ToolbarGroup>
        <ToolbarIconButton icon={Undo2} label={t.undo} />
        <ToolbarIconButton icon={Redo2} label={t.redo} disabled />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton trailing={<Icon icon={ChevronDown} />}>
        {t.heading}
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton
          icon={Bold}
          label={t.bold}
          pressed={bold}
          onClick={() => setBold(!bold)}
        />
        <ToolbarIconButton
          icon={Italic}
          label={t.italic}
          pressed={italic}
          onClick={() => setItalic(!italic)}
        />
        <ToolbarIconButton
          icon={Strikethrough}
          label={t.strike}
          pressed={struck}
          onClick={() => setStruck(!struck)}
        />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton icon={Link} label={t.link} />
        <ToolbarIconButton icon={ListIcon} label={t.bullets} />
      </ToolbarGroup>
    </Toolbar>
  );
}

export default function ToolbarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.pressed} of={Pressed} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.withInput} of={WithInput} />
      <Example title={t.vertical} of={Upright} />
      <Example title={t.editor} note={t.editorNote} of={Editor} />
    </Examples>
  );
}
