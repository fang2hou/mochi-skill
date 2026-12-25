import {
  Surface,
  type SurfaceRadius,
  type SurfaceTone,
} from "../../registry/ui/surface";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./surface.css";

export const meta: DemoMeta = { title: "表面", group: "布局", order: 1 };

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
  return (
    <>
      <DemoSection title="色调" note="tone；里面的 ScrollArea 会淡入同一个颜色">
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
      <DemoSection title="描边" note="outlined">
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
      <DemoSection title="圆角" note="radius">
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
