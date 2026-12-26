import type { CSSProperties } from "react";
import { DayLabel } from "../../registry/ui/day-label";
import { Scene, useBeats } from "../src/scene";
import "./day-label.css";

const days = [1, 2, 3, 4, 5, 6];

export default function DayLabelScene() {
  const beat = useBeats(1100);
  const today = beat === 1 ? 4 : 3;
  return (
    <Scene name="day-label" beat={beat} ground="desk">
      {days.map((day) => (
        <DayLabel
          key={day}
          at={new Date(2026, 3, day).getTime()}
          data-away={Math.min(Math.abs(day - today), 3)}
          style={{ "--away": day - today } as CSSProperties}
        />
      ))}
    </Scene>
  );
}
