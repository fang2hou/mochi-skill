import { Inbox } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { EmptyState } from "../../registry/ui/empty-state";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./empty-state.css";

const texts = defineTexts({
  ja: {
    done: "全部片づきました。ひと息どうぞ。",
    short: "ひと息どうぞ。",
    write: "メールを書く",
  },
  zh: {
    done: "都处理完了，歇一会儿吧。",
    short: "歇一会儿吧。",
    write: "写封邮件",
  },
  en: {
    done: "All done. Time for a break.",
    short: "All done.",
    write: "Write an email",
  },
});

export default function EmptyStateScene() {
  const t = useTexts(texts);
  const beat = useBeats(700);
  return (
    <Scene name="empty-state" beat={beat} ground="desk">
      <EmptyState
        className="pv-tray"
        icon={<Inbox size={64} strokeWidth={1.5} />}
        title={
          <>
            <span>{t.done}</span>
            <span>{t.short}</span>
          </>
        }
        actions={<Button tone="surface">{t.write}</Button>}
      />
    </Scene>
  );
}
