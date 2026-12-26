import { Check, Pencil, Plus } from "lucide-react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListCell,
  ListItem,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "カード", zh: "卡片", en: "Card" },
  group: "layout",
  order: 2,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    actions: "見出しに操作",
    footer: "下の操作",
    accent: "次の一手を示す",
    danger: "問題を知らせる",
    sizes: "サイズ",
    sizesNote: "large は余白と見出しが一回り大きくなります。",
    minutesTitle: "議事録",
    shared: "共有中",
    updated: "12月17日に更新",
    rename: "名前を編集",
    minutesText: "決定事項3件と宿題5件をまとめました。参加者は編集できます。",
    notices: "通知の設定",
    noticesText: "受け取る内容はいつでも変更できます",
    digest: "毎朝9時に、その日の予定と期限の近い宿題をまとめてお知らせします。",
    later: "あとで",
    accept: "受け取る",
    nextQuestion: "次に聞くこと",
    skip: "スキップ",
    checked: "確認済み",
    question: "契約の開始日はいつを想定されていますか。",
    open: "未対応の確認",
    mismatch: "見積もりの有効期限が、先方の回答と食い違っています。",
    scene: "議題の一覧",
    sceneNote:
      "見出しは動かず、一覧だけがカードの中でスクロールします。スクロールバーはカードの余白に収まります。",
    agendaTitle: "議題",
    addItem: "議題を追加",
    count: (count: number) => `${count}件`,
    minutes: (count: number) => `${count}分`,
    i1: "前回の宿題の確認",
    i2: "導入スケジュールのすり合わせ",
    i3: "費用と契約形態",
    i4: "運用体制と問い合わせ窓口",
    i5: "セキュリティ要件の回答",
    i6: "次回の日程",
    sato: "佐藤",
    suzuki: "鈴木",
    tanaka: "田中",
    takahashi: "高橋",
    ito: "伊藤",
  },
  zh: {
    basic: "基本用法",
    actions: "标题旁的操作",
    footer: "底部操作",
    accent: "提示下一步",
    danger: "指出问题",
    sizes: "尺寸",
    sizesNote: "large 的内边距和标题都大一号。",
    minutesTitle: "会议纪要",
    shared: "已共享",
    updated: "12 月 17 日更新",
    rename: "编辑名称",
    minutesText: "汇总了 3 项决定和 5 项待办，参会人可以编辑。",
    notices: "通知设置",
    noticesText: "接收内容随时可以更改",
    digest: "每天早上 9 点，汇总当天日程和临近截止的待办通知你。",
    later: "以后再说",
    accept: "接收",
    nextQuestion: "接下来要问",
    skip: "跳过",
    checked: "已确认",
    question: "您希望合同从哪天开始？",
    open: "待处理的确认",
    mismatch: "报价的有效期与对方的答复不一致。",
    scene: "议题列表",
    sceneNote: "标题留在原处，只有列表在卡片里滚动，滚动条落在卡片的内边距里。",
    agendaTitle: "议题",
    addItem: "添加议题",
    count: (count: number) => `${count} 项`,
    minutes: (count: number) => `${count} 分钟`,
    i1: "确认上次的待办",
    i2: "对齐上线日程",
    i3: "费用与合同形式",
    i4: "运营分工与咨询窗口",
    i5: "答复安全要求",
    i6: "下次会议的日期",
    sato: "林晓雯",
    suzuki: "陈宇",
    tanaka: "王思远",
    takahashi: "赵一帆",
    ito: "周可欣",
  },
  en: {
    basic: "Basic",
    actions: "Actions in the header",
    footer: "Actions at the foot",
    accent: "The next step",
    danger: "Something wrong",
    sizes: "Sizes",
    sizesNote: "The large one has more padding and a larger title.",
    minutesTitle: "Minutes",
    shared: "Shared",
    updated: "Updated 17 December",
    rename: "Rename",
    minutesText:
      "Three decisions and five follow-ups. Everyone who attended can edit.",
    notices: "Notifications",
    noticesText: "Change what you receive at any time",
    digest:
      "Every morning at nine, the day’s meetings and whatever is due soon.",
    later: "Later",
    accept: "Turn on",
    nextQuestion: "Ask next",
    skip: "Skip",
    checked: "Asked",
    question: "When would you like the contract to start?",
    open: "Still open",
    mismatch: "The quote expires on another day than the customer wrote.",
    scene: "An agenda",
    sceneNote:
      "The title stays while the list scrolls in the card, with the scrollbar in the card’s padding.",
    agendaTitle: "Agenda",
    addItem: "Add an item",
    count: (count: number) => `${count} items`,
    minutes: (count: number) => `${count} min`,
    i1: "Follow-ups from last time",
    i2: "Agree on the launch schedule",
    i3: "Cost and type of contract",
    i4: "Support and who to contact",
    i5: "Answers on security",
    i6: "Date of the next meeting",
    sato: "Maya",
    suzuki: "Owen",
    tanaka: "Theo",
    takahashi: "Ines",
    ito: "Ruth",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>{t.minutesTitle}</CardTitle>
        <CardDescription>{t.updated}</CardDescription>
      </CardHeader>
      {t.minutesText}
    </Card>
  );
}

function HeaderActions() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle trailing={<Badge tone="success">{t.shared}</Badge>}>
          {t.minutesTitle}
        </CardTitle>
        <CardDescription>{t.updated}</CardDescription>
        <CardActions>
          <IconButton label={t.rename} tone="plain" size="small">
            <Icon icon={Pencil} />
          </IconButton>
        </CardActions>
      </CardHeader>
      {t.minutesText}
    </Card>
  );
}

function WithFooter() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>{t.notices}</CardTitle>
        <CardDescription>{t.noticesText}</CardDescription>
      </CardHeader>
      {t.digest}
      <CardFooter>
        <Button tone="ghost">{t.later}</Button>
        <Button tone="primary">{t.accept}</Button>
      </CardFooter>
    </Card>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <Card size="regular">
        <CardHeader>
          <CardTitle>{t.notices}</CardTitle>
          <CardDescription>{t.noticesText}</CardDescription>
        </CardHeader>
        {t.digest}
      </Card>
      <Card size="large">
        <CardHeader>
          <CardTitle>{t.notices}</CardTitle>
          <CardDescription>{t.noticesText}</CardDescription>
        </CardHeader>
        {t.digest}
      </Card>
    </Variants>
  );
}

function Accent() {
  const t = useTexts(texts);
  return (
    <Card tone="accent" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{t.nextQuestion}</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            {t.skip}
          </Button>
          <Button tone="primary" size="small" leading={<Icon icon={Check} />}>
            {t.checked}
          </Button>
        </CardActions>
      </CardHeader>
      {t.question}
    </Card>
  );
}

function Danger() {
  const t = useTexts(texts);
  return (
    <Card tone="danger" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{t.open}</CardTitle>
      </CardHeader>
      {t.mismatch}
    </Card>
  );
}

function Agenda() {
  const t = useTexts(texts);
  const agenda = [
    { title: t.i1, person: t.sato, length: 10 },
    { title: t.i2, person: t.suzuki, length: 20 },
    { title: t.i3, person: t.tanaka, length: 15 },
    { title: t.i4, person: t.takahashi, length: 15 },
    { title: t.i5, person: t.ito, length: 10 },
    { title: t.i6, person: t.sato, length: 5 },
  ];
  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        width: 460,
        height: 340,
      }}
    >
      <CardHeader>
        <CardTitle
          trailing={
            <Badge className="ui-tabular">{t.count(agenda.length)}</Badge>
          }
        >
          {t.agendaTitle}
        </CardTitle>
        <CardActions>
          <Button tone="secondary" size="small" leading={<Icon icon={Plus} />}>
            {t.addItem}
          </Button>
        </CardActions>
      </CardHeader>
      <ScrollArea>
        <List size="compact" columns="minmax(0, 1fr) 64px 56px">
          {agenda.map(({ title, person, length }) => (
            <ListItem key={title}>
              <ListRow>
                <ListText title={title} />
                <ListCell>{person}</ListCell>
                <ListCell className="ui-tabular">{t.minutes(length)}</ListCell>
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ScrollArea>
    </Card>
  );
}

export default function CardDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} ground="desk" of={Basic} />
      <Example title={t.actions} ground="desk" of={HeaderActions} />
      <Example title={t.footer} ground="desk" of={WithFooter} />
      <Example title={t.sizes} note={t.sizesNote} ground="desk" of={Sizes} />
      <Example title={t.accent} ground="desk" of={Accent} />
      <Example title={t.danger} ground="desk" of={Danger} />
      <Example title={t.scene} note={t.sceneNote} ground="desk" of={Agenda} />
    </Examples>
  );
}
