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
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "カレンダー", zh: "月历", en: "Calendar" },
  group: "time",
  order: 3,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote:
      "月と曜日の名前、週の始まり、休日の色はページの言語に従い、矢印キーで隣の月へ進めます。",
    range: "選べる範囲",
    rangeNote: "今日から二週間のあいだだけ選べます。",
    noClear: "クリアを出さない",
    locales: "ほかの言語と地域",
    localesNote: "ページと違う言語で見せるときだけ指定します。",
    locale: "言語と地域",
    date: "日付",
  },
  zh: {
    basic: "基本用法",
    basicNote:
      "月份与星期的名称、每周第一天、休息日颜色随页面语言而定，方向键可以跨月。",
    range: "限定范围",
    rangeNote: "只能选今天起两周内的日期。",
    noClear: "不提供清除",
    locales: "其他语言与地区",
    localesNote: "只有要显示与页面不同的语言时才需要指定。",
    locale: "语言与地区",
    date: "日期",
  },
  en: {
    basic: "Basic",
    basicNote:
      "Month and weekday names, the first day of the week and the days off follow the page, and the arrow keys cross into the next month.",
    range: "Within a range",
    rangeNote: "Only the two weeks from today can be chosen.",
    noClear: "Without clearing",
    locales: "Other languages and regions",
    localesNote: "Only needed to show a language other than that of the page.",
    locale: "Language and region",
    date: "Date",
  },
});

function Basic() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} />;
}

function Range() {
  const [date, setDate] = useState("");
  const inTwoWeeks = new Date();
  inTwoWeeks.setDate(inTwoWeeks.getDate() + 14);
  return (
    <Calendar
      value={date}
      onChange={setDate}
      min={isoOf(today())}
      max={isoOf(dayOf(inTwoWeeks))}
    />
  );
}

function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} clearable={false} />;
}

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

function OtherLocales() {
  const t = useTexts(texts);
  const [locale, setLocale] = useState("fr");
  const [date, setDate] = useState(() => isoOf(today()));
  const day = parseIso(date) ?? today();
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <Field style={{ width: 240 }}>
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
            {locales.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div
        dir={locale.startsWith("ar") ? "rtl" : "ltr"}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
        }}
      >
        <Calendar locale={locale} value={date} onChange={setDate} />
        <div
          style={{
            display: "grid",
            alignContent: "start",
            gap: "var(--space-5)",
            width: 220,
          }}
        >
          <DatePicker
            label={t.date}
            locale={locale}
            value={date}
            onChange={setDate}
          />
          <DayLabel
            locale={locale}
            at={new Date(day.year, day.month, day.day).getTime()}
            year
          />
        </div>
      </div>
    </div>
  );
}

export default function CalendarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.range} note={t.rangeNote} of={Range} />
      <Example title={t.noClear} of={WithoutClear} />
      <Example title={t.locales} note={t.localesNote} of={OtherLocales} />
    </Examples>
  );
}
