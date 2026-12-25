import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { SelectionThumb } from "../../registry/ui/selection-thumb";
import { DemoSection, type DemoMeta } from "../src/demo";
import "./selection-thumb.css";

export const meta: DemoMeta = { title: "滑动底色", group: "动效", order: 20 };

const places = [
  { id: "meetings", name: "会議", icon: CalendarDays },
  { id: "knowledge", name: "ナレッジ", icon: BookOpen },
  { id: "settings", name: "設定", icon: Settings },
];

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  return (
    <nav className="pv-thumb-nav" aria-label="画面の切り替え">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className="pv-thumb-nav__item ui-hover-fade"
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          {name}
        </button>
      ))}
    </nav>
  );
}

export default function SelectionThumbDemo() {
  const [place, setPlace] = useState("meetings");
  const [optional, setOptional] = useState<string>();
  return (
    <>
      <DemoSection
        title="自己的一排按钮"
        note="选中的一项带 data-selected，底色自己找到它"
      >
        <Navigation place={place} onPlace={setPlace} />
      </DemoSection>
      <DemoSection
        title="跨页面"
        note="每个页面各有一排，同名的 group 把底色接过去"
      >
        <Navigation
          key={place}
          group="demo-pages"
          place={place}
          onPlace={setPlace}
        />
      </DemoSection>
      <DemoSection title="可以什么都不选">
        <Navigation place={optional} onPlace={setOptional} />
        <Button
          tone="ghost"
          size="small"
          className="pv-thumb-clear"
          onClick={() => setOptional(undefined)}
        >
          選択を外す
        </Button>
      </DemoSection>
    </>
  );
}
