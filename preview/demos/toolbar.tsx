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
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./toolbar.css";

export const meta: DemoMeta = {
  title: { ja: "ツールバー", zh: "工具栏", en: "Toolbar" },
  group: "layout",
  order: 7,
};

const texts = defineTexts({
  ja: {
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

export default function ToolbarDemo() {
  const t = useTexts(texts);
  const marks = [
    ["bold", t.bold, Bold],
    ["italic", t.italic, Italic],
    ["strike", t.strike, Strikethrough],
  ] as const;
  const alignments = [
    ["left", t.left, AlignLeft],
    ["center", t.center, AlignCenter],
    ["right", t.right, AlignRight],
  ] as const;
  const [on, setOn] = useState<ReadonlySet<string>>(new Set(["bold"]));
  const [alignment, setAlignment] = useState("left");
  const toggle = (mark: string) =>
    setOn((now) => {
      const next = new Set(now);
      if (!next.delete(mark)) next.add(mark);
      return next;
    });
  return (
    <>
      <DemoSection title={t.editor} note={t.editorNote}>
        <Toolbar aria-label={t.format} className="pv-toolbar-editor">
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
            {marks.map(([id, label, icon]) => (
              <ToolbarIconButton
                key={id}
                icon={icon}
                label={label}
                pressed={on.has(id)}
                onClick={() => toggle(id)}
              />
            ))}
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup>
            <ToolbarIconButton icon={Link} label={t.link} />
            <ToolbarIconButton icon={ListIcon} label={t.bullets} />
          </ToolbarGroup>
        </Toolbar>
      </DemoSection>
      <DemoSection title={t.withInput}>
        <Toolbar aria-label={t.documents} className="pv-toolbar-search">
          <Icon icon={Search} className="pv-toolbar-search__icon" />
          <ToolbarInput aria-label={t.search} placeholder={t.search} />
          <ToolbarSeparator />
          <ToolbarLink href="#toolbar">{t.guide}</ToolbarLink>
        </Toolbar>
      </DemoSection>
      <DemoSection title={t.vertical} props={["orientation"]}>
        <Toolbar aria-label={t.layout} orientation="vertical">
          {alignments.map(([id, label, icon]) => (
            <ToolbarIconButton
              key={id}
              icon={icon}
              label={label}
              pressed={alignment === id}
              onClick={() => setAlignment(id)}
            />
          ))}
          <ToolbarSeparator />
          <ToolbarIconButton icon={Link} label={t.link} />
        </Toolbar>
      </DemoSection>
    </>
  );
}
