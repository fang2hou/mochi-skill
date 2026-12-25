import { useState } from "react";
import { Slider } from "../../registry/ui/slider";
import { DemoSection, type DemoMeta } from "../src/demo";
import "./slider.css";

export const meta: DemoMeta = { title: "滑块", group: "输入", order: 13 };

export default function SliderDemo() {
  const [size, setSize] = useState(18);
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <>
      <DemoSection title="形式">
        <div className="pv-slider-column">
          <Slider aria-label="音量" defaultValue={60} />
          <Slider label="音量" showValue defaultValue={40} />
          <Slider
            label="割合"
            showValue
            defaultValue={0.25}
            min={0}
            max={1}
            step={0.05}
            format={{ style: "percent" }}
          />
          <Slider label="明るさ" showValue defaultValue={70} disabled />
        </div>
      </DemoSection>
      <DemoSection title="范围">
        <div className="pv-slider-column">
          <Slider
            label="受付時間"
            showValue={(_, [from, to]) => `${from}:00 – ${to}:00`}
            thumbLabels={["開始", "終了"]}
            min={0}
            max={24}
            minStepsBetweenValues={1}
            value={hours}
            onValueChange={setHours}
          />
        </div>
      </DemoSection>
      <DemoSection title="场景：阅读字号">
        <div className="pv-slider-column">
          <Slider
            label="文字の大きさ"
            showValue={(_, [value]) => `${value}px`}
            min={12}
            max={28}
            value={size}
            onValueChange={setSize}
          />
          <p className="pv-slider-text" style={{ fontSize: size }}>
            読みやすい大きさに合わせてください。
          </p>
        </div>
      </DemoSection>
    </>
  );
}
