import { useState } from "react";
import { Facts } from "../../registry/ui/facts";
import { type ChangedFile, FileChanges } from "../../registry/ui/file-changes";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./file-changes.css";

export const meta: DemoMeta = {
  title: { ja: "変更したファイル", zh: "文件改动", en: "File changes" },
  group: "agents",
  order: 15,
};

interface FileTexts {
  readonly documents: string;
  readonly documentsNote: string;
  readonly opened: string;
  readonly nothing: string;
  readonly site: string;
  readonly siteNote: string;
  readonly files: readonly ChangedFile[];
}

const texts = defineTexts<FileTexts>({
  ja: {
    documents: "書類の変更",
    documentsNote:
      "フォルダーは押すと畳めます。ファイルを押したときに何を開くかは、使う側で決めます。",
    opened: "開いたファイル",
    nothing: "まだ何も開いていません。",
    site: "押せない一覧",
    siteNote: "見せるだけのときは、ファイルはボタンになりません。",
    files: [
      {
        path: "契約/2027年度/業務委託契約書.docx",
        added: 24,
        removed: 9,
      },
      {
        path: "契約/2027年度/秘密保持契約書_みなと工業_改訂版_第4版.docx",
        change: "added",
        added: 86,
      },
      { path: "議事録/12月定例.md", added: 12, removed: 3 },
      { path: "議事録/12月定例_下書き.md", change: "deleted", removed: 41 },
      { path: "今月の予定.xlsx", added: 5 },
    ],
  },
  zh: {
    documents: "文档改动",
    documentsNote: "点击文件夹可以收起。点击文件后打开什么，由使用方决定。",
    opened: "打开的文件",
    nothing: "还没有打开文件。",
    site: "只看不点的列表",
    siteNote: "只用来展示时，文件不会变成按钮。",
    files: [
      { path: "合同/2027年度/业务外包合同.docx", added: 24, removed: 9 },
      {
        path: "合同/2027年度/保密协议_海港工业股份有限公司_修订稿_第4版.docx",
        change: "added",
        added: 86,
      },
      { path: "会议纪要/12月例会.md", added: 12, removed: 3 },
      { path: "会议纪要/12月例会_草稿.md", change: "deleted", removed: 41 },
      { path: "本月安排.xlsx", added: 5 },
    ],
  },
  en: {
    documents: "Changed documents",
    documentsNote:
      "Press a folder to close it. What opens when a file is pressed is up to you.",
    opened: "Opened",
    nothing: "Nothing has been opened yet.",
    site: "A list to look at",
    siteNote: "Without something to open, the files are not buttons.",
    files: [
      { path: "Contracts/2027/Service agreement.docx", added: 24, removed: 9 },
      {
        path: "Contracts/2027/Confidentiality agreement Harbour Works revised v4.docx",
        change: "added",
        added: 86,
      },
      { path: "Minutes/December meeting.md", added: 12, removed: 3 },
      {
        path: "Minutes/December meeting draft.md",
        change: "deleted",
        removed: 41,
      },
      { path: "This month.xlsx", added: 5 },
    ],
  },
});

const siteFiles: readonly ChangedFile[] = [
  { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
  { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
  { path: "site/styles/form.css", added: 9, removed: 4 },
];

export default function FileChangesDemo() {
  const t = useTexts(texts);
  const [opened, setOpened] = useState<string>();
  return (
    <>
      <DemoSection
        title={t.documents}
        props={["files", "onOpenFile"]}
        note={t.documentsNote}
      >
        <FileChanges
          files={t.files}
          onOpenFile={(file) => setOpened(file.path)}
        />
        <p className="pv-file-changes-opened" aria-live="polite">
          {opened === undefined ? (
            t.nothing
          ) : (
            <Facts items={[t.opened, opened]} />
          )}
        </p>
      </DemoSection>
      <DemoSection title={t.site} props={["files"]} note={t.siteNote}>
        <FileChanges files={siteFiles} />
      </DemoSection>
    </>
  );
}
