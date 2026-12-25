import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../registry/ui/dialog";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { PortalHost } from "../../registry/ui/portal-host";
import { Tooltip } from "../../registry/ui/tooltip";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./portal-host.css";

export const meta: DemoMeta = {
  title: { ja: "別ウィンドウ", zh: "另一个窗口", en: "Portal host" },
  group: "overlays",
  order: 11,
};

const texts = defineTexts({
  ja: {
    follows: "ボタンのある文書に開く",
    followsNote:
      "下は iframe です。中の重なる部品はすべて、設定なしでその文書の中に描かれます。",
    pipNote: "ボタンを持たない部品も、小窓の中に開きます。",
    elapsed: "経過時間",
    elapsedText: "開始から24分が過ぎました。",
    end: "会議を終了",
    endTitle: "会議を終了しますか？",
    endText: "録音を止めます。",
    back: "戻る",
    endIt: "終了する",
    actions: "操作",
    write: "メモを書く",
    later: "あとで確認",
    inWindow: "この窓の中に出ます",
    hint: "ヒント",
    other: "別のドキュメント",
    openPip: "小窓で開く",
  },
  zh: {
    follows: "跟随触发器所在的文档",
    followsNote:
      "下面是一个 iframe，里面的浮层都渲染在它自己的文档里，无需任何设置。",
    pipNote: "没有触发器的浮层也会出现在小窗里。",
    elapsed: "已用时间",
    elapsedText: "开始至今 24 分钟。",
    end: "结束会议",
    endTitle: "要结束会议吗？",
    endText: "将停止录音。",
    back: "返回",
    endIt: "结束",
    actions: "操作",
    write: "写备忘",
    later: "稍后确认",
    inWindow: "显示在这个窗口里",
    hint: "提示",
    other: "另一个文档",
    openPip: "在小窗中打开",
  },
  en: {
    follows: "In the document of its button",
    followsNote:
      "Below is an iframe. Everything that opens in it is drawn in its own document, with nothing to set up.",
    pipNote:
      "Parts without a button of their own open in the small window too.",
    elapsed: "Time elapsed",
    elapsedText: "24 minutes since the start.",
    end: "End meeting",
    endTitle: "End the meeting?",
    endText: "The recording stops.",
    back: "Back",
    endIt: "End",
    actions: "Actions",
    write: "Write a note",
    later: "Check later",
    inWindow: "Shown in this window",
    hint: "Hint",
    other: "Another document",
    openPip: "Open in a small window",
  },
});

const pictureInPicture = () =>
  "documentPictureInPicture" in window
    ? window.documentPictureInPicture
    : undefined;

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Scene() {
  const t = useTexts(texts);

  return (
    <div className="pv-portal-scene">
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          {t.elapsed}
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>{t.elapsed}</PopoverTitle>
          <PopoverDescription>{t.elapsedText}</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          {t.end}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.endTitle}</DialogTitle>
            <DialogDescription>{t.endText}</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>{t.back}</DialogClose>
            <DialogClose render={<Button tone="danger" />}>
              {t.endIt}
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label={t.actions} tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            {t.write}
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            {t.later}
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label={t.inWindow}>
        <Button tone="ghost">{t.hint}</Button>
      </Tooltip>
    </div>
  );
}

function Frame({ children }: { readonly children: ReactNode }) {
  const t = useTexts(texts);

  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [body, setBody] = useState<HTMLElement>();
  useEffect(() => {
    const inner = frame?.contentDocument;
    if (!inner) return;
    dress(inner);
    setBody(inner.body);
  }, [frame]);
  return (
    <iframe ref={setFrame} className="pv-portal-frame" title={t.other}>
      {body && createPortal(children, body)}
    </iframe>
  );
}

function Pip() {
  const t = useTexts(texts);

  const [body, setBody] = useState<HTMLElement>();
  const api = pictureInPicture();
  const open = async () => {
    if (api === undefined) return;
    const pip = await api.requestWindow({ width: 420, height: 320 });
    dress(pip.document);
    pip.addEventListener("pagehide", () => setBody(undefined));
    setBody(pip.document.body);
  };
  return (
    <>
      <Button
        tone="secondary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined || body !== undefined}
        onClick={() => void open()}
      >
        {t.openPip}
      </Button>
      {body &&
        createPortal(
          <PortalHost container={body}>
            <Scene />
          </PortalHost>,
          body,
        )}
    </>
  );
}

export default function PortalHostDemo() {
  const t = useTexts(texts);

  return (
    <>
      <DemoSection title={t.follows} note={t.followsNote}>
        <DemoRow>
          <Frame>
            <Scene />
          </Frame>
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="Document Picture-in-Picture"
        props={["PortalHost"]}
        note={t.pipNote}
      >
        <DemoRow>
          <Pip />
        </DemoRow>
      </DemoSection>
    </>
  );
}
