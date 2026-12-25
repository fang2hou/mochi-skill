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
import { type DemoMeta, DemoSection } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = { title: "折叠", group: "布局", order: 5 };

const groups = [
  ["契約について", ["開始日の確認", "支払い条件", "解約時の取り扱い"]],
  ["運用について", ["問い合わせ窓口", "障害時の連絡手段"]],
] as const;

export default function CollapsibleDemo() {
  return (
    <>
      <DemoSection title="分组标题" note="箭头转动，内容展开并淡入">
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 420px)" }}>
            <CardHeader>
              <CardTitle>確認リスト</CardTitle>
            </CardHeader>
            {groups.map(([group, items], index) => (
              <Collapsible key={group} defaultOpen={index === 0}>
                <CollapsibleTrigger trailing={`${items.length}件`}>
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
              <CollapsibleTrigger trailing="0件">その他</CollapsibleTrigger>
              <CollapsiblePanel>項目はありません</CollapsiblePanel>
            </Collapsible>
          </Card>
        </div>
      </DemoSection>
      <DemoSection title="自己的按钮" note="render 换成任意按钮">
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
            変更履歴
          </CollapsibleTrigger>
          <CollapsiblePanel>
            12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。
          </CollapsiblePanel>
        </Collapsible>
      </DemoSection>
    </>
  );
}
