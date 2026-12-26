import { useState } from "react";
import { Facts } from "../../registry/ui/facts";
import { FileChanges } from "../../registry/ui/file-changes";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "変更したファイル", zh: "文件改动", en: "File changes" },
  group: "agents",
  order: 15,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote:
      "フォルダーは押すと畳めます。開く操作がなければ、ファイルはボタンになりません。",
    open: "ファイルを開く",
    openNote: "ファイルを押したときに何を開くかは、使う側で決めます。",
    opened: "開いたファイル",
    nothing: "まだ何も開いていません。",
    title: "見出しを変える",
    heading: "今回直したファイル",
    contract: "契約/2027年度/業務委託契約書.docx",
    secrecy: "契約/2027年度/秘密保持契約書_みなと工業_改訂版_第4版.docx",
    minutes: "議事録/12月定例.md",
    draft: "議事録/12月定例_下書き.md",
    month: "今月の予定.xlsx",
  },
  zh: {
    basic: "基本用法",
    basicNote: "点击文件夹可以收起；没有打开操作时，文件不会变成按钮。",
    open: "打开文件",
    openNote: "点击文件后打开什么，由使用方决定。",
    opened: "打开的文件",
    nothing: "还没有打开文件。",
    title: "自定标题",
    heading: "这次改过的文件",
    contract: "合同/2027年度/业务外包合同.docx",
    secrecy: "合同/2027年度/保密协议_海港工业股份有限公司_修订稿_第4版.docx",
    minutes: "会议纪要/12月例会.md",
    draft: "会议纪要/12月例会_草稿.md",
    month: "本月安排.xlsx",
  },
  en: {
    basic: "Basic",
    basicNote:
      "Press a folder to close it; without something to open, the files are not buttons.",
    open: "Opening a file",
    openNote: "What opens when a file is pressed is up to you.",
    opened: "Opened",
    nothing: "Nothing has been opened yet.",
    title: "A title of your own",
    heading: "Files changed this time",
    contract: "Contracts/2027/Service agreement.docx",
    secrecy:
      "Contracts/2027/Confidentiality agreement Harbour Works revised v4.docx",
    minutes: "Minutes/December meeting.md",
    draft: "Minutes/December meeting draft.md",
    month: "This month.xlsx",
  },
});

function Basic() {
  return (
    <FileChanges
      style={{ width: 560 }}
      files={[
        { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
        { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
        { path: "site/styles/form.css", added: 9, removed: 4 },
      ]}
    />
  );
}

function Openable() {
  const t = useTexts(texts);
  const [opened, setOpened] = useState<string>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-5)",
        width: 560,
      }}
    >
      <FileChanges
        files={[
          { path: t.contract, added: 24, removed: 9 },
          { path: t.secrecy, change: "added", added: 86 },
          { path: t.minutes, added: 12, removed: 3 },
          { path: t.draft, change: "deleted", removed: 41 },
          { path: t.month, added: 5 },
        ]}
        onOpenFile={(file) => setOpened(file.path)}
      />
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
        aria-live="polite"
      >
        {opened === undefined ? (
          t.nothing
        ) : (
          <Facts items={[t.opened, opened]} />
        )}
      </p>
    </div>
  );
}

function WithTitle() {
  const t = useTexts(texts);
  return (
    <FileChanges
      style={{ width: 560 }}
      title={t.heading}
      files={[{ path: t.minutes, added: 12, removed: 3 }]}
    />
  );
}

export default function FileChangesDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.open} note={t.openNote} of={Openable} />
      <Example title={t.title} of={WithTitle} />
    </Examples>
  );
}
