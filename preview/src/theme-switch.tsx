import { defaultTheme, themeChoices, useTheme } from "./theme";

export function ThemeSwitch() {
  const theme = useTheme();
  if (themeChoices.length === 0) return null;
  const choices = [{ name: defaultTheme, swatches: [] }, ...themeChoices];
  return (
    <div className="pv-themes" role="radiogroup" aria-label="配色方案">
      <span className="pv-themes__label">配色方案</span>
      {choices.map((choice) => (
        <button
          key={choice.name}
          type="button"
          role="radio"
          aria-checked={theme.name === choice.name}
          className="pv-themes__choice"
          onClick={() => theme.choose(choice.name)}
        >
          <span className="pv-themes__dots" aria-hidden>
            {choice.swatches.map((colour, index) => (
              <i key={index} style={{ background: colour }} />
            ))}
          </span>
          <span>{choice.name === defaultTheme ? "当前配色" : choice.name}</span>
        </button>
      ))}
    </div>
  );
}
