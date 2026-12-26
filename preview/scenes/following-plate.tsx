import { FollowingPlate } from "../../registry/ui/following-plate";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./following-plate.css";

const texts = defineTexts({
  ja: { day: ["朝会", "昼休み", "おやつ"] },
  zh: { day: ["早会", "午饭", "下午茶"] },
  en: { day: ["Stand-up", "Lunch", "Tea time"] },
});

export default function FollowingPlateScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 800);
  const at = [1, 2, 0][beat];
  return (
    <Scene name="following-plate" beat={beat} ground="desk">
      <div className="pv-hours">
        <FollowingPlate />
        {t.day.map((name, index) => (
          <div
            key={name}
            className="ui-plate-row"
            data-selected={index === at ? "" : undefined}
          >
            <span className="ui-bold-room" data-text={name}>
              {name}
            </span>
          </div>
        ))}
      </div>
    </Scene>
  );
}
