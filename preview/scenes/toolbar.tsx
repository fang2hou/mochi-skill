import {
  Bold,
  Italic,
  Link2,
  List,
  Strikethrough,
  Underline,
} from "lucide-react";
import {
  Toolbar,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarSeparator,
} from "../../registry/ui/toolbar";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./toolbar.css";

const texts = defineTexts({
  ja: {
    bar: "書式",
    bold: "太字",
    italic: "斜体",
    underline: "下線",
    strike: "取り消し線",
    list: "リスト",
    link: "リンク",
  },
  zh: {
    bar: "格式",
    bold: "加粗",
    italic: "斜体",
    underline: "下划线",
    strike: "删除线",
    list: "列表",
    link: "链接",
  },
  en: {
    bar: "Format",
    bold: "Bold",
    italic: "Italic",
    underline: "Underline",
    strike: "Strikethrough",
    list: "List",
    link: "Link",
  },
});

export default function ToolbarScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 1000);
  return (
    <Scene name="toolbar" beat={beat} ground="gold">
      <Toolbar aria-label={t.bar} className="pv-format">
        <ToolbarGroup>
          <ToolbarIconButton icon={Bold} label={t.bold} pressed />
          <ToolbarIconButton
            icon={Italic}
            label={t.italic}
            pressed={beat === 2}
            data-held={beat === 1 ? "" : undefined}
          />
          <ToolbarIconButton icon={Underline} label={t.underline} />
          <ToolbarIconButton icon={Strikethrough} label={t.strike} />
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup>
          <ToolbarIconButton icon={List} label={t.list} />
          <ToolbarIconButton icon={Link2} label={t.link} />
        </ToolbarGroup>
      </Toolbar>
    </Scene>
  );
}
