import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Skeleton } from "../../registry/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "テーブル", zh: "表格", en: "Table" },
  group: "layout",
  order: 8,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    name: "名前",
    role: "担当",
    place: "勤務地",
    p1: "佐藤 美咲",
    p2: "田村 健",
    p3: "小川 直子",
    r1: "営業",
    r2: "開発",
    r3: "経理",
    c1: "東京",
    c2: "福岡",
    c3: "大阪",
    highlight: "一行を目立たせる",
    figures: "数字と合計",
    caption: "注記を付ける",
    inCard: "カードに入れる",
    loadingNote:
      "fixed を付けると列の幅が中身で変わらず、データが届いても動きません。",
    figuresNote: "桁をそろえて右に寄せ、合計は最後の行に置きます。",
    loading: "読み込み中",
    usage: "月別の利用状況",
    tax: "消費税を含みます",
    oct: "10月",
    nov: "11月",
    dec: "12月",
    total: "合計",
    month: "月",
    times: "回数",
    minutes: "時間（分）",
    cost: "費用",
  },
  zh: {
    basic: "基本用法",
    name: "姓名",
    role: "职责",
    place: "所在地",
    p1: "林晓雯",
    p2: "陈立群",
    p3: "周婷",
    r1: "销售",
    r2: "研发",
    r3: "财务",
    c1: "上海",
    c2: "杭州",
    c3: "广州",
    highlight: "突出一行",
    figures: "数字与合计",
    caption: "加注释",
    inCard: "放在卡片里",
    loadingNote: "加上 fixed，列宽不随内容改变，数据到来时不会跳动。",
    figuresNote: "数字右对齐，逐位对应，合计放在表尾。",
    loading: "加载中",
    usage: "每月使用情况",
    tax: "含消费税",
    oct: "10 月",
    nov: "11 月",
    dec: "12 月",
    total: "合计",
    month: "月份",
    times: "次数",
    minutes: "时长（分钟）",
    cost: "费用",
  },
  en: {
    basic: "Basic",
    name: "Name",
    role: "Role",
    place: "Based in",
    p1: "Maya Collins",
    p2: "James Porter",
    p3: "Priya Shah",
    r1: "Sales",
    r2: "Engineering",
    r3: "Finance",
    c1: "London",
    c2: "Leeds",
    c3: "Bristol",
    highlight: "One row highlighted",
    figures: "Figures and a total",
    caption: "With a caption",
    inCard: "In a card",
    loadingNote:
      "With fixed the columns keep their width whatever they hold, so nothing jumps when the data arrives.",
    figuresNote: "Figures line up digit under digit, and the total comes last.",
    loading: "Loading",
    usage: "Usage by month",
    tax: "Tax included",
    oct: "Oct",
    nov: "Nov",
    dec: "Dec",
    total: "Total",
    month: "Month",
    times: "Meetings",
    minutes: "Minutes",
    cost: "Cost",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t.name}</TableHead>
          <TableHead>{t.role}</TableHead>
          <TableHead>{t.place}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">{t.p1}</TableHead>
          <TableCell>{t.r1}</TableCell>
          <TableCell>{t.c1}</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">{t.p2}</TableHead>
          <TableCell>{t.r2}</TableCell>
          <TableCell>{t.c2}</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">{t.p3}</TableHead>
          <TableCell>{t.r3}</TableCell>
          <TableCell>{t.c3}</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

function Figures() {
  const t = useTexts(texts);
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t.month}</TableHead>
          <TableHead numeric>{t.times}</TableHead>
          <TableHead numeric>{t.cost}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">{t.oct}</TableHead>
          <TableCell numeric>42</TableCell>
          <TableCell numeric>¥12,400</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">{t.nov}</TableHead>
          <TableCell numeric>51</TableCell>
          <TableCell numeric>¥14,900</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row">{t.total}</TableHead>
          <TableCell numeric>93</TableCell>
          <TableCell numeric>¥27,300</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

function Highlighted() {
  const t = useTexts(texts);
  return (
    <Table>
      <TableBody>
        <TableRow>
          <TableHead scope="row">{t.oct}</TableHead>
          <TableCell numeric>¥12,400</TableCell>
        </TableRow>
        <TableRow highlighted>
          <TableHead scope="row">{t.nov}</TableHead>
          <TableCell numeric>¥14,900</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">{t.dec}</TableHead>
          <TableCell numeric>¥11,350</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

function WithCaption() {
  const t = useTexts(texts);
  return (
    <Table>
      <TableCaption>{t.tax}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>{t.month}</TableHead>
          <TableHead numeric>{t.cost}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">{t.oct}</TableHead>
          <TableCell numeric>¥12,400</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">{t.nov}</TableHead>
          <TableCell numeric>¥14,900</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

function Loading() {
  const t = useTexts(texts);
  return (
    <Table fixed aria-busy>
      <TableHeader>
        <TableRow>
          <TableHead>{t.month}</TableHead>
          <TableHead numeric>{t.times}</TableHead>
          <TableHead numeric>{t.cost}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 3 }, (_, row) => (
          <TableRow key={row}>
            <TableHead scope="row">
              <Skeleton width={40} />
            </TableHead>
            <TableCell numeric>
              <Skeleton width={32} />
            </TableCell>
            <TableCell numeric>
              <Skeleton width={64} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function InCard() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <CardHeader>
        <CardTitle>{t.usage}</CardTitle>
      </CardHeader>
      <Table fixed>
        <TableCaption>{t.tax}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>{t.month}</TableHead>
            <TableHead numeric>{t.times}</TableHead>
            <TableHead numeric>{t.minutes}</TableHead>
            <TableHead numeric>{t.cost}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead scope="row">{t.oct}</TableHead>
            <TableCell numeric>42</TableCell>
            <TableCell numeric>1,860</TableCell>
            <TableCell numeric>¥12,400</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row">{t.nov}</TableHead>
            <TableCell numeric>51</TableCell>
            <TableCell numeric>2,240</TableCell>
            <TableCell numeric>¥14,900</TableCell>
          </TableRow>
          <TableRow highlighted>
            <TableHead scope="row">{t.dec}</TableHead>
            <TableCell numeric>38</TableCell>
            <TableCell numeric>1,705</TableCell>
            <TableCell numeric>¥11,350</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableHead scope="row">{t.total}</TableHead>
            <TableCell numeric>131</TableCell>
            <TableCell numeric>5,805</TableCell>
            <TableCell numeric>¥38,650</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Card>
  );
}

export default function TableDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.figures} note={t.figuresNote} of={Figures} />
      <Example title={t.highlight} of={Highlighted} />
      <Example title={t.caption} of={WithCaption} />
      <Example title={t.loading} note={t.loadingNote} of={Loading} />
      <Example title={t.inCard} ground="desk" of={InCard} />
    </Examples>
  );
}
