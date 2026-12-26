import { TimeRangePicker } from "../../registry/ui/time-range-picker";
import { Scene, useBeats } from "../src/scene";
import "./time-range-picker.css";

const at = (hour: number, minute: number) =>
  new Date(2026, 4, 7, hour, minute).getTime();

export default function TimeRangePickerScene() {
  const beat = useBeats(1100);
  return (
    <Scene name="time-range-picker" beat={beat}>
      <TimeRangePicker
        className="pv-slot"
        range={{ start: at(14, 0), end: at(15, beat === 1 ? 15 : 0) }}
        onChange={() => undefined}
      />
    </Scene>
  );
}
