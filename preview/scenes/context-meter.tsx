import { ChangingText } from "../../registry/ui/changing-text";
import { ContextMeter } from "../../registry/ui/context-meter";
import { Scene, useBeats } from "../src/scene";
import "./context-meter.css";

export default function ContextMeterScene() {
  const beat = useBeats(1500);
  const share = beat === 1 ? 68 : 42;
  return (
    <Scene name="context-meter" beat={beat} ground="sunken">
      <div className="pv-room-left">
        <ContextMeter used={share} limit={100} />
        <ChangingText className="ui-tabular" text={`${share}%`} />
      </div>
    </Scene>
  );
}
