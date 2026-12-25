import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { pressClass } from "../../registry/ui/press";
import { SelectionThumb } from "../../registry/ui/selection-thumb";
import { DemoSection, type DemoMeta, defineTexts, useTexts } from "../src/demo";
import "./selection-thumb.css";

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

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const t = useTexts(texts);
  const places = [
    { id: "meetings", name: t.meetings, icon: CalendarDays },
    { id: "knowledge", name: t.knowledge, icon: BookOpen },
    { id: "settings", name: t.settings, icon: Settings },
  ];
  return (
    <nav className="pv-thumb-nav" aria-label={t.switch}>
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={`pv-thumb-nav__item ui-hover-fade ${pressClass}`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room ui-ground-ink" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

export default function SelectionThumbDemo() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("meetings");
  const [optional, setOptional] = useState<string>();
  return (
    <>
      <DemoSection title={t.own} note={t.ownNote}>
        <Navigation place={place} onPlace={setPlace} />
      </DemoSection>
      <DemoSection title={t.across} props={["group"]} note={t.acrossNote}>
        <Navigation
          key={place}
          group="demo-pages"
          place={place}
          onPlace={setPlace}
        />
      </DemoSection>
      <DemoSection title={t.none}>
        <Navigation place={optional} onPlace={setOptional} />
        <Button
          tone="ghost"
          size="small"
          className="pv-thumb-clear"
          onClick={() => setOptional(undefined)}
        >
          {t.clear}
        </Button>
      </DemoSection>
    </>
  );
}
