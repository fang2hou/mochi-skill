import { useState } from "react";
import { InlineField } from "../../registry/ui/inline-field";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./inline-field.css";

export const meta: DemoMeta = {
  title: { ja: "その場で編集", zh: "就地编辑", en: "Inline field" },
  group: "inputs",
  order: 4,
};

const texts = defineTexts({
  ja: {
    click: "クリックしてそのまま編集",
    clickNote:
      "文字の位置は動きません。Enter か欄外のクリックで保存し、Esc で取り消します。",
    title: "タイトル",
    wraps: "折り返す文",
    name: "会議名",
    kickoff: "新サービスの導入に向けた打ち合わせ",
    point: "確認事項",
    question:
      "導入の時期と、開発チームとの役割分担を先方に確認する。既存の仕組みとの連携も合わせて聞く。",
    selection: "選択範囲",
    selectionNote: "選択した文字の背景も角が丸く、部品が自分で描きます。",
    agenda: "議題",
    plans: "来期の体制と採用計画について話し合う",
  },
  zh: {
    click: "点一下就能改",
    clickNote: "文字不移动；按 Enter 或点击别处保存，按 Esc 放弃。",
    title: "标题",
    wraps: "会换行",
    name: "会议名称",
    kickoff: "新服务上线准备会",
    point: "确认事项",
    question:
      "向对方确认上线时间，以及与开发团队的分工，顺便问清如何与现有系统衔接。",
    selection: "选区",
    selectionNote: "选中的底色也是圆角，由组件自己绘制。",
    agenda: "议题",
    plans: "讨论下一季度的分工与招聘计划",
  },
  en: {
    click: "Click and edit",
    clickNote:
      "The text stays where it is. Enter or leaving saves, Esc gives up.",
    title: "Title",
    wraps: "Wrapping text",
    name: "Meeting name",
    kickoff: "Planning the launch of the new service",
    point: "To confirm",
    question:
      "Ask when they want to go live and how the work is split with the developers, and how it connects to what they already have.",
    selection: "Selection",
    selectionNote:
      "The highlight has rounded corners too; the component draws it.",
    agenda: "Topic",
    plans: "Discuss next quarter’s team and hiring plan",
  },
});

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
          className="pv-inline__text ui-hover-fade ui-touch"
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}

export default function InlineFieldDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection title={t.click} note={t.clickNote}>
        <DemoRow label={t.title}>
          <Editable
            name={t.name}
            start={t.kickoff}
            className="pv-inline--title"
            singleLine
            selectAll
          />
        </DemoRow>
        <DemoRow label={t.wraps}>
          <Editable
            name={t.point}
            start={t.question}
            className="pv-inline--item"
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.selection} note={t.selectionNote}>
        <div className="pv-inline pv-inline--item">
          <InlineField
            label={t.agenda}
            initial={t.plans}
            focusOnMount={false}
            saveOnBlur={false}
          />
        </div>
      </DemoSection>
    </>
  );
}
