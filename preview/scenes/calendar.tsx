import { Calendar } from "../../registry/ui/calendar";
import { isoOf, today } from "../../registry/ui/calendar-days";
import { Scene, useBeats } from "../src/scene";
import "./calendar.css";

export default function CalendarScene() {
  const beat = useBeats(1100);
  const now = today();
  // In the second week, where the tile still shows it, and never the day that is marked already.
  const day = now.day === 9 || now.day === 10 ? 12 : 9;
  return (
    <Scene name="calendar" beat={beat}>
      <Calendar
        className="pv-month"
        value={isoOf({ ...now, day: beat === 1 ? day + 1 : day })}
        onChange={() => undefined}
      />
    </Scene>
  );
}
