import { AtSign, FileUp, Images, Paperclip, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { IconButton } from "../../registry/ui/button";
import { Composer } from "../../registry/ui/composer";
import { ContextMeter } from "../../registry/ui/context-meter";
import { DictationButton } from "../../registry/ui/dictation";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { ModelPicker } from "../../registry/ui/model-picker";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./composer.css";

export const meta: DemoMeta = {
  title: { ja: "メッセージの入力", zh: "消息输入框", en: "Composer" },
  group: "agents",
  order: 2,
};

const texts = defineTexts({
  ja: {
    scene: "書いて送る",
    sceneNote:
      "Enterで送信、Shiftを押しながらEnterで改行します。変換を確定するEnterでは送りません。",
    nothing: "送った内容がここに表示されます。",
    withFiles: "ファイルを添えて",
    filesNote:
      "クリップで選ぶほか、文章の欄に貼り付けたり、枠の上にドロップしたりできます。画像は縮小して表示します。",
    model: "モデルを選んで送る",
    modelNote:
      "送る前に答え方を選べます。輪は、この会話で使った容量を表しています。",
    models: [
      ["standard", "標準", "ふだんの仕事に向いています"],
      ["fast", "高速", "短い質問にすぐ答えます"],
      ["deep", "熟考", "込み入った課題に時間をかけます"],
    ],
    efforts: [
      ["short", "短め"],
      ["medium", "ふつう"],
      ["long", "長め"],
    ],
    conversation: "これまでの会話",
    documents: "添付ファイル",
    working: "作業中",
    workingNote:
      "送信ボタンが停止ボタンに変わります。次の依頼は書きためておけます。",
    voice: "声で話す",
    voiceNote:
      "マイクは送信ボタンの隣に置きます。何も書いていない間は、送信ボタンの場所から音声での会話を始められます。",
    talks: "ここで音声での会話に切り替わります。",
    grows: "長い文章",
    growsNote: "決めた行数まで伸び、そこから先は中でスクロールします。",
    disabled: "無効",
    closed: "この会話は終了しました",
    attach: "ファイルを添付",
    more: "追加",
    upload: "パソコンから選ぶ",
    pictures: "写真を選ぶ",
    mention: "社内の人に知らせる",
    compare: "2社の見積もりを比べて、違いを表にまとめてください。",
    next: "終わったら、田村さんにも送れる短い要約を付けてください。",
    long: "来週の営業会議で使う資料を準備しています。\n先月の売上を地域ごとにまとめて、前の年の同じ月と比べてください。\n特に関西は大口の契約が2件あったので、それを除いた数字も並べてほしいです。\n表は1枚に収めて、数字の単位は百万円にそろえてください。\n最後に、部長から聞かれそうな質問を3つ挙げて、それぞれ短い答えも考えてください。",
    files: ["見積書_東和設備.pdf", "見積書_みなと工業_改訂2.pdf"],
  },
  zh: {
    scene: "输入并发送",
    sceneNote:
      "按 Enter 发送，Shift + Enter 换行。用拼音选字时按下的 Enter 不会发送。",
    nothing: "发送的内容会显示在这里。",
    withFiles: "带上文件",
    filesNote:
      "可以点回形针选择，也可以粘贴到输入框里，或拖到框上松开。图片会显示缩略图。",
    model: "选好模型再发送",
    modelNote: "发送前可以选择回答的方式。圆环表示这次对话已经用掉的空间。",
    models: [
      ["standard", "标准", "适合日常工作"],
      ["fast", "快速", "简短的问题马上回答"],
      ["deep", "深思", "遇到复杂的问题多花些时间"],
    ],
    efforts: [
      ["short", "较短"],
      ["medium", "适中"],
      ["long", "较长"],
    ],
    conversation: "此前的对话",
    documents: "附件",
    working: "执行中",
    workingNote: "发送按钮变成停止按钮，下一条要求可以先写好。",
    voice: "用语音",
    voiceNote:
      "麦克风放在发送按钮旁边。还没有输入内容时，发送按钮的位置可以直接开始语音对话。",
    talks: "这时会切换到语音对话。",
    grows: "较长的内容",
    growsNote: "先长到设定的行数，再在里面滚动。",
    disabled: "禁用",
    closed: "这个对话已经结束",
    attach: "添加文件",
    more: "添加",
    upload: "从电脑选择",
    pictures: "选择图片",
    mention: "通知同事",
    compare: "请比较这两家的报价，把不同的地方整理成表格。",
    next: "做完以后，再写一段可以直接发给陈立群的简短说明。",
    long: "我在准备下周销售会议的材料。\n请把上个月的销售额按地区汇总，并和去年同期比较。\n华东有两笔大额合同，请另外列出扣除这两笔之后的数字。\n表格控制在一页以内，单位统一用万元。\n最后请想三个经理可能会问的问题，并各写一句简短的回答。",
    files: ["报价单_东和设备.pdf", "报价单_海港工业_第2版.pdf"],
  },
  en: {
    scene: "Write and send",
    sceneNote:
      "Enter sends, and Shift with Enter breaks the line. The Enter that confirms Japanese, Chinese or Korean input never sends.",
    nothing: "What you send appears here.",
    withFiles: "With files",
    filesNote:
      "Choose them with the paper clip, paste them into the text, or drop them on the box. Pictures show as thumbnails.",
    model: "With a choice of model",
    modelNote:
      "Choose how it answers before you send. The ring shows how much room the conversation has used.",
    models: [
      ["standard", "Standard", "For everyday work"],
      ["fast", "Fast", "Quick answers to short questions"],
      ["deep", "Thorough", "Takes its time over difficult work"],
    ],
    efforts: [
      ["short", "Brief"],
      ["medium", "Normal"],
      ["long", "Long"],
    ],
    conversation: "The conversation so far",
    documents: "Attached files",
    working: "While it works",
    workingNote:
      "The send button becomes a stop button, and you can already write what comes next.",
    voice: "With a voice",
    voiceNote:
      "The microphone stands beside send. While nothing is written, a conversation by voice starts from the place of send.",
    talks: "The conversation by voice would start now.",
    grows: "A long text",
    growsNote: "It grows to the last row allowed, then scrolls inside.",
    disabled: "Disabled",
    closed: "This conversation is closed",
    attach: "Attach a file",
    more: "Add",
    upload: "Choose from this computer",
    pictures: "Choose pictures",
    mention: "Let a colleague know",
    compare:
      "Please compare these two quotes and put the differences in a table.",
    next: "When you’re done, add a short summary I can forward to James.",
    long: "I’m preparing for next week’s sales meeting.\nPlease add up last month’s sales by region and compare them with the same month last year.\nThe north had two very large contracts, so show the figures without those as well.\nKeep the table to one page, with all amounts in thousands.\nThen think of three questions our director is likely to ask, with a short answer to each.",
    files: ["Quote Harbour Works.pdf", "Quote Towa Facilities rev 2.pdf"],
  },
});

function Tools({ onAttach }: { readonly onAttach?: () => void }) {
  const t = useTexts(texts);
  return (
    <>
      <IconButton
        label={t.attach}
        size="small"
        tone="plain"
        tooltipSide="top"
        onClick={onAttach}
      >
        <Icon icon={Paperclip} />
      </IconButton>
      <Menu>
        <MenuTrigger
          render={
            <IconButton
              label={t.more}
              size="small"
              tone="plain"
              tooltipSide="top"
            >
              <Icon icon={Plus} />
            </IconButton>
          }
        />
        <MenuContent align="start" label={t.more}>
          <MenuItem>
            <Icon icon={FileUp} />
            {t.upload}
          </MenuItem>
          <MenuItem>
            <Icon icon={Images} />
            {t.pictures}
          </MenuItem>
          <MenuItem>
            <Icon icon={AtSign} />
            {t.mention}
          </MenuItem>
        </MenuContent>
      </Menu>
    </>
  );
}

interface SentFile {
  readonly id: number;
  readonly name: string;
  readonly bytes: number;
  readonly thumbnail?: string;
}

function WithFiles() {
  const t = useTexts(texts);
  const chooser = useRef<HTMLInputElement>(null);
  const nextId = useRef(t.files.length);
  const pictures = useRef<string[]>([]);
  const [files, setFiles] = useState<readonly SentFile[]>(() =>
    t.files.map((name, id) => ({ id, name, bytes: 184_000 + id * 91_000 })),
  );
  useEffect(
    () => () => {
      for (const address of pictures.current) URL.revokeObjectURL(address);
    },
    [],
  );
  const add = (added: readonly File[]) => {
    const shown = added.map((file): SentFile => {
      const id = nextId.current++;
      const { name, size: bytes } = file;
      if (!file.type.startsWith("image/")) return { id, name, bytes };
      const thumbnail = URL.createObjectURL(file);
      pictures.current.push(thumbnail);
      return { id, name, bytes, thumbnail };
    });
    setFiles((list) => [...list, ...shown]);
  };
  return (
    <>
      <input
        ref={chooser}
        type="file"
        multiple
        hidden
        onChange={(event) => {
          add([...(event.target.files ?? [])]);
          event.target.value = "";
        }}
      />
      <Composer
        className="pv-composer"
        defaultValue={t.compare}
        onSend={() => setFiles([])}
        onFiles={add}
        attachments={
          <AttachmentList>
            {files.map(({ id, name, bytes, thumbnail }) => (
              <Attachment
                key={id}
                size="compact"
                name={name}
                bytes={bytes}
                thumbnail={thumbnail}
                onRemove={() =>
                  setFiles((list) => list.filter((file) => file.id !== id))
                }
              />
            ))}
          </AttachmentList>
        }
        tools={<Tools onAttach={() => chooser.current?.click()} />}
      />
    </>
  );
}

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

function WithModel() {
  const t = useTexts(texts);
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <Composer
      className="pv-composer"
      onSend={() => undefined}
      tools={
        <>
          <ModelPicker
            models={optionsOf(t.models)}
            model={model}
            onModelChange={setModel}
            efforts={optionsOf(t.efforts)}
            effort={effort}
            onEffortChange={setEffort}
          />
          <ContextMeter
            align="start"
            used={84_000}
            limit={200_000}
            parts={[
              [t.conversation, 52_000],
              [t.documents, 32_000],
            ]}
          />
        </>
      }
    />
  );
}

function Working() {
  const t = useTexts(texts);
  const [working, setWorking] = useState(true);
  return (
    <Composer
      className="pv-composer"
      working={working}
      defaultValue={t.next}
      onSend={() => setWorking(true)}
      onStop={() => setWorking(false)}
      tools={<Tools />}
    />
  );
}

function WithVoice() {
  const t = useTexts(texts);
  const [talks, setTalks] = useState(false);
  return (
    <>
      <Composer
        className="pv-composer"
        onSend={() => setTalks(false)}
        onTalk={() => setTalks(true)}
        voice={<DictationButton />}
        tools={<Tools />}
      />
      <p className="pv-composer-sent" aria-live="polite">
        {talks && t.talks}
      </p>
    </>
  );
}

export default function ComposerDemo() {
  const t = useTexts(texts);
  const [sent, setSent] = useState<string>();
  return (
    <>
      <DemoSection title={t.scene} props={["onSend"]} note={t.sceneNote}>
        <Composer className="pv-composer" onSend={setSent} tools={<Tools />} />
        <p className="pv-composer-sent" aria-live="polite">
          {sent ?? t.nothing}
        </p>
      </DemoSection>
      <DemoSection
        title={t.withFiles}
        props={["attachments", "onFiles"]}
        note={t.filesNote}
      >
        <WithFiles />
      </DemoSection>
      <DemoSection title={t.model} props={["tools"]} note={t.modelNote}>
        <WithModel />
      </DemoSection>
      <DemoSection
        title={t.working}
        props={["working", "onStop"]}
        note={t.workingNote}
      >
        <Working />
      </DemoSection>
      <DemoSection
        title={t.voice}
        props={["voice", "onTalk"]}
        note={t.voiceNote}
      >
        <WithVoice />
      </DemoSection>
      <DemoSection title={t.grows} props={["maxRows"]} note={t.growsNote}>
        <Composer
          className="pv-composer"
          maxRows={5}
          defaultValue={t.long}
          onSend={() => undefined}
          tools={<Tools />}
        />
      </DemoSection>
      <DemoSection title={t.disabled} props={["disabled"]}>
        <Composer
          className="pv-composer"
          disabled
          placeholder={t.closed}
          onSend={() => undefined}
        />
      </DemoSection>
    </>
  );
}
