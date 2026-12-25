import { useState } from "react";
import { Calendar } from "../../registry/ui/calendar";
import { dayOf, isoOf, parseIso, today } from "../../registry/ui/calendar-days";
import { DatePicker } from "../../registry/ui/date-picker";
import { DayLabel } from "../../registry/ui/day-label";
import { Field, FieldLabel } from "../../registry/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../registry/ui/select";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./calendar.css";

export const meta: DemoMeta = {
  title: { ja: "カレンダー", zh: "月历", en: "Calendar" },
  group: "time",
  order: 3,
};

const texts = defineTexts({
  ja: {
    page: "ページの言語",
    pageNote:
      "月と曜日の名前、週の始まり、休日の色はページの言語に従います。月を替えても高さは変わらず、矢印キーで隣の月へ進めます。",
    locales: "ほかの言語と地域",
    localesNote: "ページと違う言語で見せるときだけ指定します。",
    locale: "言語と地域",
    date: "日付",
    range: "選べる範囲",
    rangeNote: "今日から二週間のあいだだけ選べます。",
  },
  zh: {
    page: "页面的语言",
    pageNote:
      "月份与星期的名称、每周的第一天、休息日的颜色都随页面语言而定。翻月时高度不变，方向键可以跨月。",
    locales: "其他语言与地区",
    localesNote: "只有要显示与页面不同的语言时才需要指定。",
    locale: "语言与地区",
    date: "日期",
    range: "范围",
    rangeNote: "只能选今天起两周内的日期。",
  },
  en: {
    page: "Language of the page",
    pageNote:
      "Month and weekday names, the first day of the week and the colour of days off follow the page. The height holds from month to month, and the arrow keys cross into the next.",
    locales: "Other languages and regions",
    localesNote: "Only needed to show a language other than that of the page.",
    locale: "Language and region",
    date: "Date",
    range: "Range",
    rangeNote: "Only the two weeks from today can be chosen.",
  },
});

const locales = [
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "th", label: "ไทย" },
  { value: "ko", label: "한국어" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "ar", label: "العربية" },
  { value: "ar-EG", label: "العربية (مصر)" },
];

const rightToLeft: readonly string[] = ["ar", "ar-EG"];

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

export default function CalendarDemo() {
  const t = useTexts(texts);
  const [value, setValue] = useState(() => inDays(3));
  const [limited, setLimited] = useState("");
  const [locale, setLocale] = useState("fr");
  const day = parseIso(value) ?? today();
  const shown = new Date(day.year, day.month, day.day).getTime();
  return (
    <>
      <DemoSection title={t.page} note={t.pageNote}>
        <DemoRow>
          <Calendar value={value} onChange={setValue} />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.range} props={["min", "max"]} note={t.rangeNote}>
        <DemoRow>
          <Calendar
            value={limited}
            onChange={setLimited}
            min={inDays(0)}
            max={inDays(14)}
            clearable={false}
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.locales} props={["locale"]} note={t.localesNote}>
        <div className="pv-calendar-locales">
          <Field className="pv-calendar-side">
            <FieldLabel>{t.locale}</FieldLabel>
            <Select
              items={locales}
              value={locale}
              onValueChange={(next) => {
                if (next !== null) setLocale(next);
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {locales.map((each) => (
                  <SelectItem key={each.value} value={each.value}>
                    {each.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <div
            className="pv-calendar-row"
            dir={rightToLeft.includes(locale) ? "rtl" : "ltr"}
          >
            <Calendar locale={locale} value={value} onChange={setValue} />
            <div className="pv-calendar-side">
              <DatePicker
                label={t.date}
                locale={locale}
                value={value}
                onChange={setValue}
              />
              <DayLabel locale={locale} at={shown} year />
            </div>
          </div>
        </div>
      </DemoSection>
    </>
  );
}
