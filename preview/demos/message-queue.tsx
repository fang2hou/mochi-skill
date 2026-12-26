import { useRef, useState } from "react";
import { Composer } from "../../registry/ui/composer";
import {
  MessageQueue,
  type QueuedMessage,
} from "../../registry/ui/message-queue";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./message-queue.css";

export const meta: DemoMeta = {
  title: { ja: "送信待ち", zh: "待发消息", en: "Message queue" },
  group: "agents",
  order: 25,
};

const texts = defineTexts({
  ja: {
    scene: "回答を待つ間に書く",
    sceneNote:
      "作業中に送った文章は、入力欄の上で順番を待ちます。編集、取り消し、すぐ送ることができます。",
    first: "表の単位は万円にそろえてください。",
    second: "終わったら、田村さんに送る短い説明も書いてください。",
    draft: "去年の数字も並べてください。",
    sent: "送信しました：",
  },
  zh: {
    scene: "等待回答时继续写",
    sceneNote:
      "处理期间发出的内容会在输入框上方排队，可以编辑、移除，也可以立即发送。",
    first: "表格的单位请统一用万元。",
    second: "做完以后，再写一段发给陈立群的简短说明。",
    draft: "请把去年的数字也列出来。",
    sent: "已发送：",
  },
  en: {
    scene: "Write on while it answers",
    sceneNote:
      "What you send while it works waits its turn above the box. You can edit it, remove it or send it at once.",
    first: "Please show all amounts in thousands.",
    second: "Then add a short note I can send to James.",
    draft: "Put last year’s figures next to them.",
    sent: "Sent: ",
  },
});

export default function MessageQueueDemo() {
  const t = useTexts(texts);
  const nextId = useRef(2);
  const [queue, setQueue] = useState<readonly QueuedMessage[]>([
    { id: "0", text: t.first },
    { id: "1", text: t.second },
  ]);
  const [sent, setSent] = useState<string>();
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  const add = (text: string) =>
    setQueue((all) => [...all, { id: String(nextId.current++), text }]);
  return (
    <DemoSection
      title={t.scene}
      props={["messages", "onEdit", "onRemove", "onSendNow"]}
      note={t.sceneNote}
    >
      <div className="pv-message-queue">
        <MessageQueue
          messages={queue}
          onEdit={(id, text) =>
            setQueue((all) =>
              all.map((each) => (each.id === id ? { id, text } : each)),
            )
          }
          onRemove={remove}
          onSendNow={(id) => {
            setSent(queue.find((each) => each.id === id)?.text);
            remove(id);
          }}
        />
        <Composer
          working
          defaultValue={t.draft}
          onSend={add}
          onQueue={add}
          onStop={() => undefined}
        />
        <p className="pv-message-queue__sent" aria-live="polite">
          {sent !== undefined && t.sent + sent}
        </p>
      </div>
    </DemoSection>
  );
}
