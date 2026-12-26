import { Scene, useBeats } from "../src/scene";
import "./exchange.css";

const houses = "M0 120V74H34V52H70V84H92V34H132V66H158V90H176V58H208V120Z";
const windows =
  "M42 62h7v8h-7zM55 62h7v8h-7zM42 78h7v8h-7zM55 78h7v8h-7zM101 46h8v9h-8zM115 46h8v9h-8zM101 64h8v9h-8zM115 64h8v9h-8zM101 82h8v9h-8zM115 82h8v9h-8zM185 70h7v8h-7zM185 86h7v8h-7zM12 86h7v8h-7zM141 78h7v8h-7z";

function Town({ hour }: { readonly hour: "day" | "night" }) {
  return (
    <svg
      className={`pv-town pv-town--${hour}`}
      viewBox="0 0 208 120"
      preserveAspectRatio="xMidYMax slice"
    >
      <circle cx={hour === "day" ? 52 : 160} cy={28} r={13} />
      <path d={houses} />
      <path d={windows} />
    </svg>
  );
}

export default function ExchangeScene() {
  const beat = useBeats(1000, 1000);
  return (
    <Scene name="exchange" beat={beat} ground="sunken">
      <div className="pv-frame-on-wall">
        <Town hour="day" />
        <Town hour="night" />
      </div>
    </Scene>
  );
}
