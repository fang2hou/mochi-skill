import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { useEffect, useState } from "react";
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
import { StableText } from "../../registry/ui/stable-text";
import { Surface } from "../../registry/ui/surface";
import { Tooltip } from "../../registry/ui/tooltip";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "別ウィンドウ", zh: "另一个窗口", en: "Portal host" },
  group: "overlays",
  order: 11,
};

const texts = defineTexts({
  ja: {
    pip: "いつも手前に出る小窓",
    follows: "ボタンのある文書に開く",
    followsNote:
      "下は iframe です。中の重なる部品はすべて、設定なしでその文書の中に描かれます。",
    pipNote:
      "ページの一部を、ほかのウィンドウより手前に残る小窓へ移します。メニューもヒントもダイアログも、後ろのページではなく小窓の中に開きます。",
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
    closePip: "ページに戻す",
    away: "小窓に出ています",
    missing: "このブラウザーは小窓に対応していません。",
  },
  zh: {
    pip: "始终在最前的小窗",
    follows: "跟随触发器所在的文档",
    followsNote:
      "下面是一个 iframe，里面的浮层都渲染在它自己的文档里，无需任何设置。",
    pipNote:
      "把页面的一部分移到始终在最前的小窗里。菜单、提示和对话框都在小窗里打开，而不是在后面的页面里。",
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
    closePip: "放回页面",
    away: "正在小窗中显示",
    missing: "这个浏览器不支持小窗。",
  },
  en: {
    pip: "A small window that stays in front",
    follows: "In the document of its button",
    followsNote:
      "Below is an iframe. Everything that opens in it is drawn in its own document, with nothing to set up.",
    pipNote:
      "A part of the page moves into a small window in front of all others. Its menus, tips and dialogs open there, not in the page behind.",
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
    closePip: "Bring back to the page",
    away: "Shown in the small window",
    missing: "This browser has no such windows.",
  },
});

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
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

function InAFrame() {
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
    <iframe
      ref={setFrame}
      title={t.other}
      style={{
        width: 560,
        maxWidth: "100%",
        height: 300,
        border: "1px solid var(--color-border)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
      }}
    >
      {body && createPortal(<Overlays />, body)}
    </iframe>
  );
}

function PictureInPictureWindow() {
  const t = useTexts(texts);
  const [small, setSmall] = useState<Window>();
  const api =
    "documentPictureInPicture" in window
      ? window.documentPictureInPicture
      : undefined;
  const open = async () => {
    if (api === undefined) return;
    const opened = await api.requestWindow({ width: 420, height: 320 });
    dress(opened.document);
    opened.addEventListener("pagehide", () => setSmall(undefined));
    setSmall(opened);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button
        tone="primary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined}
        onClick={() => (small ? small.close() : void open())}
      >
        <StableText
          current={small ? t.closePip : t.openPip}
          variants={[t.openPip, t.closePip]}
          align="center"
        />
      </Button>
      <Surface
        tone="subtle"
        radius="control"
        style={{
          display: "grid",
          placeItems: "center",
          width: "100%",
          minHeight: 144,
          color: "var(--color-text-2)",
        }}
      >
        {small ? t.away : <Overlays />}
      </Surface>
      {api === undefined && <span>{t.missing}</span>}
      {small &&
        createPortal(
          <PortalHost container={small.document.body}>
            <Overlays />
          </PortalHost>,
          small.document.body,
        )}
    </div>
  );
}

export default function PortalHostDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.pip} note={t.pipNote} of={PictureInPictureWindow} />
      <Example title={t.follows} note={t.followsNote} of={InAFrame} />
    </Examples>
  );
}
