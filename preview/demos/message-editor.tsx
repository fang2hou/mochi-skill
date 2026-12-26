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
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メッセージの編集", zh: "编辑消息", en: "Message editor" },
  group: "agents",
  order: 26,
};

const texts = defineTexts({
  ja: {
    basic: "その場で直す",
    basicNote: "鉛筆を押すと直せます。Enterで送り、Escapeで取りやめます。",
    versions: "版を行き来する",
    scene: "直して送り直す",
    sceneNote: "前の版と、そのときの回答にも戻れます。",
    first: "出張の費用を教えてください。",
    firstAnswer: "交通費と宿泊費は、実費を支給します。",
    second: "出張の宿泊費に上限はありますか？",
    secondAnswer: "はい。1泊につき12,000円までです。",
    other: "書き直した内容への回答が、ここに表示されます。",
  },
  zh: {
    basic: "原处修改",
    basicNote: "点铅笔即可修改，按 Enter 发送，按 Escape 取消。",
    versions: "切换版本",
    scene: "修改后重新发送",
    sceneNote: "可以回到之前的版本和当时的回答。",
    first: "请说一下出差的费用。",
    firstAnswer: "交通费和住宿费按实际金额报销。",
    second: "出差住宿有金额上限吗？",
    secondAnswer: "有，每晚最多 500 元。",
    other: "对修改后内容的回答会显示在这里。",
  },
  en: {
    basic: "Edit in place",
    basicNote: "Press the pencil; Enter sends, Escape leaves it as it was.",
    versions: "Between versions",
    scene: "Change it and send it again",
    sceneNote: "Earlier versions stay within reach, with the answers they had.",
    first: "What are the rules for travel costs?",
    firstAnswer: "Travel and hotels are paid back at cost.",
    second: "Is there a limit for hotels?",
    secondAnswer: "Yes, £110 a night.",
    other: "The answer to what you have changed appears here.",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [text, setText] = useState(t.first);
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent text={text} onSend={setText} />
      </Message>
    </Conversation>
  );
}

function Versions() {
  const [current, setCurrent] = useState(2);
  return (
    <MessageVersions current={current} count={3} onCurrentChange={setCurrent} />
  );
}

function SendAgain() {
  const t = useTexts(texts);
  const [versions, setVersions] = useState([
    { question: t.first, answer: t.firstAnswer },
    { question: t.second, answer: t.secondAnswer },
  ]);
  const [current, setCurrent] = useState(2);
  const shown = versions[current - 1];
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent
          text={shown?.question ?? ""}
          onSend={(question) => {
            setVersions([...versions, { question, answer: t.other }]);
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
        <MessageContent>{shown?.answer}</MessageContent>
      </Message>
    </Conversation>
  );
}

export default function MessageEditorDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.versions} of={Versions} />
      <Example title={t.scene} note={t.sceneNote} of={SendAgain} />
    </Examples>
  );
}
