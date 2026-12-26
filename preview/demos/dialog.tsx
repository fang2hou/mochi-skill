import {
  Archive,
  CalendarPlus,
  FileText,
  MoreHorizontal,
  Pencil,
  Plus,
  Share2,
  Upload,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  DialogTrigger,
} from "../../registry/ui/dialog";
import { Field, FieldLabel } from "../../registry/ui/field";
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
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { Textarea } from "../../registry/ui/textarea";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ダイアログ", zh: "对话框", en: "Dialog" },
  group: "overlays",
  order: 1,
};

const texts = defineTexts({
  ja: {
    line1: "見積もりは、利用者40名、契約1年を前提に作り直すことになりました。",
    line2: "導入は4月の第2週から始め、最初の2週間は営業部だけで使います。",
    line3:
      "既存の議事録は、直近1年分だけを移します。それより前のものは保管庫に残します。",
    line4: "権限は部門ごとに分け、管理者は各部門に1名ずつ置きます。",
    line5: "次回は3月12日。それまでに、情報システム部の確認を済ませます。",
    line6: "費用の承認は、来週の部長会で諮ります。資料は金曜までに用意します。",
    line7: "研修は2回に分け、1回目は基本の操作、2回目は検索と共有を扱います。",
    basicNote: "アイコン、見出し、説明、閉じるボタン、そして同じ幅のボタン。",
    controlled: "コードから開閉する",
    controlledNote: "open と onOpenChange を渡すと、開閉を自分で決められます。",
    input: "フォームを入れる",
    long: "長い内容",
    longNote: "見出しとボタンはそのまま、中身だけがスクロールします。",
    nested: "重ねて開く",
    locked: "作業中は閉じない",
    scene: "次の会議を決める",
    sceneNote:
      "ポップオーバー、ダイアログ、メニューを重ねても、Escape は上から一枚ずつ閉じます。",
    basic: "基本",
    inputNote: "背景をクリックしても閉じないので、書きかけの文は失われません。",
    lockedNote: "処理が終わるまで、Escape も閉じるボタンも効きません。",
    changing: "中身が変わる",
    changingNote:
      "開いているあいだに行が増減しても、高さはなめらかに変わります。",
    nestedNote:
      "Escape は一度に一枚だけ閉じ、フォーカスは開いたボタンに戻ります。",
    share: "議事録を共有",
    shareTitle: "議事録を共有しますか？",
    shareText: "参加者の全員に、決定事項と宿題をまとめたメールを送ります。",
    cancel: "キャンセル",
    shareIt: "共有する",
    write: "メモを書く",
    notes: "会議のメモ",
    notesText: "変換中の Escape は候補を閉じるだけで、この画面は閉じません。",
    topics: "話したいこと",
    topicsHint: "来期の予算と、導入の時期について",
    save: "保存する",
    importTerms: "用語集を取り込む",
    importTitle: "用語集を取り込みます",
    importing: "取り込んでいます。終わるまでこのままお待ちください。",
    importText: "128件の用語を追加します。同じ名前の用語は上書きされます。",
    importIt: "取り込む",
    setAgenda: "議題を決める",
    agenda: "議題",
    agendaText: "行が増えても、枠は跳ねずに伸びます。",
    item1: "前回の宿題の確認",
    item2: "見積もりの前提",
    item3: "導入までの日程",
    minutes: (count: number) => `${count}分`,
    fewer: "減らす",
    more: "議題を追加",
    read: "決定事項を読む",
    decisions: "決定事項",
    close: "閉じる",
    nextTime: "次回の予定",
    nextMeeting: "次回の会議",
    when: "3月12日の14:00から1時間",
    editDetails: "詳細を編集",
    topmost: "Escape は、いちばん上のものだけを閉じます。",
    quote: "見積もりの確認",
    actions: "操作",
    rename: "名前を変える",
    postpone: "次回に回す",
    callOff: "取り消す",
    callOffTitle: "会議を取り消しますか？",
    callOffText: "参加者に、取り消しの連絡が届きます。",
    back: "戻る",
  },
  zh: {
    line1: "报价按 40 名用户、合同一年重新制作。",
    line2: "4 月第二周开始上线，头两周只在销售部使用。",
    line3: "旧的会议纪要只迁移最近一年的，更早的留在档案库。",
    line4: "权限按部门划分，每个部门设一名管理员。",
    line5: "下次会议是 3 月 12 日，在此之前请信息系统部完成确认。",
    line6: "费用由下周的部长会审批，资料周五前备好。",
    line7: "培训分两次：第一次讲基本操作，第二次讲搜索与共享。",
    basicNote: "图标、标题、说明、关闭按钮，以及等宽的操作按钮。",
    controlled: "由代码控制开关",
    controlledNote: "传入 open 和 onOpenChange，就由你决定何时开关。",
    input: "放表单",
    long: "内容较长",
    longNote: "标题和按钮不动，只有内容滚动。",
    nested: "叠放",
    locked: "处理中不能关闭",
    scene: "安排下次会议",
    sceneNote: "气泡、对话框和菜单叠在一起时，Escape 从最上面一层层关闭。",
    basic: "基本用法",
    inputNote: "点击背景不会关闭，写到一半的内容不会丢。",
    lockedNote: "处理完成之前，Escape 和关闭按钮都无效。",
    changing: "内容变化",
    changingNote: "打开时内容增减，高度平滑过渡。",
    nestedNote: "Escape 一次只关一层，焦点回到打开它的按钮。",
    share: "分享会议纪要",
    shareTitle: "要分享会议纪要吗？",
    shareText: "会给所有参会人发送一封邮件，汇总决定与待办。",
    cancel: "取消",
    shareIt: "分享",
    write: "写备忘",
    notes: "会议备忘",
    notesText: "输入法组字时按 Escape 只会关闭候选，不会关闭这个窗口。",
    topics: "想讨论的事",
    topicsHint: "下一季度的预算，以及上线时间",
    save: "保存",
    importTerms: "导入术语表",
    importTitle: "导入术语表",
    importing: "正在导入，请稍候。",
    importText: "将添加 128 条术语，同名的会被覆盖。",
    importIt: "导入",
    setAgenda: "确定议题",
    agenda: "议题",
    agendaText: "行数增加时，窗口平稳地变高，不会跳动。",
    item1: "确认上次的待办",
    item2: "报价的前提",
    item3: "上线前的日程",
    minutes: (count: number) => `${count} 分钟`,
    fewer: "减少",
    more: "添加议题",
    read: "阅读决定事项",
    decisions: "决定事项",
    close: "关闭",
    nextTime: "下次安排",
    nextMeeting: "下次会议",
    when: "3 月 12 日 14:00 开始，一小时",
    editDetails: "编辑详情",
    topmost: "Escape 只关闭最上面的一层。",
    quote: "确认报价",
    actions: "操作",
    rename: "重命名",
    postpone: "留到下次",
    callOff: "取消会议",
    callOffTitle: "要取消这次会议吗？",
    callOffText: "参会人会收到取消通知。",
    back: "返回",
  },
  en: {
    line1: "The quote will be redone for 40 users and a one-year contract.",
    line2:
      "We go live in the second week of April; for the first two weeks only Sales will use it.",
    line3:
      "Only the last year of minutes moves over. Anything older stays in the archive.",
    line4: "Permissions are set per department, with one admin in each.",
    line5:
      "We meet again on 12 March. IT will have finished its review by then.",
    line6:
      "The budget goes to the department heads next week. The papers are due on Friday.",
    line7:
      "Training comes in two parts: the basics first, then search and sharing.",
    basicNote:
      "An icon, a title, a description, a way to close, and buttons of equal width.",
    controlled: "Opened from code",
    controlledNote:
      "With open and onOpenChange you decide when it opens and closes.",
    input: "With a form",
    long: "Long content",
    longNote: "The title and the buttons stay, and only the content scrolls.",
    nested: "One over another",
    locked: "Locked while it works",
    scene: "Planning the next meeting",
    sceneNote:
      "With a popover, dialogs and a menu over one another, Escape closes them one by one from the top.",
    basic: "Basic",
    inputNote:
      "A click on the backdrop does not close it, so a draft is never lost.",
    lockedNote:
      "Until the work is done, neither Escape nor the close button does anything.",
    changing: "Changing content",
    changingNote: "When rows come and go, the height follows smoothly.",
    nestedNote:
      "Escape closes one at a time, and the focus returns to the button that opened it.",
    share: "Share the minutes",
    shareTitle: "Share the minutes?",
    shareText:
      "Everyone who attended gets an email with the decisions and follow-ups.",
    cancel: "Cancel",
    shareIt: "Share",
    write: "Write a note",
    notes: "Meeting notes",
    notesText:
      "While an input method is composing, Escape only closes its suggestions, not this window.",
    topics: "What to talk about",
    topicsHint: "Next quarter’s budget and the launch date",
    save: "Save",
    importTerms: "Import a glossary",
    importTitle: "Import this glossary",
    importing: "Importing. Please wait until it is done.",
    importText:
      "128 terms will be added. Terms with the same name are overwritten.",
    importIt: "Import",
    setAgenda: "Set the agenda",
    agenda: "Agenda",
    agendaText: "More rows make the window grow, without a jump.",
    item1: "Follow-ups from last time",
    item2: "What the quote assumes",
    item3: "The road to launch",
    minutes: (count: number) => `${count} min`,
    fewer: "Remove one",
    more: "Add an item",
    read: "Read the decisions",
    decisions: "Decisions",
    close: "Close",
    nextTime: "Next time",
    nextMeeting: "Next meeting",
    when: "12 March at 14:00, for one hour",
    editDetails: "Edit details",
    topmost: "Escape closes only the topmost one.",
    quote: "Review the quote",
    actions: "Actions",
    rename: "Rename",
    postpone: "Leave for next time",
    callOff: "Call off",
    callOffTitle: "Call off the meeting?",
    callOffText: "Everyone invited will be told.",
    back: "Back",
  },
});

const list = {
  display: "grid",
  gap: "var(--space-4)",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Basic() {
  const t = useTexts(texts);

  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.share}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Share2} size={20} />
          </DialogIcon>
          <DialogTitle>{t.shareTitle}</DialogTitle>
          <DialogDescription>{t.shareText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" leading={<Icon icon={Share2} />} />}
          >
            {t.shareIt}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Controlled() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        {t.share}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.shareTitle}</DialogTitle>
            <DialogDescription>{t.shareText}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button tone="ghost" onClick={() => setOpen(false)}>
              {t.cancel}
            </Button>
            <Button tone="primary" onClick={() => setOpen(false)}>
              {t.shareIt}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function WithForm() {
  const t = useTexts(texts);

  const [note, setNote] = useState("");
  return (
    <Dialog onOpenChange={(open) => open && setNote("")}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Pencil} />} />}
      >
        {t.write}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">{t.notes}</DialogTitle>
          <DialogDescription>{t.notesText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <Field>
          <FieldLabel>{t.topics}</FieldLabel>
          <Textarea
            minRows={4}
            value={note}
            placeholder={t.topicsHint}
            onValueChange={setNote}
          />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={note.trim() === ""} />}
          >
            {t.save}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function LongContent() {
  const t = useTexts(texts);
  return (
    <Dialog>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={FileText} />} />}
      >
        {t.read}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">{t.decisions}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ScrollArea style={{ maxHeight: 240 }}>
            <p>{t.line1}</p>
            <p>{t.line2}</p>
            <p>{t.line3}</p>
            <p>{t.line4}</p>
            <p>{t.line5}</p>
            <p>{t.line6}</p>
            <p>{t.line7}</p>
          </ScrollArea>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="primary" />}>
            {t.close}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Growing() {
  const t = useTexts(texts);
  const agenda = [t.item1, t.item2, t.item3];
  const [items, setItems] = useState(agenda.slice(0, 1));
  return (
    <Dialog onOpenChange={(open) => open && setItems(agenda.slice(0, 1))}>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.setAgenda}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.agenda}</DialogTitle>
          <DialogDescription>{t.agendaText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <ul style={list}>
          {items.map((item, index) => (
            <li
              key={item}
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              {item}
              <span>{t.minutes((index + 1) * 10)}</span>
            </li>
          ))}
        </ul>
        <DialogFooter>
          <Button
            tone="ghost"
            disabled={items.length === 1}
            onClick={() => setItems(items.slice(0, -1))}
          >
            {t.fewer}
          </Button>
          <Button
            tone="secondary"
            leading={<Icon icon={Plus} />}
            disabled={items.length === agenda.length}
            onClick={() => setItems(agenda.slice(0, items.length + 1))}
          >
            {t.more}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Nested() {
  const t = useTexts(texts);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.editDetails}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.nextMeeting}</DialogTitle>
          <DialogDescription>{t.when}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogFooter>
          <Dialog>
            <DialogTrigger render={<Button tone="ghost" />}>
              {t.callOff}
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t.callOffTitle}</DialogTitle>
                <DialogDescription>{t.callOffText}</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button tone="ghost" />}>
                  {t.back}
                </DialogClose>
                <DialogClose render={<Button tone="danger" />}>
                  {t.callOff}
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <DialogClose render={<Button tone="primary" />}>{t.save}</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Locked() {
  const t = useTexts(texts);

  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <Dialog open={open} onOpenChange={setOpen} locked={running}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Upload} />} />}
      >
        {t.importTerms}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Upload} size={20} />
          </DialogIcon>
          <DialogTitle>{t.importTitle}</DialogTitle>
          <DialogDescription>
            {running ? t.importing : t.importText}
          </DialogDescription>
          <DialogCloseButton disabled={running} />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" disabled={running} />}>
            {t.cancel}
          </DialogClose>
          <Button
            tone="primary"
            disabled={running}
            onClick={() => setRunning(true)}
          >
            {t.importIt}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function NextMeeting() {
  const t = useTexts(texts);

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={CalendarPlus} />} />
        }
      >
        {t.nextTime}
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>{t.nextMeeting}</PopoverTitle>
        <p style={{ margin: 0 }}>{t.when}</p>
        <Dialog>
          <DialogTrigger render={<Button tone="secondary" size="small" />}>
            {t.editDetails}
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.nextMeeting}</DialogTitle>
              <DialogDescription>{t.topmost}</DialogDescription>
              <DialogCloseButton />
            </DialogHeader>
            <ul style={list}>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                {t.quote}
                <Menu>
                  <MenuTrigger
                    render={
                      <IconButton label={t.actions} size="compact">
                        <Icon icon={MoreHorizontal} />
                      </IconButton>
                    }
                  />
                  <MenuContent>
                    <MenuItem>
                      <Icon icon={Pencil} />
                      {t.rename}
                    </MenuItem>
                    <MenuItem>
                      <Icon icon={Archive} />
                      {t.postpone}
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </li>
            </ul>
            <DialogFooter>
              <Dialog>
                <DialogTrigger render={<Button tone="ghost" />}>
                  {t.callOff}
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t.callOffTitle}</DialogTitle>
                    <DialogDescription>{t.callOffText}</DialogDescription>
                    <DialogCloseButton />
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button tone="ghost" />}>
                      {t.back}
                    </DialogClose>
                    <DialogClose render={<Button tone="danger" />}>
                      {t.callOff}
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <DialogClose render={<Button tone="primary" />}>
                {t.save}
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PopoverContent>
    </Popover>
  );
}

export default function DialogDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.controlled} note={t.controlledNote} of={Controlled} />
      <Example title={t.input} note={t.inputNote} of={WithForm} />
      <Example title={t.long} note={t.longNote} of={LongContent} />
      <Example title={t.changing} note={t.changingNote} of={Growing} />
      <Example title={t.nested} note={t.nestedNote} of={Nested} />
      <Example title={t.locked} note={t.lockedNote} of={Locked} />
      <Example title={t.scene} note={t.sceneNote} of={NextMeeting} />
    </Examples>
  );
}
