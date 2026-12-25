import { AtSign, FileUp, Images, Paperclip, Plus } from "lucide-react";
import { useState } from "react";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { IconButton } from "../../registry/ui/button";
import { Composer } from "../../registry/ui/composer";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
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
    filesNote: "クリップを押すと、もう1つ添えられます。",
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
    files: [
      "見積書_東和設備.pdf",
      "見積書_みなと工業_改訂2.pdf",
      "比較の条件.xlsx",
    ],
  },
  zh: {
    scene: "输入并发送",
    sceneNote:
      "按 Enter 发送，Shift + Enter 换行。用拼音选字时按下的 Enter 不会发送。",
    nothing: "发送的内容会显示在这里。",
    withFiles: "带上文件",
    filesNote: "点击回形针，可以再加一个。",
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
    files: [
      "报价单_东和设备.pdf",
      "报价单_海港工业_第2版.pdf",
      "比较条件.xlsx",
    ],
  },
  en: {
    scene: "Write and send",
    sceneNote:
      "Enter sends, and Shift with Enter breaks the line. The Enter that confirms Japanese, Chinese or Korean input never sends.",
    nothing: "What you send appears here.",
    withFiles: "With files",
    filesNote: "Press the paper clip to add another one.",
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
    files: [
      "Quote Harbour Works.pdf",
      "Quote Towa Facilities rev 2.pdf",
      "Criteria.xlsx",
    ],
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

function WithFiles() {
  const t = useTexts(texts);
  const [shown, setShown] = useState<readonly number[]>([0, 1]);
  const next = t.files.findIndex((_, index) => !shown.includes(index));
  return (
    <Composer
      className="pv-composer"
      defaultValue={t.compare}
      onSend={() => setShown([])}
      attachments={
        <AttachmentList>
          {shown.map((index) => (
            <Attachment
              key={index}
              size="compact"
              name={t.files[index] ?? ""}
              bytes={184_000 + index * 91_000}
              onRemove={() =>
                setShown((list) => list.filter((each) => each !== index))
              }
            />
          ))}
        </AttachmentList>
      }
      tools={
        <Tools
          onAttach={() => {
            if (next >= 0) setShown([...shown, next]);
          }}
        />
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
        props={["attachments", "tools"]}
        note={t.filesNote}
      >
        <WithFiles />
      </DemoSection>
      <DemoSection
        title={t.working}
        props={["working", "onStop"]}
        note={t.workingNote}
      >
        <Working />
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
