import { FileText } from "lucide-react";
import { Facts, Tallies } from "../../registry/ui/facts";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { Separator } from "../../registry/ui/separator";
import { Surface } from "../../registry/ui/surface";
import {
  DemoCompare,
  DemoDo,
  DemoDont,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
  type DemoMeta,
} from "../src/demo";
import "./facts.css";

export const meta: DemoMeta = {
  title: { ja: "並ぶ情報", zh: "并列信息", en: "Facts" },
  group: "display",
  order: 12,
};

const texts = defineTexts({
  ja: {
    kinds: "二つの並べ方",
    kindsNote: "点や縦棒は使わず、間隔と文字の太さだけで分けます。",
    person: "佐藤 美咲",
    team: "企画部",
    place: "東京",
    meetings: "会議",
    hours: "時間",
    tasks: "宿題",
    compare: "区切りは間隔で",
    spaced: "間隔と太さで、どこまでが一つかわかります。",
    barred: "情報よりも先に、区切りの線が目に入ります。",
    scene: "最近の文書",
    rows: [
      ["来期の事業計画", "佐藤 美咲", "12月17日", "3ページ"],
      ["顧客アンケートの集計", "鈴木 健太", "12月16日", "12ページ"],
      ["研修資料", "高橋 彩", "12月12日", "28ページ"],
    ],
    documents: "文書",
    comments: "コメント",
    open: "未対応",
  },
  zh: {
    kinds: "两种并列方式",
    kindsNote: "不用圆点或竖线，只靠间距和字重区分。",
    person: "林晓雯",
    team: "策划部",
    place: "上海",
    meetings: "会议",
    hours: "时长",
    tasks: "待办",
    compare: "用间距分隔",
    spaced: "间距和字重已经说明哪里是一项。",
    barred: "分隔线比信息本身更显眼。",
    scene: "最近的文档",
    rows: [
      ["下一季度业务计划", "林晓雯", "12 月 17 日", "3 页"],
      ["客户问卷统计", "陈宇", "12 月 16 日", "12 页"],
      ["培训资料", "赵一帆", "12 月 12 日", "28 页"],
    ],
    documents: "文档",
    comments: "评论",
    open: "待处理",
  },
  en: {
    kinds: "Two kinds",
    kindsNote: "No dots and no bars: space and weight tell them apart.",
    person: "Maya Reed",
    team: "Planning",
    place: "London",
    meetings: "Meetings",
    hours: "Hours",
    tasks: "Follow-ups",
    compare: "Space is the separator",
    spaced: "Space and weight show where one fact ends.",
    barred: "The bars catch the eye before the facts do.",
    scene: "Recent documents",
    rows: [
      ["Business plan for next quarter", "Maya Reed", "17 Dec", "3 pages"],
      ["Results of the customer survey", "Owen Clarke", "16 Dec", "12 pages"],
      ["Training material", "Ines Duarte", "12 Dec", "28 pages"],
    ],
    documents: "Documents",
    comments: "Comments",
    open: "Open",
  },
});

export default function FactsDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection title={t.kinds} note={t.kindsNote}>
        <DemoRow name="Facts">
          <Facts items={[t.person, t.team, t.place]} />
        </DemoRow>
        <DemoRow name="Tallies">
          <Tallies
            items={[
              [t.meetings, 24],
              [t.hours, 18],
              [t.tasks, 5],
            ]}
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.compare}>
        <DemoCompare>
          <DemoDo note={t.spaced}>
            <Facts items={[t.person, t.team, t.place]} />
          </DemoDo>
          <DemoDont note={t.barred}>
            <div className="pv-facts-barred">
              {t.person}
              <Separator orientation="vertical" />
              {t.team}
              <Separator orientation="vertical" />
              {t.place}
            </div>
          </DemoDont>
        </DemoCompare>
      </DemoSection>
      <DemoSection title={t.scene}>
        <Surface className="pv-facts-panel">
          <List>
            {t.rows.map(([title, ...facts]) => (
              <ListItem key={title}>
                <ListRow render={<div />}>
                  <Icon icon={FileText} size={20} />
                  <ListText
                    title={title}
                    description={<Facts items={facts} />}
                  />
                </ListRow>
              </ListItem>
            ))}
          </List>
          <Tallies
            className="pv-facts-foot"
            items={[
              [t.documents, 3],
              [t.comments, 14],
              [t.open, 2],
            ]}
          />
        </Surface>
      </DemoSection>
    </>
  );
}
