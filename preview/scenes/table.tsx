import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./table.css";

const texts = defineTexts({
  ja: {
    month: "月",
    orders: "受注",
    sales: "売上",
    months: ["9月", "10月", "11月", "12月"],
  },
  zh: {
    month: "月份",
    orders: "订单",
    sales: "销售额",
    months: ["9 月", "10 月", "11 月", "12 月"],
  },
  en: {
    month: "Month",
    orders: "Orders",
    sales: "Sales",
    months: ["Sep", "Oct", "Nov", "Dec"],
  },
});

const figures = [
  ["96", "8,140", "2.1%"],
  ["128", "11,920", "3.4%"],
  ["84", "7,065", "1.8%"],
  ["142", "12,480", "4.0%"],
] as const;

export default function TableScene() {
  const t = useTexts(texts);
  const beat = useBeats(1200);
  const marked = beat === 1 ? 2 : 1;
  return (
    <Scene name="table" beat={beat}>
      <Table className="pv-orders" fixed>
        <TableHeader>
          <TableRow>
            <TableHead>{t.month}</TableHead>
            <TableHead numeric>{t.orders}</TableHead>
            <TableHead numeric>{t.sales}</TableHead>
            <TableHead numeric>%</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {figures.map(([orders, sales, share], row) => (
            <TableRow key={orders} highlighted={row === marked}>
              <TableHead scope="row">{t.months[row]}</TableHead>
              <TableCell numeric>{orders}</TableCell>
              <TableCell numeric>{sales}</TableCell>
              <TableCell numeric>{share}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Scene>
  );
}
