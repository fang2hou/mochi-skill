import { ArrowRight } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { pressClass } from "../../registry/ui/press";
import { themeClass } from "../../skill/scripts/theme-colours";
import { presetNames } from "../../tooling/theme-presets";
import { useTexts } from "./language";
import { Mark } from "./mark";
import { themeTexts } from "./theme-texts";
import "./flavours.css";

// The quiet way from the opening page to the themes: one mochi of each.
export function Flavours() {
  const t = useTexts(themeTexts);
  return (
    <div className="pv-flavours">
      <a
        className={`ui-button ui-button--plain ui-button--regular ${pressClass}`}
        href="#/tokens"
      >
        <span className="pv-flavours__row" aria-hidden>
          {presetNames.map((name) => (
            <span key={name} className={themeClass(name)}>
              <Mark size={24} />
            </span>
          ))}
        </span>
        {t.flavours}
        <Icon icon={ArrowRight} />
      </a>
    </div>
  );
}
