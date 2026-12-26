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
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = {
  title: { ja: "テーブル", zh: "表格", en: "Table" },
  group: "layout",
  order: 8,
};

const texts = defineTexts({
  ja: {
    figures: "数字の表",
    figuresNote: "桁をそろえて右に寄せ、合計は最後の行に置きます。",
    loading: "読み込み中",
    loadingNote: "列の幅は中身で変わらないので、データが届いても動きません。",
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
    figures: "数字",
    figuresNote: "数字右对齐，逐位对应，合计放在表尾。",
    loading: "加载中",
    loadingNote: "列宽不随内容改变，数据到来时不会跳动。",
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
    figures: "Figures",
    figuresNote: "Figures line up digit under digit, and the total comes last.",
    loading: "Loading",
    loadingNote:
      "The columns keep their width whatever they hold, so nothing jumps when the data arrives.",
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

export default function TableDemo() {
  const t = useTexts(texts);
  const months = [
    [t.oct, "42", "1,860", "¥12,400"],
    [t.nov, "51", "2,240", "¥14,900"],
    [t.dec, "38", "1,705", "¥11,350"],
  ] as const;
  return (
    <>
      <DemoSection title={t.figures} props={["numeric"]} note={t.figuresNote}>
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 620px)" }}>
            <CardHeader>
              <CardTitle>{t.usage}</CardTitle>
            </CardHeader>
            <Table fixed>
              <TableCaption>{t.tax}</TableCaption>
              <Heads />
              <TableBody>
                {months.map(([month, count, minutes, cost], index) => (
                  <TableRow key={month} highlighted={index === 2}>
                    <TableHead scope="row">{month}</TableHead>
                    <TableCell numeric>{count}</TableCell>
                    <TableCell numeric>{minutes}</TableCell>
                    <TableCell numeric>{cost}</TableCell>
                  </TableRow>
                ))}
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
        </div>
      </DemoSection>
      <DemoSection title={t.loading} props={["fixed"]} note={t.loadingNote}>
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 620px)" }}>
            <Table fixed aria-busy>
              <Heads />
              <TableBody>
                {months.map(([month]) => (
                  <TableRow key={month}>
                    <TableHead scope="row">
                      <Skeleton width={40} />
                    </TableHead>
                    <TableCell numeric>
                      <Skeleton width={32} />
                    </TableCell>
                    <TableCell numeric>
                      <Skeleton width={48} />
                    </TableCell>
                    <TableCell numeric>
                      <Skeleton width={64} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </DemoSection>
    </>
  );
}

function Heads() {
  const t = useTexts(texts);

  return (
    <>
      <colgroup>
        <col style={{ width: "22%" }} />
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead>{t.month}</TableHead>
          <TableHead numeric>{t.times}</TableHead>
          <TableHead numeric>{t.minutes}</TableHead>
          <TableHead numeric>{t.cost}</TableHead>
        </TableRow>
      </TableHeader>
    </>
  );
}
