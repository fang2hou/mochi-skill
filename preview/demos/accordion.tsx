import { CreditCard, Shield, UsersRound } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../../registry/ui/accordion";
import { Badge } from "../../registry/ui/badge";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "アコーディオン", zh: "手风琴", en: "Accordion" },
  group: "layout",
  order: 6,
};

const texts = defineTexts({
  ja: {
    surfaces: "基本",
    disabled: "無効",
    scene: "設定の一覧",
    surfacesNote: "開くのは一度に一つで、開いても角の形は変わりません。",
    linesNote:
      "カードの中に置く形です。multiple={false} にすると、開くのは一つだけになります。",
    lines: "線で区切る",
    q1: "招待したメンバーは何ができますか",
    a1: "共有された文書の閲覧とコメントができます。編集を許可するには、メンバーの一覧で権限を変更してください。",
    q2: "支払い方法を変更できますか",
    a2: "いつでも変更できます。変更後の支払い方法は、次回の請求から適用されます。",
    q3: "退会するとデータはどうなりますか",
    a3: "退会から30日間は復元できます。それを過ぎると、すべてのデータを削除します。",
    reissue: "請求書の再発行",
    soon: "準備中です。",
    workspace: "ワークスペースの設定",
    twelve: "12名",
    members: "メンバー",
    membersText: "管理者2名、編集者6名、閲覧者4名が参加しています。",
    payment: "お支払い",
    paymentText: "次回の請求は1月1日です。領収書は請求の翌日に届きます。",
    check: "要確認",
    security: "セキュリティ",
    securityText: "二段階認証を設定していないメンバーが3名います。",
  },
  zh: {
    surfaces: "基本用法",
    disabled: "禁用",
    scene: "设置列表",
    surfacesNote: "一次只展开一项，展开时圆角保持不变。",
    linesNote: "用于卡片内部。设为 multiple={false} 时只展开一项。",
    lines: "分隔线",
    q1: "受邀成员可以做什么",
    a1: "可以查看共享文档并发表评论。如需允许编辑，请在成员列表中更改权限。",
    q2: "可以更改付款方式吗",
    a2: "随时可以更改，新的付款方式从下次账单开始生效。",
    q3: "注销后数据会怎样",
    a3: "注销后 30 天内可以恢复，之后会删除所有数据。",
    reissue: "重新开具账单",
    soon: "即将提供。",
    workspace: "工作区设置",
    twelve: "12 人",
    members: "成员",
    membersText: "共有 2 名管理员、6 名编辑者、4 名查看者。",
    payment: "付款",
    paymentText: "下次账单日是 1 月 1 日，收据会在次日送达。",
    check: "待确认",
    security: "安全",
    securityText: "有 3 名成员还没有设置两步验证。",
  },
  en: {
    surfaces: "Basic",
    disabled: "Disabled",
    scene: "A list of settings",
    surfacesNote:
      "Only one is open at a time, and the corners hold as it opens.",
    linesNote:
      "For the inside of a card. With multiple={false}, only one stays open.",
    lines: "With lines",
    q1: "What can invited members do",
    a1: "They can read shared documents and comment on them. To let them edit, change their role in the list of members.",
    q2: "Can I change how I pay",
    a2: "At any time. The new method applies from the next bill.",
    q3: "What happens to my data if I leave",
    a3: "You can restore it for 30 days. After that, everything is deleted.",
    reissue: "Reissuing an invoice",
    soon: "Coming soon.",
    workspace: "Workspace settings",
    twelve: "12 people",
    members: "Members",
    membersText: "Two admins, six editors and four viewers.",
    payment: "Payment",
    paymentText:
      "The next bill is on 1 January. The receipt arrives a day later.",
    check: "To check",
    security: "Security",
    securityText: "Three members have not set up two-step sign-in.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Accordion defaultValue={["invite"]} style={{ width: 560 }}>
      <AccordionItem value="invite">
        <AccordionTrigger>{t.q1}</AccordionTrigger>
        <AccordionPanel>{t.a1}</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger>{t.q2}</AccordionTrigger>
        <AccordionPanel>{t.a2}</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="leave">
        <AccordionTrigger>{t.q3}</AccordionTrigger>
        <AccordionPanel>{t.a3}</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

function Lines() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 560 }}>
      <Accordion variant="lines">
        <AccordionItem value="invite">
          <AccordionTrigger>{t.q1}</AccordionTrigger>
          <AccordionPanel>{t.a1}</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger>{t.q2}</AccordionTrigger>
          <AccordionPanel>{t.a2}</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="leave">
          <AccordionTrigger>{t.q3}</AccordionTrigger>
          <AccordionPanel>{t.a3}</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Accordion style={{ width: 560 }}>
      <AccordionItem value="invoice" disabled>
        <AccordionTrigger>{t.reissue}</AccordionTrigger>
        <AccordionPanel>{t.soon}</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

function Settings() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 560 }}>
      <CardHeader>
        <CardTitle>{t.workspace}</CardTitle>
      </CardHeader>
      <Accordion variant="lines">
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={UsersRound} />}
            trailing={<Badge>{t.twelve}</Badge>}
          >
            {t.members}
          </AccordionTrigger>
          <AccordionPanel>{t.membersText}</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger leading={<Icon icon={CreditCard} />}>
            {t.payment}
          </AccordionTrigger>
          <AccordionPanel>{t.paymentText}</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionTrigger
            leading={<Icon icon={Shield} />}
            trailing={<Badge tone="warning">{t.check}</Badge>}
          >
            {t.security}
          </AccordionTrigger>
          <AccordionPanel>{t.securityText}</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}

export default function AccordionDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.surfaces} note={t.surfacesNote} of={Basic} />
      <Example title={t.lines} note={t.linesNote} ground="desk" of={Lines} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} ground="desk" of={Settings} />
    </Examples>
  );
}
