import { useState } from "react";
import { InlineField } from "../../registry/ui/inline-field";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./inline-field.css";

export const meta: DemoMeta = { title: "就地编辑", group: "输入", order: 4 };

interface EditableProps {
  readonly name: string;
  readonly start: string;
  readonly className?: string;
  readonly singleLine?: boolean;
  readonly selectAll?: boolean;
}

function Editable({
  name,
  start,
  className,
  singleLine,
  selectAll,
}: EditableProps) {
  const [text, setText] = useState(start);
  const [editing, setEditing] = useState(false);
  return (
    <div className={`pv-inline ${className ?? ""}`}>
      {editing ? (
        <InlineField
          label={name}
          initial={text}
          singleLine={singleLine}
          selectAll={selectAll}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="pv-inline__text ui-hover-fade"
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}

export default function InlineFieldDemo() {
  return (
    <>
      <DemoSection
        title="点一下就能改"
        note="文字不移动；Enter 或离开即保存，Esc 放弃"
      >
        <DemoRow label="标题">
          <Editable
            name="会議名"
            start="新サービスの導入に向けた打ち合わせ"
            className="pv-inline--title"
            singleLine
            selectAll
          />
        </DemoRow>
        <DemoRow label="会换行">
          <Editable
            name="確認事項"
            start="導入の時期と、開発チームとの役割分担を先方に確認する。既存の仕組みとの連携も合わせて聞く。"
            className="pv-inline--item"
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title="选区" note="选中的底色是圆角的，由组件自己画">
        <div className="pv-inline pv-inline--item">
          <InlineField
            label="議題"
            initial="来期の体制と採用計画について話し合う"
            focusOnMount={false}
            saveOnBlur={false}
          />
        </div>
      </DemoSection>
    </>
  );
}
