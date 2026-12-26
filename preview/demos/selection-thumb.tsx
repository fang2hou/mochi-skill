import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { pressClass } from "../../registry/ui/press";
import { SelectionThumb } from "../../registry/ui/selection-thumb";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "選択の背景", zh: "滑动底色", en: "Selection thumb" },
  group: "motion",
  order: 20,
};

const texts = defineTexts({
  ja: {
    own: "自分で作ったボタンの列",
    ownNote:
      "選ばれたものに data-selected を付けると、背景が自分で見つけて滑ります。",
    across: "画面をまたぐ",
    acrossNote:
      "画面ごとに別の列があっても、同じ名前の group どうしで背景を引き継ぎます。",
    none: "何も選ばない",
    switch: "画面の切り替え",
    meetings: "会議",
    knowledge: "ナレッジ",
    settings: "設定",
    clear: "選択を外す",
  },
  zh: {
    own: "自己的一排按钮",
    ownNote: "给选中的一项加上 data-selected，底色会自己找到它。",
    across: "跨页面",
    acrossNote: "每个页面各有一排，同名的 group 会把底色接过去。",
    none: "可以什么都不选",
    switch: "切换页面",
    meetings: "会议",
    knowledge: "知识库",
    settings: "设置",
    clear: "取消选择",
  },
  en: {
    own: "A row of your own buttons",
    ownNote:
      "Give the chosen one data-selected and the ground finds it by itself.",
    across: "Across pages",
    acrossNote:
      "Each page has its own row; those with the same group hand the ground over.",
    none: "Nothing chosen",
    switch: "Switch the page",
    meetings: "Meetings",
    knowledge: "Knowledge",
    settings: "Settings",
    clear: "Clear the choice",
  },
});

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`ui-hover-fade ${pressClass}`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

function OwnRow() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("meetings");
  return (
    <nav className="ui-holder" style={track} aria-label={t.switch}>
      <SelectionThumb />
      <Item
        icon={Calendar}
        name={t.meetings}
        selected={place === "meetings"}
        onSelect={() => setPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name={t.knowledge}
        selected={place === "knowledge"}
        onSelect={() => setPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name={t.settings}
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}

function Screen({
  place,
  onPlace,
}: {
  readonly place: string;
  readonly onPlace: (place: string) => void;
}) {
  const t = useTexts(texts);
  return (
    <nav className="ui-holder" style={track} aria-label={t.switch}>
      <SelectionThumb group="pages" />
      <Item
        icon={Calendar}
        name={t.meetings}
        selected={place === "meetings"}
        onSelect={() => onPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name={t.knowledge}
        selected={place === "knowledge"}
        onSelect={() => onPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name={t.settings}
        selected={place === "settings"}
        onSelect={() => onPlace("settings")}
      />
    </nav>
  );
}

function AcrossPages() {
  const [place, setPlace] = useState("meetings");
  // Every screen has a row of its own, so a new key stands for going to another one.
  return <Screen key={place} place={place} onPlace={setPlace} />;
}

function NothingChosen() {
  const t = useTexts(texts);
  const [place, setPlace] = useState<string>();
  return (
    <div
      style={{ display: "grid", justifyItems: "start", gap: "var(--space-5)" }}
    >
      <nav className="ui-holder" style={track} aria-label={t.switch}>
        <SelectionThumb />
        <Item
          icon={Calendar}
          name={t.meetings}
          selected={place === "meetings"}
          onSelect={() => setPlace("meetings")}
        />
        <Item
          icon={BookOpen}
          name={t.knowledge}
          selected={place === "knowledge"}
          onSelect={() => setPlace("knowledge")}
        />
        <Item
          icon={Settings}
          name={t.settings}
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        {t.clear}
      </Button>
    </div>
  );
}

export default function SelectionThumbDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.own} note={t.ownNote} of={OwnRow} />
      <Example title={t.across} note={t.acrossNote} of={AcrossPages} />
      <Example title={t.none} of={NothingChosen} />
    </Examples>
  );
}
