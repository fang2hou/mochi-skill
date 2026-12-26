import{Bn as e,Gc as t,Kc as n,Ms as r,Vn as i,ci as a,mr as o,oi as s,pr as c,uc as l}from"./index-DxttYhgb.js";var u=n(t(),1),d=l(),f={title:{ja:`添付ファイル`,zh:`附件`,en:`Attachment`},group:`agents`,order:5},p=s({ja:{sizes:`大きさ`,sizesNote:`長い名前は途中を省きます。末尾の版数や日付と拡張子は必ず残ります。`,picture:`画像`,states:`状態`,ready:`添付済み`,uploading:`アップロード中`,preparing:`準備中`,failed:`失敗`,scene:`資料をまとめて添える`,sceneNote:`読み込みの途中でも外せます。`,restore:`もう一度試す`,tooLarge:`20MBを超えています`,contract:`業務委託契約書.pdf`,expenses:`2026年度下期_営業部_経費精算一覧_確定版_第3版.xlsx`,slides:`取締役会説明資料.pptx`,recording:`12月22日_定例会議の録音.m4a`,photo:`会議室のホワイトボード.jpg`,archive:`過去3年分の請求書.zip`},zh:{sizes:`尺寸`,sizesNote:`名称过长时省略中间，末尾的版本、日期和扩展名始终保留。`,picture:`图片`,states:`状态`,ready:`已添加`,uploading:`正在上传`,preparing:`准备中`,failed:`失败`,scene:`一次添加几份材料`,sceneNote:`上传过程中也可以移除。`,restore:`再试一次`,tooLarge:`超过 20 MB`,contract:`业务外包合同.pdf`,expenses:`2026年下半年_华东销售部_差旅费报销明细汇总_定稿_第3版.xlsx`,slides:`董事会汇报材料.pptx`,recording:`12月22日例会录音.m4a`,photo:`会议室白板照片.jpg`,archive:`近三年的发票.zip`},en:{sizes:`Sizes`,sizesNote:`A long name gives way in the middle, so the version, the date and the extension at its end stay.`,picture:`Picture`,states:`States`,ready:`Attached`,uploading:`Uploading`,preparing:`Getting ready`,failed:`Failed`,scene:`Several files at once`,sceneNote:`A file can be removed while it is still on its way.`,restore:`Start again`,tooLarge:`Larger than 20 MB`,contract:`Service agreement.pdf`,expenses:`Travel expenses north region second half 2026 final v3.xlsx`,slides:`Board presentation.pptx`,recording:`Weekly meeting 22 December.m4a`,photo:`Meeting room whiteboard.jpg`,archive:`Invoices of the last three years.zip`}}),m=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cpath%20fill%3D%22%238fa3b0%22%20d%3D%22M0%200h64v64H0z%22%2F%3E%3Cpath%20fill%3D%22%23f7f5ef%22%20d%3D%22M6%2010h52v36H6z%22%2F%3E%3Cpath%20fill%3D%22%23f2c94c%22%20d%3D%22M12%2016h11v11H12z%22%2F%3E%3Cpath%20fill%3D%22%23e88a7d%22%20d%3D%22M27%2020h11v11H27z%22%2F%3E%3Cpath%20fill%3D%22%237fb69a%22%20d%3D%22M42%2015h11v11H42z%22%2F%3E%3Cpath%20stroke%3D%22%235b6b75%22%20stroke-width%3D%222%22%20d%3D%22M12%2036h30M12%2041h20%22%2F%3E%3Cpath%20fill%3D%22%236b5a4a%22%20d%3D%22M0%2052h64v12H0z%22%2F%3E%3C%2Fsvg%3E`,h=[`expenses`,`slides`,`recording`];function g(){let t=a(p),[n,o]=(0,u.useState)(h),[s,l]=(0,u.useState)(8);return(0,u.useEffect)(()=>{let e=window.setInterval(()=>l(e=>Math.min(100,e+7)),400);return()=>window.clearInterval(e)},[]),(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i,{children:h.filter(e=>n.includes(e)).map((n,r)=>{let i=s*(1.6-r*.3);return(0,d.jsx)(e,{name:t[n],bytes:324e4,progress:i<100?i:void 0,onRemove:()=>o(e=>e.filter(e=>e!==n))},n)})}),(0,d.jsx)(c,{children:(0,d.jsx)(r,{tone:`quiet`,size:`compact`,onClick:()=>{o(h),l(8)},children:t.restore})})]})}function _(){let t=a(p);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(o,{title:t.sizes,props:[`size`],note:t.sizesNote,code:{ja:`import { Attachment } from "./ui/attachment";

<Attachment name="業務委託契約書.pdf" bytes={842_000} />
<Attachment name="2026年度下期_営業部_経費精算一覧_確定版_第3版.xlsx" bytes={2_440_000} />

<Attachment size="compact" name="業務委託契約書.pdf" bytes={842_000} />
<Attachment size="compact" name="2026年度下期_営業部_経費精算一覧_確定版_第3版.xlsx" bytes={2_440_000} />`,zh:`import { Attachment } from "./ui/attachment";

<Attachment name="业务外包合同.pdf" bytes={842_000} />
<Attachment name="2026年下半年_华东销售部_差旅费报销明细汇总_定稿_第3版.xlsx" bytes={2_440_000} />

<Attachment size="compact" name="业务外包合同.pdf" bytes={842_000} />
<Attachment size="compact" name="2026年下半年_华东销售部_差旅费报销明细汇总_定稿_第3版.xlsx" bytes={2_440_000} />`,en:`import { Attachment } from "./ui/attachment";

<Attachment name="Service agreement.pdf" bytes={842_000} />
<Attachment name="Travel expenses north region second half 2026 final v3.xlsx" bytes={2_440_000} />

<Attachment size="compact" name="Service agreement.pdf" bytes={842_000} />
<Attachment size="compact" name="Travel expenses north region second half 2026 final v3.xlsx" bytes={2_440_000} />`},children:[(0,d.jsxs)(c,{name:`regular`,measure:`56px`,children:[(0,d.jsx)(e,{name:t.contract,bytes:842e3}),(0,d.jsx)(e,{name:t.expenses,bytes:244e4})]}),(0,d.jsxs)(c,{name:`compact`,measure:`40px`,children:[(0,d.jsx)(e,{size:`compact`,name:t.contract,bytes:842e3}),(0,d.jsx)(e,{size:`compact`,name:t.expenses,bytes:244e4})]})]}),(0,d.jsx)(o,{title:t.picture,props:[`thumbnail`],code:{ja:`import { Attachment } from "./ui/attachment";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}\`;

<Attachment
  name="会議室のホワイトボード.jpg"
  bytes={4_100_000}
  thumbnail={picture}
  onOpen={() => undefined}
/>
<Attachment
  size="compact"
  name="会議室のホワイトボード.jpg"
  bytes={4_100_000}
  thumbnail={picture}
  onRemove={() => undefined}
/>`,zh:`import { Attachment } from "./ui/attachment";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}\`;

<Attachment
  name="会议室白板照片.jpg"
  bytes={4_100_000}
  thumbnail={picture}
  onOpen={() => undefined}
/>
<Attachment
  size="compact"
  name="会议室白板照片.jpg"
  bytes={4_100_000}
  thumbnail={picture}
  onRemove={() => undefined}
/>`,en:`import { Attachment } from "./ui/attachment";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}\`;

<Attachment
  name="Meeting room whiteboard.jpg"
  bytes={4_100_000}
  thumbnail={picture}
  onOpen={() => undefined}
/>
<Attachment
  size="compact"
  name="Meeting room whiteboard.jpg"
  bytes={4_100_000}
  thumbnail={picture}
  onRemove={() => undefined}
/>`},children:(0,d.jsxs)(c,{children:[(0,d.jsx)(e,{name:t.photo,bytes:41e5,thumbnail:m,onOpen:()=>void 0}),(0,d.jsx)(e,{size:`compact`,name:t.photo,bytes:41e5,thumbnail:m,onRemove:()=>void 0})]})}),(0,d.jsxs)(o,{title:t.states,props:[`progress`,`failed`],code:{ja:`import { Attachment } from "./ui/attachment";

<Attachment
  name="会議室のホワイトボード.jpg"
  bytes={4_100_000}
  onOpen={() => undefined}
  onRemove={() => undefined}
/>
<Attachment
  size="compact"
  name="会議室のホワイトボード.jpg"
  bytes={4_100_000}
  onOpen={() => undefined}
  onRemove={() => undefined}
/>

<Attachment
  name="取締役会説明資料.pptx"
  progress={64}
  onRemove={() => undefined}
/>
<Attachment
  size="compact"
  name="取締役会説明資料.pptx"
  progress={64}
  onRemove={() => undefined}
/>

<Attachment
  name="12月22日_定例会議の録音.m4a"
  progress={null}
  onRemove={() => undefined}
/>

<Attachment
  name="過去3年分の請求書.zip"
  failed="20MBを超えています"
  onRemove={() => undefined}
/>
<Attachment
  name="業務委託契約書.pdf"
  failed
  onRetry={() => undefined}
  onRemove={() => undefined}
/>`,zh:`import { Attachment } from "./ui/attachment";

<Attachment
  name="会议室白板照片.jpg"
  bytes={4_100_000}
  onOpen={() => undefined}
  onRemove={() => undefined}
/>
<Attachment
  size="compact"
  name="会议室白板照片.jpg"
  bytes={4_100_000}
  onOpen={() => undefined}
  onRemove={() => undefined}
/>

<Attachment
  name="董事会汇报材料.pptx"
  progress={64}
  onRemove={() => undefined}
/>
<Attachment
  size="compact"
  name="董事会汇报材料.pptx"
  progress={64}
  onRemove={() => undefined}
/>

<Attachment
  name="12月22日例会录音.m4a"
  progress={null}
  onRemove={() => undefined}
/>

<Attachment
  name="近三年的发票.zip"
  failed="超过 20 MB"
  onRemove={() => undefined}
/>
<Attachment
  name="业务外包合同.pdf"
  failed
  onRetry={() => undefined}
  onRemove={() => undefined}
/>`,en:`import { Attachment } from "./ui/attachment";

<Attachment
  name="Meeting room whiteboard.jpg"
  bytes={4_100_000}
  onOpen={() => undefined}
  onRemove={() => undefined}
/>
<Attachment
  size="compact"
  name="Meeting room whiteboard.jpg"
  bytes={4_100_000}
  onOpen={() => undefined}
  onRemove={() => undefined}
/>

<Attachment
  name="Board presentation.pptx"
  progress={64}
  onRemove={() => undefined}
/>
<Attachment
  size="compact"
  name="Board presentation.pptx"
  progress={64}
  onRemove={() => undefined}
/>

<Attachment
  name="Weekly meeting 22 December.m4a"
  progress={null}
  onRemove={() => undefined}
/>

<Attachment
  name="Invoices of the last three years.zip"
  failed="Larger than 20 MB"
  onRemove={() => undefined}
/>
<Attachment
  name="Service agreement.pdf"
  failed
  onRetry={() => undefined}
  onRemove={() => undefined}
/>`},children:[(0,d.jsxs)(c,{label:t.ready,children:[(0,d.jsx)(e,{name:t.photo,bytes:41e5,onOpen:()=>void 0,onRemove:()=>void 0}),(0,d.jsx)(e,{size:`compact`,name:t.photo,bytes:41e5,onOpen:()=>void 0,onRemove:()=>void 0})]}),(0,d.jsxs)(c,{label:t.uploading,children:[(0,d.jsx)(e,{name:t.slides,progress:64,onRemove:()=>void 0}),(0,d.jsx)(e,{size:`compact`,name:t.slides,progress:64,onRemove:()=>void 0})]}),(0,d.jsx)(c,{label:t.preparing,children:(0,d.jsx)(e,{name:t.recording,progress:null,onRemove:()=>void 0})}),(0,d.jsxs)(c,{label:t.failed,children:[(0,d.jsx)(e,{name:t.archive,failed:t.tooLarge,onRemove:()=>void 0}),(0,d.jsx)(e,{name:t.contract,failed:!0,onRetry:()=>void 0,onRemove:()=>void 0})]})]}),(0,d.jsx)(o,{title:t.scene,props:[`AttachmentList`,`onRemove`],note:t.sceneNote,code:{ja:`import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Button } from "./ui/button";

const files = ["expenses", "slides", "recording"] as const;

function Uploads() {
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
      
        <Button
          tone="quiet"
          size="compact"
          onClick={() => {
            setShown(files);
            setProgress(8);
          }}
        >
          もう一度試す
        </Button>
      
    </>
  );
}

<Uploads />`,zh:`import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Button } from "./ui/button";

const files = ["expenses", "slides", "recording"] as const;

function Uploads() {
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
      
        <Button
          tone="quiet"
          size="compact"
          onClick={() => {
            setShown(files);
            setProgress(8);
          }}
        >
          再试一次
        </Button>
      
    </>
  );
}

<Uploads />`,en:`import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Button } from "./ui/button";

const files = ["expenses", "slides", "recording"] as const;

function Uploads() {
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
      
        <Button
          tone="quiet"
          size="compact"
          onClick={() => {
            setShown(files);
            setProgress(8);
          }}
        >
          Start again
        </Button>
      
    </>
  );
}

<Uploads />`},children:(0,d.jsx)(g,{})})]})}export{_ as default,f as meta};