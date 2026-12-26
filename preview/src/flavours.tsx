import { Radio } from "@base-ui/react/radio";
import { ArrowRight } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { pressClass } from "../../registry/ui/press";
import { RadioGroup } from "../../registry/ui/radio-group";
import { SelectionThumb } from "../../registry/ui/selection-thumb";
import { StableText } from "../../registry/ui/stable-text";
import { Tooltip, TooltipProvider } from "../../registry/ui/tooltip";
import { VoiceFace } from "../../registry/ui/voice-face";
import { themeClass } from "../../skill/scripts/theme-colours";
import { presetNames } from "../../tooling/theme-presets";
import { useTexts } from "./language";
import { setTheme, themeNames, useTheme } from "./theme";
import { themeTexts, themeWords } from "./theme-texts";
import "./flavours.css";

// The themes as sweets in a box. The one the site wears is awake.
export function Flavours() {
  const t = useTexts(themeTexts);
  const words = useTexts(themeWords);
  const chosen = useTheme();
  return (
    <div className="pv-flavours ui-holder">
      <TooltipProvider>
        <RadioGroup
          aria-label={t.flavours}
          className="pv-flavours__box"
          value={chosen}
          onValueChange={setTheme}
        >
          <SelectionThumb />
          {presetNames.map((name) => (
            <Tooltip
              key={name}
              label={words[name].name}
              disabled={name === chosen}
            >
              <Radio.Root
                value={name}
                nativeButton
                render={<button type="button" />}
                aria-label={words[name].name}
                className={`pv-flavour ${pressClass}`}
              >
                <span className={`pv-flavour__mochi ${themeClass(name)}`}>
                  <VoiceFace state="speaking" atRest />
                </span>
              </Radio.Root>
            </Tooltip>
          ))}
        </RadioGroup>
      </TooltipProvider>
      <p className="pv-flavours__words ui-chrome">
        <span>{t.flavours}</span>
        <StableText
          className="pv-flavours__name"
          current={words[chosen].name}
          variants={themeNames.map((name) => words[name].name)}
        />
      </p>
      <a
        className={`ui-button ui-button--plain ui-button--compact pv-flavours__own ${pressClass}`}
        href="#/tokens"
      >
        {t.make}
        <Icon icon={ArrowRight} size={14} />
      </a>
    </div>
  );
}
