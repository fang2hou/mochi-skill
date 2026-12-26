import { Settings } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { Scene, useBeats } from "../src/scene";
import "./icon.css";

export default function IconScene() {
  const beat = useBeats(1300);
  return (
    <Scene name="icon" beat={beat} ground="gold">
      <div className="pv-gears">
        <span>
          <Icon icon={Settings} size={14} />
        </span>
        <span>
          <Icon icon={Settings} size={24} />
        </span>
        <span>
          <Settings size={44} strokeWidth={3} absoluteStrokeWidth />
        </span>
        <span>
          <Settings size={112} strokeWidth={6} absoluteStrokeWidth />
        </span>
      </div>
    </Scene>
  );
}
