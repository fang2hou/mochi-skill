import { useState } from "react";
import {
  Conversation,
  Message,
  MessageContent,
} from "../../registry/ui/message";
import {
  EditableContent,
  MessageVersions,
} from "../../registry/ui/message-editor";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./message-editor.css";

export const meta: DemoMeta = {
  title: { ja: "メッセージの編集", zh: "编辑消息", en: "Message editor" },
  group: "agents",
  order: 26,
};

interface EditorTexts {
  readonly scene: string;
  readonly sceneNote: string;
  readonly versions: readonly (readonly [question: string, answer: string])[];
  readonly other: string;
}

const texts = defineTexts<EditorTexts>({
  ja: {
    scene: "直して送り直す",
    sceneNote:
      "鉛筆を押すとその場で直せます。Enterで送り、Escapeで取りやめます。前の版と、そのときの回答にも戻れます。",
    versions: [
      ["出張の費用を教えてください。", "交通費と宿泊費は、実費を支給します。"],
      ["出張の宿泊費に上限はありますか？", "はい。1泊につき12,000円までです。"],
    ],
    other: "書き直した内容への回答が、ここに表示されます。",
  },
  zh: {
    scene: "修改后重新发送",
    sceneNote:
      "点一下铅笔就能在原处修改，按 Enter 发送，按 Escape 取消。也可以回到之前的版本和当时的回答。",
    versions: [
      ["请说一下出差的费用。", "交通费和住宿费按实际金额报销。"],
      ["出差住宿有金额上限吗？", "有，每晚最多 500 元。"],
    ],
    other: "对修改后内容的回答会显示在这里。",
  },
  en: {
    scene: "Change it and send it again",
    sceneNote:
      "The pencil lets you edit in place: Enter sends, Escape leaves it as it was. Earlier versions stay within reach, with the answers they had.",
    versions: [
      [
        "What are the rules for travel costs?",
        "Travel and hotels are paid back at cost.",
      ],
      ["Is there a limit for hotels?", "Yes, £110 a night."],
    ],
    other: "The answer to what you have changed appears here.",
  },
});

function Changed() {
  const t = useTexts(texts);
  const [versions, setVersions] = useState(t.versions);
  const [current, setCurrent] = useState(versions.length);
  const [question = "", answer] = versions[current - 1] ?? [];
  return (
    <Conversation className="pv-message-editor">
      <Message from="user">
        <EditableContent
          text={question}
          onSend={(text) => {
            setVersions([...versions, [text, t.other]]);
            setCurrent(versions.length + 1);
          }}
        />
        <MessageVersions
          current={current}
          count={versions.length}
          onCurrentChange={setCurrent}
        />
      </Message>
      <Message from="agent">
        <MessageContent>{answer}</MessageContent>
      </Message>
    </Conversation>
  );
}

export default function MessageEditorDemo() {
  const t = useTexts(texts);
  return (
    <DemoSection
      title={t.scene}
      props={["EditableContent", "MessageVersions"]}
      note={t.sceneNote}
    >
      <Changed />
    </DemoSection>
  );
}
