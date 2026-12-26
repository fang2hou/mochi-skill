import { Shortcut } from "../../registry/ui/kbd";
import { Scene, useBeats } from "../src/scene";
import "./kbd.css";

export default function KbdScene() {
  const beat = useBeats(260, 260, 500);
  return (
    <Scene name="kbd" beat={beat}>
      <Shortcut keys={["mod", "K"]} />
    </Scene>
  );
}
