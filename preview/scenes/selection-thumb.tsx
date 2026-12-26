import { LayoutGrid, List } from "lucide-react";
import { SelectionThumb } from "../../registry/ui/selection-thumb";
import { Scene, useBeats } from "../src/scene";
import "./selection-thumb.css";

export default function SelectionThumbScene() {
  const beat = useBeats(1000);
  return (
    <Scene name="selection-thumb" beat={beat}>
      <div className="pv-views">
        <SelectionThumb />
        <span data-selected={beat === 0 ? "" : undefined}>
          <LayoutGrid size={40} strokeWidth={1.75} />
        </span>
        <span data-selected={beat === 1 ? "" : undefined}>
          <List size={40} strokeWidth={1.75} />
        </span>
      </div>
    </Scene>
  );
}
