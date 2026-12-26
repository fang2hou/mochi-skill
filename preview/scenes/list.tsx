import { FileText, MousePointer2 } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./list.css";

const texts = defineTexts({
  ja: [
    ["来期の事業計画", "佐藤さんが今朝更新"],
    ["オフィス移転の進め方", "昨日"],
    ["研修の資料", "12月5日"],
    ["席替えの案", "12月1日"],
  ],
  zh: [
    ["明年的工作计划", "晓雯今早更新"],
    ["办公室搬迁安排", "昨天"],
    ["新人培训资料", "12 月 5 日"],
    ["座位调整方案", "12 月 1 日"],
  ],
  en: [
    ["Plans for next year", "Emma, this morning"],
    ["The office move", "Yesterday"],
    ["Training handouts", "5 December"],
    ["New seating plan", "1 December"],
  ],
});

export default function ListScene() {
  const rows = useTexts(texts);
  const beat = useBeats(1000);
  const at = beat === 1 ? 1 : 0;
  return (
    <Scene name="list" beat={beat} ground="desk">
      <List className="pv-documents" arrow>
        {rows.map(([title, note], index) => (
          <ListItem key={title}>
            <ListRow data-lit={index === at ? "" : undefined}>
              <Icon icon={FileText} size={24} />
              <ListText title={title} description={note} />
            </ListRow>
          </ListItem>
        ))}
        <MousePointer2 className="pv-scene__pointer" size={24} />
      </List>
    </Scene>
  );
}
