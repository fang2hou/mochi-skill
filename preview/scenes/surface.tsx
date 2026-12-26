import { Surface } from "../../registry/ui/surface";
import { Scene, useBeats } from "../src/scene";
import "./surface.css";

export default function SurfaceScene() {
  const beat = useBeats(700);
  return (
    <Scene name="surface" beat={beat} ground="desk">
      <Surface className="pv-plane">
        <Surface className="pv-plane" tone="subtle">
          <Surface className="pv-plane" tone="sunken">
            <Surface className="pv-plane pv-plane--gold" />
          </Surface>
        </Surface>
      </Surface>
    </Scene>
  );
}
