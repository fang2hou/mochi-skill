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
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./portal-host.css";

export const meta: DemoMeta = { title: "另一个窗口", group: "浮层", order: 11 };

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
  return (
    <div className="pv-portal-scene">
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          経過時間
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>経過時間</PopoverTitle>
          <PopoverDescription>開始から 24 分が過ぎました。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          会議を終了
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>会議を終了しますか？</DialogTitle>
            <DialogDescription>録音を止めます。</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>戻る</DialogClose>
            <DialogClose render={<Button tone="danger" />}>
              終了する
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="操作" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            メモを書く
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            あとで確認
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="この窓の中に出ます">
        <Button tone="ghost">ヒント</Button>
      </Tooltip>
    </div>
  );
}

function Frame({ children }: { readonly children: ReactNode }) {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [body, setBody] = useState<HTMLElement>();
  useEffect(() => {
    const inner = frame?.contentDocument;
    if (!inner) return;
    dress(inner);
    setBody(inner.body);
  }, [frame]);
  return (
    <iframe ref={setFrame} className="pv-portal-frame" title="別のドキュメント">
      {body && createPortal(children, body)}
    </iframe>
  );
}

function Pip() {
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
        小窓で開く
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
  return (
    <>
      <DemoSection
        title="跟随触发器所在的文档"
        note="下面是一个 iframe：里面的气泡、对话框、菜单、提示都渲染在它自己的文档里，无需任何设置"
      >
        <DemoRow>
          <Frame>
            <Scene />
          </Frame>
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="Document Picture-in-Picture"
        note="PortalHost：把整棵树指向小窗的 body，没有触发器的浮层（受控对话框、轻提示）也会出现在那里"
      >
        <DemoRow>
          <Pip />
        </DemoRow>
      </DemoSection>
    </>
  );
}
