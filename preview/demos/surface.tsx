import {
  Surface,
  type SurfaceRadius,
  type SurfaceTone,
} from "../../registry/ui/surface";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./surface.css";

export const meta: DemoMeta = {
  title: { ja: "サーフェス", zh: "表面", en: "Surface" },
  group: "layout",
  order: 1,
};

const texts = defineTexts({
  ja: {
    tones: "色調",
    tonesNote: "中のスクロール領域の端も、同じ色に溶け込みます。",
    outline: "枠線",
    radius: "角の丸み",
  },
  zh: {
    tones: "色调",
    tonesNote: "里面的滚动区域，边缘也会淡入同一个颜色。",
    outline: "描边",
    radius: "圆角",
  },
  en: {
    tones: "Tones",
    tonesNote: "A scroll area inside fades into the same colour.",
    outline: "Outline",
    radius: "Corners",
  },
});

const tones: readonly SurfaceTone[] = [
  "surface",
  "subtle",
  "sunken",
  "accent",
  "ai",
  "success",
  "warning",
  "danger",
];
const radii: readonly SurfaceRadius[] = [
  "control",
  "section",
  "card",
  "dialog",
  "sheet",
];

export default function SurfaceDemo() {
  const t = useTexts(texts);

  return (
    <>
      <DemoSection title={t.tones} props={["tone"]} note={t.tonesNote}>
        <div className="pv-surface-grid">
          {tones.map((tone) => (
            <Surface
              key={tone}
              tone={tone}
              radius="control"
              className="pv-surface-tile"
            >
              {tone}
            </Surface>
          ))}
        </div>
      </DemoSection>
      <DemoSection title={t.outline} props={["outlined"]}>
        <div className="pv-surface-grid">
          {tones.map((tone) => (
            <Surface
              key={tone}
              tone={tone}
              radius="control"
              outlined
              className="pv-surface-tile"
            >
              {tone}
            </Surface>
          ))}
        </div>
      </DemoSection>
      <DemoSection title={t.radius} props={["radius"]}>
        <div className="pv-surface-grid">
          {radii.map((radius) => (
            <Surface
              key={radius}
              radius={radius}
              outlined
              className="pv-surface-tile pv-surface-tile--tall"
            >
              {radius}
            </Surface>
          ))}
        </div>
      </DemoSection>
    </>
  );
}
