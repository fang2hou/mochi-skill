import { Coffee, Keyboard, NotebookPen } from "lucide-react";
import { Scene, useBeats } from "../src/scene";
import "./presence.css";

export default function PresenceScene() {
  const beat = useBeats(700, 700);
  return (
    <Scene name="presence" beat={beat}>
      <div className="pv-desk-things">
        <i>
          <Keyboard size={36} strokeWidth={1.75} />
        </i>
        <i>
          <Coffee size={36} strokeWidth={1.75} />
        </i>
        <i>
          <NotebookPen size={36} strokeWidth={1.75} />
        </i>
      </div>
    </Scene>
  );
}
