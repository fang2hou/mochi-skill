import { AtSign, FileUp, Images, Paperclip, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { IconButton } from "../../registry/ui/button";
import { Composer } from "../../registry/ui/composer";
import { ContextMeter } from "../../registry/ui/context-meter";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { ModelPicker } from "../../registry/ui/model-picker";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メッセージの入力", zh: "消息输入框", en: "Composer" },
  group: "agents",
  order: 2,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    withTools: "ツールを並べる",
    toolsNote: "tools に渡したものが、入力欄の下の段に並びます。",
    file1: "見積書_東和設備.pdf",
    file2: "見積書_みなと工業_改訂2.pdf",
    standard: "標準",
    standardNote: "ふだんの仕事に向いています",
    fast: "高速",
    fastNote: "短い質問にすぐ答えます",
    deep: "熟考",
    deepNote: "込み入った課題に時間をかけます",
    brief: "短め",
    medium: "ふつう",
    full: "長め",
    sceneNote:
      "Enterで送信、Shiftを押しながらEnterで改行します。変換を確定するEnterでは送りません。",
    nothing: "送った内容がここに表示されます。",
    withFiles: "ファイルを添えて",
    filesNote:
      "クリップで選ぶほか、文章の欄に貼り付けたり、枠の上にドロップしたりできます。",
    model: "モデルを選んで送る",
    modelNote:
      "送る前に答え方を選べます。輪は、この会話で使った容量を表しています。",
    conversation: "これまでの会話",
    documents: "添付ファイル",
    working: "作業中",
    workingNote:
      "送信ボタンが停止ボタンに変わります。次の依頼は書きためておけます。",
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
  },
  zh: {
    basic: "基本用法",
    withTools: "放工具按钮",
    toolsNote: "传给 tools 的内容排在输入框下面一行。",
    file1: "报价单_东和设备.pdf",
    file2: "报价单_海港工业_第2版.pdf",
    standard: "标准",
    standardNote: "适合日常工作",
    fast: "快速",
    fastNote: "简短的问题马上回答",
    deep: "深思",
    deepNote: "遇到复杂的问题多花些时间",
    brief: "较短",
    medium: "适中",
    full: "较长",
    sceneNote:
      "按 Enter 发送，Shift + Enter 换行。用拼音选字时按下的 Enter 不会发送。",
    nothing: "发送的内容会显示在这里。",
    withFiles: "带上文件",
    filesNote: "可以点回形针选择，也可以粘贴到输入框里，或拖到框上松开。",
    model: "选好模型再发送",
    modelNote: "发送前可以选择回答的方式。圆环表示这次对话已经用掉的空间。",
    conversation: "此前的对话",
    documents: "附件",
    working: "执行中",
    workingNote: "发送按钮变成停止按钮，下一条要求可以先写好。",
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
  },
  en: {
    basic: "Basic",
    withTools: "With tools",
    toolsNote: "What you pass as tools stands in the row below the text.",
    file1: "Quote Harbour Works.pdf",
    file2: "Quote Towa Facilities rev 2.pdf",
    standard: "Standard",
    standardNote: "For everyday work",
    fast: "Fast",
    fastNote: "Quick answers to short questions",
    deep: "Thorough",
    deepNote: "Takes its time over difficult work",
    brief: "Brief",
    medium: "Normal",
    full: "Long",
    sceneNote:
      "Enter sends, and Shift with Enter breaks the line. The Enter that confirms Japanese, Chinese or Korean input never sends.",
    nothing: "What you send appears here.",
    withFiles: "With files",
    filesNote:
      "Choose them with the paper clip, paste them into the text, or drop them on the box.",
    model: "With a choice of model",
    modelNote:
      "Choose how it answers before you send. The ring shows how much room the conversation has used.",
    conversation: "The conversation so far",
    documents: "Attached files",
    working: "While it works",
    workingNote:
      "The send button becomes a stop button, and you can already write what comes next.",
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
  },
});

function Basic() {
  const t = useTexts(texts);
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 640 }}>
      <Composer onSend={setSent} />
      <p style={{ margin: 0, whiteSpace: "pre-wrap" }} aria-live="polite">
        {sent ?? t.nothing}
      </p>
    </div>
  );
}

function WithTools() {
  const t = useTexts(texts);
  return (
    <Composer
      onSend={(text) => console.log(text)}
      tools={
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
      }
      style={{ width: 640 }}
    />
  );
}

function WithFiles() {
  const t = useTexts(texts);
  const chooser = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState([
    new File(["-"], t.file1),
    new File(["-"], t.file2),
  ]);
  const add = (added: readonly File[]) => setFiles([...files, ...added]);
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
        defaultValue={t.compare}
        onSend={() => setFiles([])}
        onFiles={add}
        attachments={
          <AttachmentList>
            {files.map((file, index) => (
              <Attachment
                key={index}
                size="compact"
                name={file.name}
                onRemove={() => setFiles(files.filter((each) => each !== file))}
              />
            ))}
          </AttachmentList>
        }
        tools={
          <IconButton
            label={t.attach}
            size="small"
            tone="plain"
            tooltipSide="top"
            onClick={() => chooser.current?.click()}
          >
            <Icon icon={Paperclip} />
          </IconButton>
        }
        style={{ width: 640 }}
      />
    </>
  );
}

function WithModel() {
  const t = useTexts(texts);
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <Composer
      onSend={(text) => console.log(text, model, effort)}
      tools={
        <>
          <ModelPicker
            models={[
              { value: "standard", label: t.standard, note: t.standardNote },
              { value: "fast", label: t.fast, note: t.fastNote },
              { value: "deep", label: t.deep, note: t.deepNote },
            ]}
            model={model}
            onModelChange={setModel}
            efforts={[
              { value: "brief", label: t.brief },
              { value: "medium", label: t.medium },
              { value: "full", label: t.full },
            ]}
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
      style={{ width: 640 }}
    />
  );
}

function LongText() {
  const t = useTexts(texts);
  return (
    <Composer
      maxRows={5}
      defaultValue={t.long}
      onSend={(text) => console.log(text)}
      style={{ width: 640 }}
    />
  );
}

function Working() {
  const t = useTexts(texts);
  const [working, setWorking] = useState(true);
  return (
    <Composer
      working={working}
      defaultValue={t.next}
      onSend={() => setWorking(true)}
      onStop={() => setWorking(false)}
      style={{ width: 640 }}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Composer
      disabled
      placeholder={t.closed}
      onSend={(text) => console.log(text)}
      style={{ width: 640 }}
    />
  );
}

export default function ComposerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.sceneNote} of={Basic} />
      <Example title={t.withTools} note={t.toolsNote} of={WithTools} />
      <Example title={t.withFiles} note={t.filesNote} of={WithFiles} />
      <Example title={t.model} note={t.modelNote} of={WithModel} />
      <Example title={t.grows} note={t.growsNote} of={LongText} />
      <Example title={t.working} note={t.workingNote} of={Working} />
      <Example title={t.disabled} of={Disabled} />
    </Examples>
  );
}
