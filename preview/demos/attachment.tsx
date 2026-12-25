import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { Button } from "../../registry/ui/button";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "添付ファイル", zh: "附件", en: "Attachment" },
  group: "agents",
  order: 5,
};

const texts = defineTexts({
  ja: {
    sizes: "大きさ",
    sizesNote:
      "長い名前は途中を省きます。末尾の版数や日付と拡張子は必ず残ります。",
    picture: "画像",
    states: "状態",
    ready: "添付済み",
    uploading: "アップロード中",
    preparing: "準備中",
    failed: "失敗",
    scene: "資料をまとめて添える",
    sceneNote: "読み込みの途中でも外せます。",
    restore: "もう一度試す",
    tooLarge: "20MBを超えています",
    contract: "業務委託契約書.pdf",
    expenses: "2026年度下期_営業部_経費精算一覧_確定版_第3版.xlsx",
    slides: "取締役会説明資料.pptx",
    recording: "12月22日_定例会議の録音.m4a",
    photo: "会議室のホワイトボード.jpg",
    archive: "過去3年分の請求書.zip",
  },
  zh: {
    sizes: "尺寸",
    sizesNote: "名称过长时省略中间，末尾的版本、日期和扩展名始终保留。",
    picture: "图片",
    states: "状态",
    ready: "已添加",
    uploading: "正在上传",
    preparing: "准备中",
    failed: "失败",
    scene: "一次添加几份材料",
    sceneNote: "上传过程中也可以移除。",
    restore: "再试一次",
    tooLarge: "超过 20 MB",
    contract: "业务外包合同.pdf",
    expenses: "2026年下半年_华东销售部_差旅费报销明细汇总_定稿_第3版.xlsx",
    slides: "董事会汇报材料.pptx",
    recording: "12月22日例会录音.m4a",
    photo: "会议室白板照片.jpg",
    archive: "近三年的发票.zip",
  },
  en: {
    sizes: "Sizes",
    sizesNote:
      "A long name gives way in the middle, so the version, the date and the extension at its end stay.",
    picture: "Picture",
    states: "States",
    ready: "Attached",
    uploading: "Uploading",
    preparing: "Getting ready",
    failed: "Failed",
    scene: "Several files at once",
    sceneNote: "A file can be removed while it is still on its way.",
    restore: "Start again",
    tooLarge: "Larger than 20 MB",
    contract: "Service agreement.pdf",
    expenses: "Travel expenses north region second half 2026 final v3.xlsx",
    slides: "Board presentation.pptx",
    recording: "Weekly meeting 22 December.m4a",
    photo: "Meeting room whiteboard.jpg",
    archive: "Invoices of the last three years.zip",
  },
});

// A whiteboard with three notes, in place of a photograph.
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}`;

const files = ["expenses", "slides", "recording"] as const;

function Uploads() {
  const t = useTexts(texts);
  const [shown, setShown] = useState<readonly string[]>(files);
  const [progress, setProgress] = useState(8);
  useEffect(() => {
    const timer = window.setInterval(
      () => setProgress((value) => Math.min(100, value + 7)),
      400,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <>
      <AttachmentList>
        {files
          .filter((file) => shown.includes(file))
          .map((file, index) => {
            const share = progress * (1.6 - index * 0.3);
            return (
              <Attachment
                key={file}
                name={t[file]}
                bytes={3_240_000}
                progress={share < 100 ? share : undefined}
                onRemove={() =>
                  setShown((list) => list.filter((each) => each !== file))
                }
              />
            );
          })}
      </AttachmentList>
      <DemoRow>
        <Button
          tone="quiet"
          size="compact"
          onClick={() => {
            setShown(files);
            setProgress(8);
          }}
        >
          {t.restore}
        </Button>
      </DemoRow>
    </>
  );
}

export default function AttachmentDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection title={t.sizes} props={["size"]} note={t.sizesNote}>
        <DemoRow name="regular" measure="56px">
          <Attachment name={t.contract} bytes={842_000} />
          <Attachment name={t.expenses} bytes={2_440_000} />
        </DemoRow>
        <DemoRow name="compact" measure="40px">
          <Attachment size="compact" name={t.contract} bytes={842_000} />
          <Attachment size="compact" name={t.expenses} bytes={2_440_000} />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.picture} props={["thumbnail"]}>
        <DemoRow>
          <Attachment
            name={t.photo}
            bytes={4_100_000}
            thumbnail={picture}
            onOpen={() => undefined}
          />
          <Attachment
            size="compact"
            name={t.photo}
            bytes={4_100_000}
            thumbnail={picture}
            onRemove={() => undefined}
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.states} props={["progress", "failed"]}>
        <DemoRow label={t.ready}>
          <Attachment
            name={t.photo}
            bytes={4_100_000}
            onOpen={() => undefined}
            onRemove={() => undefined}
          />
          <Attachment
            size="compact"
            name={t.photo}
            bytes={4_100_000}
            onOpen={() => undefined}
            onRemove={() => undefined}
          />
        </DemoRow>
        <DemoRow label={t.uploading}>
          <Attachment
            name={t.slides}
            progress={64}
            onRemove={() => undefined}
          />
          <Attachment
            size="compact"
            name={t.slides}
            progress={64}
            onRemove={() => undefined}
          />
        </DemoRow>
        <DemoRow label={t.preparing}>
          <Attachment
            name={t.recording}
            progress={null}
            onRemove={() => undefined}
          />
        </DemoRow>
        <DemoRow label={t.failed}>
          <Attachment
            name={t.archive}
            failed={t.tooLarge}
            onRemove={() => undefined}
          />
          <Attachment
            name={t.contract}
            failed
            onRetry={() => undefined}
            onRemove={() => undefined}
          />
        </DemoRow>
      </DemoSection>
      <DemoSection
        title={t.scene}
        props={["AttachmentList", "onRemove"]}
        note={t.sceneNote}
      >
        <Uploads />
      </DemoSection>
    </>
  );
}
