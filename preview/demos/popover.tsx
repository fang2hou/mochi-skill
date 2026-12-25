import { Bell, Plus, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./dialog.css";

export const meta: DemoMeta = { title: "气泡", group: "浮层", order: 3 };

const sides = [
  ["top", "上"],
  ["bottom", "下"],
  ["left", "左"],
  ["right", "右"],
] as const;

const aligns = [
  ["start", "起点"],
  ["center", "居中"],
  ["end", "终点"],
] as const;

const people = ["佐藤 美咲", "田中 健", "鈴木 遥", "高橋 悠", "伊藤 葵"];

function Growing() {
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        参加者を追加
      </PopoverTrigger>
      <PopoverContent padded holdSide align="start">
        <PopoverTitle>参加者</PopoverTitle>
        <ul className="pv-overlay-list">
          {people.slice(0, shown).map((name) => (
            <li key={name} className="pv-overlay-list__row">
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          もう 1 人追加
        </Button>
      </PopoverContent>
    </Popover>
  );
}

export default function PopoverDemo() {
  return (
    <>
      <DemoSection title="方向" note="从触发按钮一侧淡入并移动，关闭时原路返回">
        <DemoRow label="side">
          {sides.map(([side, label]) => (
            <Popover key={side}>
              <PopoverTrigger render={<Button tone="secondary" />}>
                {label}
              </PopoverTrigger>
              <PopoverContent side={side}>
                <PopoverTitle>通知</PopoverTitle>
                <PopoverDescription>
                  新しい議事録が 2 件あります。
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          ))}
        </DemoRow>
        <DemoRow label="align">
          {aligns.map(([align, label]) => (
            <Popover key={align}>
              <PopoverTrigger render={<Button tone="secondary" />}>
                {label}
              </PopoverTrigger>
              <PopoverContent align={align}>
                <PopoverTitle>通知</PopoverTitle>
                <PopoverDescription>
                  新しい議事録が 2 件あります。
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          ))}
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="带内边距"
        note="padded：放文字和表单；默认只留 4 px，像菜单"
      >
        <DemoRow>
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  tone="secondary"
                  leading={<Icon icon={SlidersHorizontal} />}
                />
              }
            >
              表示の設定
            </PopoverTrigger>
            <PopoverContent padded align="start">
              <PopoverTitle>表示の設定</PopoverTitle>
              <PopoverDescription>
                一覧に出す会議の期間を選びます。
              </PopoverDescription>
              <label className="pv-overlay-field">
                <span className="pv-overlay-field__label">さかのぼる日数</span>
                <input
                  className="pv-overlay-input"
                  inputMode="numeric"
                  defaultValue="30"
                />
              </label>
              <PopoverClose render={<Button tone="primary" size="small" />}>
                適用する
              </PopoverClose>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger
              render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
            >
              通知
            </PopoverTrigger>
            <PopoverContent padded>
              <PopoverTitle>通知はありません</PopoverTitle>
              <PopoverDescription>
                会議が終わると、ここに議事録が届きます。
              </PopoverDescription>
            </PopoverContent>
          </Popover>
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="打开后变高"
        note="holdSide：内容增长时留在最初的一侧，不会突然翻到另一边"
      >
        <DemoRow>
          <Growing />
        </DemoRow>
      </DemoSection>
    </>
  );
}
