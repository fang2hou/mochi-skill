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
import { type DemoMeta, DemoSection } from "../src/demo";
import "./toolbar.css";

export const meta: DemoMeta = { title: "工具栏", group: "布局", order: 7 };

const marks = [
  ["太字", Bold],
  ["斜体", Italic],
  ["取り消し線", Strikethrough],
] as const;
const alignments = [
  ["左揃え", AlignLeft],
  ["中央揃え", AlignCenter],
  ["右揃え", AlignRight],
] as const;

export default function ToolbarDemo() {
  const [on, setOn] = useState<ReadonlySet<string>>(new Set(["太字"]));
  const [alignment, setAlignment] = useState<string>("左揃え");
  const toggle = (mark: string) =>
    setOn((now) => {
      const next = new Set(now);
      if (!next.delete(mark)) next.add(mark);
      return next;
    });
  return (
    <>
      <DemoSection title="编辑器" note="Tab 只停一次，方向键在工具之间移动">
        <Toolbar aria-label="書式" className="pv-toolbar-editor">
          <ToolbarGroup>
            <ToolbarIconButton icon={Undo2} label="元に戻す" />
            <ToolbarIconButton icon={Redo2} label="やり直す" disabled />
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarButton trailing={<Icon icon={ChevronDown} />}>
            見出し2
          </ToolbarButton>
          <ToolbarSeparator />
          <ToolbarGroup>
            {marks.map(([label, icon]) => (
              <ToolbarIconButton
                key={label}
                icon={icon}
                label={label}
                pressed={on.has(label)}
                onClick={() => toggle(label)}
              />
            ))}
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup>
            <ToolbarIconButton icon={Link} label="リンク" />
            <ToolbarIconButton icon={ListIcon} label="箇条書き" />
          </ToolbarGroup>
        </Toolbar>
      </DemoSection>
      <DemoSection title="输入框与链接">
        <Toolbar aria-label="文書" className="pv-toolbar-search">
          <Icon icon={Search} className="pv-toolbar-search__icon" />
          <ToolbarInput aria-label="文書を検索" placeholder="文書を検索" />
          <ToolbarSeparator />
          <ToolbarLink href="#toolbar">使い方</ToolbarLink>
        </Toolbar>
      </DemoSection>
      <DemoSection title="纵向">
        <Toolbar aria-label="配置" orientation="vertical">
          {alignments.map(([label, icon]) => (
            <ToolbarIconButton
              key={label}
              icon={icon}
              label={label}
              pressed={alignment === label}
              onClick={() => setAlignment(label)}
            />
          ))}
          <ToolbarSeparator />
          <ToolbarIconButton icon={Link} label="リンク" />
        </Toolbar>
      </DemoSection>
    </>
  );
}
