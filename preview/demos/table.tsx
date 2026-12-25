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
import { type DemoMeta, DemoSection } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = { title: "表格", group: "布局", order: 8 };

const months = [
  ["10月", "42", "1,860", "¥12,400"],
  ["11月", "51", "2,240", "¥14,900"],
  ["12月", "38", "1,705", "¥11,350"],
] as const;

export default function TableDemo() {
  return (
    <>
      <DemoSection title="数字" note="numeric 右对齐、等宽数字；合计在表尾">
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 620px)" }}>
            <CardHeader>
              <CardTitle>月別の利用状況</CardTitle>
            </CardHeader>
            <Table fixed>
              <TableCaption>消費税を含みます</TableCaption>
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
                  <TableHead scope="row">合計</TableHead>
                  <TableCell numeric>131</TableCell>
                  <TableCell numeric>5,805</TableCell>
                  <TableCell numeric>¥38,650</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </Card>
        </div>
      </DemoSection>
      <DemoSection
        title="加载中"
        note="fixed：列宽不随内容改变，数据到来时不会跳动"
      >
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
  return (
    <TableHeader>
      <TableRow>
        <TableHead>月</TableHead>
        <TableHead numeric>回数</TableHead>
        <TableHead numeric>時間（分）</TableHead>
        <TableHead numeric>費用</TableHead>
      </TableRow>
    </TableHeader>
  );
}
