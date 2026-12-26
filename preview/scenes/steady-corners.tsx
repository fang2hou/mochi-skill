import { Scene, useBeats } from "../src/scene";
import "./steady-corners.css";

export default function SteadyCornersScene() {
  const beat = useBeats(1300);
  return (
    <Scene name="steady-corners" beat={beat} ground="desk">
      <div className="pv-growing">
        <i />
      </div>
    </Scene>
  );
}
