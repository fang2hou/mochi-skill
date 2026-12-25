import { ChevronsUpDown } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../registry/ui/collapsible";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = {
  title: { ja: "折りたたみ", zh: "折叠", en: "Collapsible" },
  group: "layout",
  order: 5,
};

const texts = defineTexts({
  ja: {
    groups: "見出しで開く",
    groupsNote: "矢印が回り、中身が広がりながら現れます。",
    own: "自分のボタンで開く",
    ownNote:
      "どのボタンでも開くきっかけにできます。framed を付けた箱は、開閉中も角の形が変わりません。",
    list: "確認リスト",
    contract: "契約について",
    c1: "開始日の確認",
    c2: "支払い条件",
    c3: "解約時の取り扱い",
    running: "運用について",
    r1: "問い合わせ窓口",
    r2: "障害時の連絡手段",
    other: "その他",
    nothing: "項目はありません",
    count: (count: number) => `${count}件`,
    history: "変更履歴",
    historyText:
      "12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。",
  },
  zh: {
    groups: "分组标题",
    groupsNote: "箭头转动，内容展开并淡入。",
    own: "自己的按钮",
    ownNote: "可以换成任意按钮。加上 framed 的方框在展开和收起时圆角始终不变。",
    list: "确认清单",
    contract: "关于合同",
    c1: "确认开始日期",
    c2: "付款条件",
    c3: "解约时的处理",
    running: "关于运营",
    r1: "咨询窗口",
    r2: "故障时的联系方式",
    other: "其他",
    nothing: "没有内容",
    count: (count: number) => `${count} 项`,
    history: "更改历史",
    historyText:
      "12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。",
  },
  en: {
    groups: "Opened by a heading",
    groupsNote: "The arrow turns, and the content opens and fades in.",
    own: "Opened by your own button",
    ownNote:
      "Any button can open it. A framed box keeps its corners while it opens and closes.",
    list: "Checklist",
    contract: "The contract",
    c1: "Confirm the start date",
    c2: "Terms of payment",
    c3: "What happens on cancellation",
    running: "Day to day",
    r1: "Who to contact",
    r2: "How to report an outage",
    other: "Other",
    nothing: "Nothing here",
    count: (count: number) => String(count),
    history: "History",
    historyText:
      "Maya changed the start date on 17 December. Owen added the terms of payment on 15 December.",
  },
});

export default function CollapsibleDemo() {
  const t = useTexts(texts);
  const groups = [
    [t.contract, [t.c1, t.c2, t.c3]],
    [t.running, [t.r1, t.r2]],
  ] as const;
  return (
    <>
      <DemoSection title={t.groups} note={t.groupsNote}>
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 420px)" }}>
            <CardHeader>
              <CardTitle>{t.list}</CardTitle>
            </CardHeader>
            {groups.map(([group, items], index) => (
              <Collapsible key={group} defaultOpen={index === 0}>
                <CollapsibleTrigger trailing={t.count(items.length)}>
                  {group}
                </CollapsibleTrigger>
                <CollapsiblePanel>
                  <List size="compact">
                    {items.map((item) => (
                      <ListItem key={item}>
                        <ListRow>
                          <ListText title={item} />
                        </ListRow>
                      </ListItem>
                    ))}
                  </List>
                </CollapsiblePanel>
              </Collapsible>
            ))}
            <Collapsible disabled>
              <CollapsibleTrigger trailing={t.count(0)}>
                {t.other}
              </CollapsibleTrigger>
              <CollapsiblePanel>{t.nothing}</CollapsiblePanel>
            </Collapsible>
          </Card>
        </div>
      </DemoSection>
      <DemoSection title={t.own} props={["render", "framed"]} note={t.ownNote}>
        <Collapsible style={{ width: "min(100%, 420px)" }}>
          <CollapsibleTrigger
            render={
              <Button
                tone="ghost"
                size="small"
                trailing={<Icon icon={ChevronsUpDown} />}
              />
            }
          >
            {t.history}
          </CollapsibleTrigger>
          <CollapsiblePanel framed>{t.historyText}</CollapsiblePanel>
        </Collapsible>
      </DemoSection>
    </>
  );
}
