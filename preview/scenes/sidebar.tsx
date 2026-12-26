import {
  CalendarDays,
  Inbox,
  NotebookPen,
  Star,
  UsersRound,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "../../registry/ui/sidebar";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./sidebar.css";

const texts = defineTexts({
  ja: {
    inbox: "受信箱",
    today: "今日の予定",
    minutes: "議事録",
    members: "メンバー",
    starred: "スター付き",
  },
  zh: {
    inbox: "收件箱",
    today: "今日安排",
    minutes: "会议纪要",
    members: "成员",
    starred: "已加星标",
  },
  en: {
    inbox: "Inbox",
    today: "Today",
    minutes: "Minutes",
    members: "Members",
    starred: "Starred",
  },
});

export default function SidebarScene() {
  const t = useTexts(texts);
  const beat = useBeats(1300);
  return (
    <Scene name="sidebar" beat={beat} ground="desk">
      <SidebarProvider breakpoint={0}>
        <Sidebar className="pv-aside">
          <SidebarContent>
            <SidebarGroup>
              <SidebarItem icon={Inbox} trailing={3}>
                {t.inbox}
              </SidebarItem>
              <SidebarItem icon={CalendarDays} current={beat === 0}>
                {t.today}
              </SidebarItem>
              <SidebarItem icon={NotebookPen} current={beat === 1}>
                {t.minutes}
              </SidebarItem>
              <SidebarItem icon={UsersRound}>{t.members}</SidebarItem>
              <SidebarItem icon={Star}>{t.starred}</SidebarItem>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
      <div className="pv-aside__page">
        <i />
        <i />
        <i />
      </div>
    </Scene>
  );
}
