import { CreditCard, Shield, Users } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../../registry/ui/accordion";
import { Badge } from "../../registry/ui/badge";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = { title: "手风琴", group: "布局", order: 6 };

const questions = [
  [
    "招待したメンバーは何ができますか",
    "共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。",
  ],
  [
    "支払い方法を変更できますか",
    "いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。",
  ],
  [
    "退会するとデータはどうなりますか",
    "退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。",
  ],
] as const;

export default function AccordionDemo() {
  return (
    <>
      <DemoSection
        title="表面"
        note="surfaces：展开时圆角保持不变；一次只展开一项"
      >
        <Accordion
          defaultValue={[questions[0][0]]}
          style={{ width: "min(100%, 560px)" }}
        >
          {questions.map(([question, answer]) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionPanel>{answer}</AccordionPanel>
            </AccordionItem>
          ))}
          <AccordionItem value="closed" disabled>
            <AccordionTrigger>請求書の再発行（準備中）</AccordionTrigger>
            <AccordionPanel>準備中です。</AccordionPanel>
          </AccordionItem>
        </Accordion>
      </DemoSection>
      <DemoSection title="分隔线" note="lines：放在卡片里；multiple 可同时展开">
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 560px)" }}>
            <CardHeader>
              <CardTitle>ワークスペースの設定</CardTitle>
            </CardHeader>
            <Accordion variant="lines" multiple>
              <AccordionItem value="members">
                <AccordionTrigger
                  leading={<Icon icon={Users} />}
                  trailing={<Badge>12名</Badge>}
                >
                  メンバー
                </AccordionTrigger>
                <AccordionPanel>
                  管理者2名、編集者6名、閲覧者4名が参加しています。
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="payment">
                <AccordionTrigger leading={<Icon icon={CreditCard} />}>
                  お支払い
                </AccordionTrigger>
                <AccordionPanel>
                  次回の請求は1月1日です。領収書は請求の翌日に届きます。
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="security">
                <AccordionTrigger
                  leading={<Icon icon={Shield} />}
                  trailing={<Badge tone="warning">要確認</Badge>}
                >
                  セキュリティ
                </AccordionTrigger>
                <AccordionPanel>
                  二段階認証を設定していないメンバーが3名います。
                </AccordionPanel>
              </AccordionItem>
            </Accordion>
          </Card>
        </div>
      </DemoSection>
    </>
  );
}
