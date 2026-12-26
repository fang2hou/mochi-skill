import { Avatar } from "../../registry/ui/avatar";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../../registry/ui/tabs";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./tabs.css";

const texts = defineTexts({
  ja: {
    label: "打ち合わせ",
    plan: "予定",
    people: "参加者",
    items: [
      ["10:00", "開会"],
      ["10:15", "新商品"],
      ["11:00", "質問"],
    ],
    names: ["佐藤", "高橋", "中村"],
  },
  zh: {
    label: "会议",
    plan: "议程",
    people: "名单",
    items: [
      ["10:00", "开场"],
      ["10:15", "看新样品"],
      ["11:00", "提问"],
    ],
    names: ["晓雯", "陈宇", "思远"],
  },
  en: {
    label: "Meeting",
    plan: "Plan",
    people: "Team",
    items: [
      ["10:00", "Welcome"],
      ["10:15", "Samples"],
      ["11:00", "Q & A"],
    ],
    names: ["EF", "OC", "SW"],
  },
});

export default function TabsScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="tabs" beat={beat} ground="sunken">
      <div className="pv-folder">
        <Tabs value={beat === 1 ? "people" : "plan"}>
          <TabsList label={t.label} fill>
            <TabsTab value="plan">{t.plan}</TabsTab>
            <TabsTab value="people">{t.people}</TabsTab>
          </TabsList>
          <TabsPanel value="plan">
            <dl className="pv-folder__plan">
              {t.items.map(([time, what]) => (
                <div key={time}>
                  <dt className="ui-tabular">{time}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </TabsPanel>
          <TabsPanel value="people">
            <div className="pv-folder__people">
              {t.names.map((name) => (
                <Avatar key={name} size="large">
                  {name}
                </Avatar>
              ))}
            </div>
          </TabsPanel>
        </Tabs>
      </div>
    </Scene>
  );
}
