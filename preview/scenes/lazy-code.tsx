import { Skeleton } from "../../registry/ui/skeleton";
import { Scene, useBeats } from "../src/scene";
import "./lazy-code.css";

export default function LazyCodeScene() {
  const beat = useBeats(1080, 1000);
  return (
    <Scene name="lazy-code" beat={beat}>
      <svg
        className="pv-map"
        viewBox="0 0 304 184"
        preserveAspectRatio="xMidYMid slice"
      >
        <path className="pv-map__park" d="M196 -10H330V74Q250 92 196 60Z" />
        <path
          className="pv-map__water"
          d="M-10 150C60 118 96 170 160 150S250 120 320 156V200H-10Z"
        />
        <path d="M-10 44H320M66 -10V200M-10 112L130 100L320 108M176 -10V200M250 -10V200" />
        <path
          className="pv-map__way"
          d="M66 200V112Q66 105 74 104L122 100Q130 99 130 90V70"
        />
        <path
          className="pv-map__pin"
          d="M130 74C116 57 111 50 111 40a19 19 0 0 1 38 0c0 10-5 17-19 34Z"
        />
        <circle className="pv-map__eye" cx={130} cy={40} r={7} />
      </svg>
      <div className="pv-map__plates">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index}>
            <Skeleton />
          </div>
        ))}
      </div>
    </Scene>
  );
}
