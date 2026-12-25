const weekdays = ["日", "月", "火", "水", "木", "金", "土"] as const;

interface DayLabelProps {
  readonly at: number;
  readonly size?: "regular" | "small";
}

export function DayLabel({ at, size = "regular" }: DayLabelProps) {
  const date = new Date(at);
  return (
    <span className={`day-label day-label--${size}`}>
      <span className="tabular">
        {date.getMonth() + 1}月{date.getDate()}日
      </span>
      <span className="weekday-badge">{weekdays[date.getDay()]}</span>
    </span>
  );
}
