import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Toast,
  ToastProvider,
  ToastStack,
  useToast,
} from "../../registry/ui/toast";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";

export const meta: DemoMeta = { title: "轻提示", group: "浮层", order: 9 };

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

function Imperative() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <>
      <DemoRow label="内容">
        <Button
          tone="secondary"
          onClick={() => toast.add({ description: "リンクをコピーしました" })}
        >
          一行
        </Button>
        <Button
          tone="secondary"
          onClick={() =>
            toast.add({
              title: "議事録を共有しました",
              description:
                "参加者 6 名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。",
            })
          }
        >
          标题与说明
        </Button>
        <Button
          tone="secondary"
          onClick={() => {
            toast.add({
              description: `アクションアイテムを ${count} 件追加しました`,
            });
            setCount(count + 1);
          }}
        >
          连续多条
        </Button>
      </DemoRow>
      <DemoRow label="色调">
        <Button
          tone="secondary"
          onClick={() =>
            toast.add({ type: "success", description: "変更を保存しました" })
          }
        >
          success
        </Button>
        <Button
          tone="secondary"
          onClick={() =>
            toast.add({
              type: "danger",
              priority: "high",
              timeout: 0,
              title: "保存できませんでした",
              description: "通信が切れています。接続を確認してください。",
            })
          }
        >
          danger（不自动消失）
        </Button>
      </DemoRow>
      <DemoRow label="操作">
        <Button
          tone="secondary"
          onClick={() => {
            const id = toast.add({
              description: "議題「来期の採用計画」を削除しました",
              actionProps: {
                children: "元に戻す",
                onClick: () => {
                  toast.close(id);
                  toast.add({ type: "success", description: "元に戻しました" });
                },
              },
            });
          }}
        >
          带撤销按钮
        </Button>
        <Button
          tone="secondary"
          onClick={() => {
            void toast.promise(wait(1800), {
              loading: "要約を作成しています…",
              success: "要約を作成しました",
              error: "要約を作成できませんでした",
            });
          }}
        >
          Promise
        </Button>
      </DemoRow>
    </>
  );
}

export default function ToastDemo() {
  const [failed, setFailed] = useState(false);
  const [legacy, setLegacy] = useState(false);
  return (
    <ToastProvider>
      <DemoSection
        title="命令式"
        note="useToast()：add / update / close / promise。悬停时计时暂停，可向右或向下滑走"
      >
        <Imperative />
      </DemoSection>

      <DemoSection
        title="声明式"
        note="<Toast> 渲染期间一直显示，卸载即淡出；与状态绑定的错误提示用它"
      >
        <DemoRow label="跟随状态">
          <Button tone="secondary" onClick={() => setFailed(!failed)}>
            {failed ? "エラーを解消する" : "エラーを起こす"}
          </Button>
          {failed && (
            <Toast
              urgent
              tone="danger"
              action={
                <Button
                  tone="ghost"
                  size="compact"
                  leading={<Icon icon={RotateCcw} />}
                  onClick={() => setFailed(false)}
                >
                  再試行
                </Button>
              }
              onClose={() => setFailed(false)}
            >
              チェックリストを更新できませんでした
            </Toast>
          )}
        </DemoRow>
        <DemoRow label="旧写法">
          <Button tone="secondary" onClick={() => setLegacy(!legacy)}>
            ToastStack
          </Button>
          {legacy && (
            <ToastStack>
              <Toast urgent onClose={() => setLegacy(false)}>
                録音を開始できませんでした。マイクの権限を確認してください。
              </Toast>
            </ToastStack>
          )}
        </DemoRow>
      </DemoSection>
    </ToastProvider>
  );
}
