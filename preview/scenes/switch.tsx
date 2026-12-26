import { Switch } from "../../registry/ui/switch";
import { Scene, useBeats } from "../src/scene";
import "./switch.css";

export default function SwitchScene() {
  const beat = useBeats(160, 1200);
  return (
    <Scene name="switch" beat={beat} ground="sunken">
      <Switch checked={beat === 2} data-held={beat === 1 ? "" : undefined} />
    </Scene>
  );
}
