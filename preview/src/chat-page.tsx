import {
  ArrowLeft,
  CalendarSearch,
  ListChecks,
  TableOfContents,
  type LucideIcon,
  Reply,
  Paperclip,
  SquarePen,
  Luggage,
} from "lucide-react";
import {
  memo,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { Badge } from "../../registry/ui/badge";
import { IconButton } from "../../registry/ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "../../registry/ui/chat-thread";
import { Checkpoint } from "../../registry/ui/checkpoint";
import { Composer } from "../../registry/ui/composer";
import { ContextMeter } from "../../registry/ui/context-meter";
import { DayLabel } from "../../registry/ui/day-label";
import { Dictation, DictationButton } from "../../registry/ui/dictation";
import { ChangingText } from "../../registry/ui/changing-text";
import { Exchange } from "../../registry/ui/exchange";
import { Icon } from "../../registry/ui/icon";
import { Marker } from "../../registry/ui/marker";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { presenceProps, usePresence } from "../../registry/ui/presence";
import { Message } from "../../registry/ui/message";
import {
  EditableContent,
  MessageVersions,
} from "../../registry/ui/message-editor";
import { MessageQueue } from "../../registry/ui/message-queue";
import { ModelPicker } from "../../registry/ui/model-picker";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarItem,
  SidebarNone,
  SidebarPage,
  SidebarSearch,
} from "../../registry/ui/sidebar";
import { Spinner } from "../../registry/ui/spinner";
import { Suggestion, SuggestionList } from "../../registry/ui/suggestion";
import { formatDate } from "../../registry/ui/time-format";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import type { Reading } from "../../registry/ui/read-aloud";
import { useUiLocale } from "../../registry/ui/ui-text";
import { VoiceConversation } from "../../registry/ui/voice-conversation";
import { type Chat, type ChatAgent, newId, useChatAgent } from "./chat-agent";
import { ChatAnswer } from "./chat-answer";
import type { SentFile } from "./chat-script";
import { type ChatTexts, chatTexts, type SuggestionIcon } from "./chat-texts";
import { type AgentTurn, isRunning, isWaiting, type Turn } from "./chat-turns";
import { useDictation, useReading, useTalk } from "./chat-voice";
import { useLanguage, useTexts } from "./language";
import "./chat-page.css";

const starterIcons: Readonly<Record<SuggestionIcon, LucideIcon>> = {
  minutes: ListChecks,
  trip: Luggage,
  mails: Reply,
  rooms: CalendarSearch,
};

const groups = ["today", "yesterday", "earlier"] as const;

interface ChatListProps {
  readonly chats: readonly Chat[];
  readonly current: string;
  readonly onOpen: (id: string) => void;
  readonly onCreate: () => void;
}

function stateOf(chat: Chat, t: ChatTexts): ReactNode {
  const last = chat.turns.at(-1);
  if (isRunning(last)) return <Spinner size={14} label={t.works} />;
  return isWaiting(last) ? (
    <Badge tone="warning" size="row">
      {t.waits}
    </Badge>
  ) : undefined;
}

function ChatList({ chats, current, onOpen, onCreate }: ChatListProps) {
  const t = useTexts(chatTexts);
  const [word, setWord] = useState("");
  const wanted = word.trim().toLowerCase();
  const found = chats.filter((chat) =>
    chat.title.toLowerCase().includes(wanted),
  );
  return (
    <Sidebar className="pv-talk-list" label={t.chats}>
      <SidebarSearch label={t.search} value={word} onValueChange={setWord} />
      <SidebarContent>
        <SidebarGroup>
          <SidebarItem
            icon={SquarePen}
            current={!chats.some((chat) => chat.id === current)}
            onClick={onCreate}
          >
            {t.create}
          </SidebarItem>
        </SidebarGroup>
        {groups.map((when) => {
          const own = found.filter((chat) => chat.when === when);
          return own.length === 0 ? null : (
            <SidebarGroup key={when} heading={t.groups[when]}>
              {own.map((chat) => (
                <SidebarItem
                  key={chat.id}
                  current={chat.id === current}
                  trailing={stateOf(chat, t)}
                  onClick={() => onOpen(chat.id)}
                >
                  {chat.title}
                </SidebarItem>
              ))}
            </SidebarGroup>
          );
        })}
        {found.length === 0 && <SidebarNone>{t.nothing}</SidebarNone>}
      </SidebarContent>
      <SidebarFooter>
        <SidebarItem href="#/" icon={ArrowLeft}>
          {t.back}
        </SidebarItem>
      </SidebarFooter>
    </Sidebar>
  );
}

interface QuestionMenuProps {
  readonly turns: readonly Turn[];
  readonly thread: RefObject<ChatThreadActions | null>;
}

function QuestionMenu({ turns, thread }: QuestionMenuProps) {
  const t = useTexts(chatTexts);
  const locale = useUiLocale();
  const chosen = useRef<string>(undefined);
  const questions = turns.flatMap((turn, index) => {
    const before = turns[index - 1];
    return turn.from === "user"
      ? [{ ...turn, at: before?.from === "date" ? before.at : undefined }]
      : [];
  });
  const { mounted, closing } = usePresence(
    questions.length > 1,
    "--duration-screen",
  );
  if (!mounted) return null;
  return (
    <span className="pv-fades" {...presenceProps(closing)}>
      {/* The menu gives the focus back as it closes, and only then can the message take it. */}
      <Menu
        onOpenChangeComplete={(open) => {
          if (open || chosen.current === undefined) return;
          thread.current?.toMessage(chosen.current);
          chosen.current = undefined;
        }}
      >
        <MenuTrigger
          render={
            <IconButton label={t.questions} tone="plain" tooltipAlign="end">
              <Icon icon={TableOfContents} size={20} />
            </IconButton>
          }
        />
        <MenuContent align="end" className="pv-talk-questions">
          {questions.map((turn) => (
            <MenuItem
              key={turn.id}
              onClick={() => {
                chosen.current = turn.id;
              }}
            >
              <span className="pv-talk-questions__text">
                {turn.text === "" ? turn.files[0]?.name : turn.text}
              </span>
              {turn.at !== undefined && (
                <span className="pv-talk-questions__at ui-tabular">
                  {formatDate(turn.at, locale)}
                </span>
              )}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </span>
  );
}

interface Upload extends SentFile {
  readonly id: string;
  readonly progress: number;
}

const uploadMs = 120;

function useUploads() {
  const [uploads, setUploads] = useState<readonly Upload[]>([]);
  const isUploading = uploads.some((file) => file.progress < 100);
  useEffect(() => {
    if (!isUploading) return undefined;
    const timer = window.setInterval(
      () =>
        setUploads((all) =>
          all.map((file) => ({
            ...file,
            progress: Math.min(100, file.progress + 9),
          })),
        ),
      uploadMs,
    );
    return () => window.clearInterval(timer);
  }, [isUploading]);
  return {
    uploads,
    isUploading,
    add: (files: readonly File[]) =>
      setUploads((all) => [
        ...all,
        ...files.map(({ name, size }) => ({
          id: newId(),
          name,
          bytes: size,
          progress: 0,
        })),
      ]),
    remove: (id: string) =>
      setUploads((all) => all.filter((file) => file.id !== id)),
    clear: () => setUploads([]),
  };
}

const roomLimit = 200_000;
const perTurn = 480;
const perDay = 1100;
const perFile = 9000;
const forInstructions = 6000;

function Room({ chat }: { readonly chat: Chat | undefined }) {
  const { room } = useTexts(chatTexts);
  const turns = chat?.turns ?? [];
  const files = turns.reduce(
    (sum, turn) => sum + (turn.from === "user" ? turn.files.length : 0),
    0,
  );
  const parts = [
    [
      room.conversation,
      turns.length * perTurn + (chat?.earlierDays ?? 0) * perDay,
    ],
    [room.files, files * perFile],
    [room.instructions, forInstructions],
  ] as const;
  const used = parts.reduce((sum, [, amount]) => sum + amount, 0);
  return (
    <ContextMeter
      used={used}
      limit={roomLimit}
      parts={parts.filter(([, amount]) => amount > 0)}
      note={used / roomLimit > 0.6 ? room.low : undefined}
    />
  );
}

interface WriterProps {
  readonly chat: Chat | undefined;
  readonly field: RefObject<HTMLTextAreaElement | null>;
  readonly onSend: (text: string, files: readonly SentFile[]) => void;
  readonly onStop: () => void;
  readonly onQueue: (text: string, files: readonly SentFile[]) => void;
  readonly onTalk: () => void;
}

function Writer({ chat, field, onSend, onStop, onQueue, onTalk }: WriterProps) {
  const t = useTexts(chatTexts);
  const language = useLanguage();
  const dictation = useDictation();
  const { shown } = dictation;
  const [text, setText] = useState("");
  const [model, setModel] = useState("standard");
  const picker = useRef<HTMLInputElement>(null);
  const { uploads, isUploading, add, remove, clear } = useUploads();
  const handOver = (to: WriterProps["onSend"]) => (words: string) => {
    to(
      words,
      uploads.map(({ name, bytes }) => ({ name, bytes })),
    );
    setText("");
    clear();
  };
  const before =
    text === "" || language !== "en" || /\s$/.test(text) ? text : `${text} `;
  return (
    <Composer
      ref={field}
      value={shown === undefined ? text : before + shown.text}
      onValueChange={setText}
      onSend={handOver(onSend)}
      onQueue={handOver(onQueue)}
      onTalk={uploads.length === 0 ? onTalk : undefined}
      uncertain={shown?.rest}
      voice={<DictationButton onClick={dictation.start} />}
      row={
        shown !== undefined && (
          <Dictation
            phase={shown.phase}
            since={shown.since}
            level={dictation.level}
            onCancel={dictation.stop}
            onRetry={dictation.start}
            onAccept={() => {
              setText(before + dictation.accepted());
              dictation.stop();
              if (window.matchMedia("(hover: hover)").matches)
                requestAnimationFrame(() => field.current?.focus());
            }}
          />
        )
      }
      working={isRunning(chat?.turns.at(-1))}
      onStop={onStop}
      sendable={!isUploading && (text.trim() !== "" || uploads.length > 0)}
      onFiles={add}
      attachments={
        <AttachmentList>
          {uploads.map(({ id, name, bytes, progress }) => (
            <Attachment
              key={id}
              size="compact"
              name={name}
              bytes={bytes}
              progress={progress < 100 ? progress : undefined}
              onRemove={() => remove(id)}
            />
          ))}
        </AttachmentList>
      }
      tools={
        <>
          <IconButton
            label={t.attach}
            tone="plain"
            size="small"
            tooltipSide="top"
            onClick={() => picker.current?.click()}
          >
            <Icon icon={Paperclip} />
          </IconButton>
          <input
            ref={picker}
            type="file"
            multiple
            hidden
            onChange={(event) => {
              add([...(event.currentTarget.files ?? [])]);
              event.currentTarget.value = "";
              field.current?.focus();
            }}
          />
          <ModelPicker
            models={t.models.map(([value, label, note]) => ({
              value,
              label,
              note,
            }))}
            model={model}
            onModelChange={setModel}
          />
          <Room chat={chat} />
        </>
      }
    />
  );
}

function Start({ onSend }: { readonly onSend: (prompt: string) => void }) {
  const t = useTexts(chatTexts);
  return (
    <div className="pv-talk-start">
      <h2 className="pv-talk-start__greeting">{t.greeting}</h2>
      <p className="pv-talk-start__note">{t.greetingNote}</p>
      <SuggestionList layout="grid" onSend={onSend}>
        {t.starters.map(([icon, prompt]) => (
          <Suggestion key={prompt} icon={starterIcons[icon]}>
            {prompt}
          </Suggestion>
        ))}
      </SuggestionList>
    </div>
  );
}

interface TurnItemProps {
  readonly chat: string;
  readonly turn: Turn;
  readonly isLast: boolean;
  readonly agent: ChatAgent;
  readonly onRetried: () => void;
  readonly thread: ThreadRef;
  readonly reading: Reading;
  readonly onReading: (turn: AgentTurn, reading: Reading) => void;
}

const TurnItem = memo(function TurnItem({
  chat,
  turn,
  isLast,
  agent,
  onRetried,
  thread,
  reading,
  onReading,
}: TurnItemProps) {
  const t = useTexts(chatTexts);
  const toast = useToast();
  const goBack = () => {
    const undo = agent.returnTo(chat, turn.id);
    const id = toast.add({
      description: t.returned,
      actionProps: {
        children: t.undo,
        onClick: () => {
          toast.close(id);
          undo();
        },
      },
    });
  };
  return (
    <ChatThreadItem
      message={(turn.from === "user" ? turn.asked : undefined) ?? turn.id}
      startsTurn={turn.from === "user" && turn.restored !== true}
    >
      {turn.from === "user" ? (
        <Message from="user">
          {turn.files.length > 0 && (
            <AttachmentList>
              {turn.files.map((file) => (
                <Attachment key={file.name} size="compact" {...file} />
              ))}
            </AttachmentList>
          )}
          {turn.text !== "" && (
            <EditableContent
              text={turn.text}
              onSend={(text) => agent.reword(chat, turn.id, text)}
            />
          )}
          {turn.versions !== undefined && (
            <MessageVersions
              current={turn.versions.at + 1}
              count={turn.versions.all.length}
              onCurrentChange={(current) => {
                thread.current?.stay();
                agent.showVersion(chat, turn.id, current - 1);
              }}
            />
          )}
        </Message>
      ) : turn.from === "agent" ? (
        <ChatAnswer
          chat={chat}
          turn={turn}
          isLast={isLast}
          agent={agent}
          onRetried={onRetried}
          reading={reading}
          onReading={onReading}
        />
      ) : turn.from === "date" ? (
        <Marker line>
          <DayLabel at={turn.at} size="small" />
        </Marker>
      ) : (
        <Checkpoint name={turn.name} onReturn={isLast ? undefined : goBack} />
      )}
    </ChatThreadItem>
  );
});

const isDone = (turn: Turn | undefined): turn is AgentTurn =>
  turn?.from === "agent" && turn.phase === "finished" && !isWaiting(turn);

interface TalkProps {
  readonly current: string;
  readonly chat: Chat | undefined;
  readonly agent: ChatAgent;
  // Counts the presses that ask for a new conversation; each brings the focus to the field.
  readonly asked: number;
  readonly thread: ThreadRef;
}

// While one conversation fades over to another both are there, each with a field and a thread of its own.
function Talk({ current, chat, agent, asked, thread }: TalkProps) {
  const t = useTexts(chatTexts);
  const field = useRef<HTMLTextAreaElement>(null);
  const isNew = useRef(chat === undefined);
  const last = chat?.turns.at(-1);
  const next = isDone(last) ? last.script.next : undefined;

  // Where there is a keyboard on the screen it would come up and cover the answer.
  const focusField = useCallback(() => {
    if (window.matchMedia("(hover: hover)").matches) field.current?.focus();
  }, []);
  useEffect(() => {
    if (asked > 0 && isNew.current) focusField();
  }, [asked, focusField]);
  const { read, onReading, stop: stopReading } = useReading();
  const talk = useTalk(current, agent);
  const isTalking = talk.shown !== undefined;
  const send = (text: string, files?: readonly SentFile[]) =>
    agent.send(current, text, files);
  const sendSuggestion = (prompt: string) => {
    send(prompt);
    focusField();
  };
  const queue = chat?.queue ?? [];
  // The buttons of the last message in the queue go with it.
  const leaveQueue =
    (act: (id: string, message: string) => void) => (message: string) => {
      act(current, message);
      if (queue.length <= 1) focusField();
    };
  return (
    <div className="pv-talk__stage">
      <ChatThread
        className="pv-talk__written"
        data-away={isTalking || undefined}
        inert={isTalking}
        actionsRef={thread}
        writing={isRunning(last)}
        onLoadEarlier={
          chat !== undefined && chat.earlierDays > 0
            ? () => agent.loadEarlier(chat.id)
            : undefined
        }
        loadingEarlier={chat?.loading}
        foot={
          <div className="pv-talk__foot">
            <MessageQueue
              messages={queue}
              onEdit={(message, text) =>
                agent.changeQueued(current, message, text)
              }
              onRemove={leaveQueue(agent.removeQueued)}
              onSendNow={leaveQueue(agent.sendQueued)}
            />
            <Writer
              chat={chat}
              field={field}
              onSend={send}
              onStop={() => agent.stop(current)}
              onQueue={(text, files) => agent.queue(current, text, files)}
              onTalk={() => {
                stopReading();
                talk.start();
              }}
            />
          </div>
        }
      >
        {chat === undefined ? (
          <Start onSend={sendSuggestion} />
        ) : (
          chat.turns.map((turn) => (
            <TurnItem
              key={turn.id}
              chat={chat.id}
              turn={turn}
              isLast={turn === last}
              agent={agent}
              onRetried={focusField}
              thread={thread}
              reading={read?.id === turn.id ? read.state : "stopped"}
              onReading={onReading}
            />
          ))
        )}
        {next !== undefined && last !== undefined && (
          <ChatThreadItem key={`${last.id}-next`} message={`${last.id}-next`}>
            <SuggestionList className="pv-talk-next" onSend={sendSuggestion}>
              {next.map((prompt) => (
                <Suggestion key={prompt}>{prompt}</Suggestion>
              ))}
            </SuggestionList>
          </ChatThreadItem>
        )}
      </ChatThread>
      <TalkStage talk={talk} />
      <p className="pv-talk__note">{t.exampleNote}</p>
    </div>
  );
}

function TalkStage({ talk }: { readonly talk: ReturnType<typeof useTalk> }) {
  const { shown, play, end } = talk;
  const { mounted, closing } = usePresence(
    shown !== undefined,
    "--duration-screen",
  );
  // It keeps its last look while it fades.
  const last = useRef<{
    readonly shown: NonNullable<typeof shown>;
    readonly play: NonNullable<typeof play>;
  }>(undefined);
  useLayoutEffect(() => {
    if (shown !== undefined && play !== undefined)
      last.current = { shown, play };
  });
  const now =
    shown !== undefined && play !== undefined ? { shown, play } : last.current;
  if (!mounted || now === undefined) return null;
  return (
    <div className="pv-talk__spoken" {...presenceProps(closing)}>
      <VoiceConversation
        state={now.shown.state}
        caption={now.shown.caption}
        muted={now.shown.muted}
        level={now.play.level}
        onMutedChange={(muted) => now.play.mute(muted)}
        onInterrupt={() => now.play.interrupt()}
        onEnd={end}
      />
    </div>
  );
}

type ThreadRef = RefObject<ChatThreadActions | null>;

// Each has a thread of its own: the one that fades out lets go of it, not of that of the next.
const opened = (
  current: string,
): { readonly current: string; readonly thread: ThreadRef } => ({
  current,
  thread: { current: null },
});

function Chats() {
  const t = useTexts(chatTexts);
  const [chats, agent] = useChatAgent();
  const [{ current, thread }, setOpened] = useState(() =>
    opened(chats[0]?.id ?? newId()),
  );
  const [asked, setAsked] = useState(0);
  const chat = chats.find((each) => each.id === current);
  const create = () => {
    if (chat !== undefined) setOpened(opened(newId()));
    setAsked((count) => count + 1);
  };
  return (
    <>
      <ChatList
        chats={chats}
        current={current}
        onOpen={(id) => setOpened(opened(id))}
        onCreate={create}
      />
      <SidebarPage className="pv-sheet">
        <div className="pv-talk">
          <header className="pv-talk__head">
            <ChangingText
              render={<h1 />}
              className="pv-talk__title"
              text={chat?.title ?? t.create}
            />
            <Badge size="row" className="pv-talk__example">
              {t.example}
            </Badge>
            <QuestionMenu turns={chat?.turns ?? []} thread={thread} />
            <IconButton
              label={t.create}
              tone="plain"
              tooltipAlign="end"
              onClick={create}
            >
              <Icon icon={SquarePen} size={20} />
            </IconButton>
          </header>
          <Exchange value={current} glides={false} className="pv-talk__thread">
            <Talk
              current={current}
              chat={chat}
              agent={agent}
              asked={asked}
              thread={thread}
            />
          </Exchange>
        </div>
      </SidebarPage>
    </>
  );
}

// The sidebar and the sheet of the frame, for a conversation in the place of the parts.
export default function ChatPage() {
  return (
    <ToastProvider>
      <Chats />
    </ToastProvider>
  );
}
