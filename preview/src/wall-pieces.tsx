import {
  Bold,
  Check,
  DoorOpen,
  FileText,
  Italic,
  List as Bullets,
  MapPin,
  MoreHorizontal,
  Pin,
  Redo2,
  Send,
  Share2,
  Strikethrough,
  Trash2,
  Undo2,
  Video,
} from "lucide-react";
import { useEffect, useRef, useState, type Ref } from "react";
import { skillCommand } from "../../tooling/brand";
import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import { Badge, type BadgeTone } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Calendar } from "../../registry/ui/calendar";
import { parseIso } from "../../registry/ui/calendar-days";
import { Choice } from "../../registry/ui/choice";
import { DatePicker } from "../../registry/ui/date-picker";
import { DayLabel } from "../../registry/ui/day-label";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListItem,
  ListRow,
  ListRowActions,
  ListText,
} from "../../registry/ui/list";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "../../registry/ui/menu";
import { Meter, MeterLabel, MeterValue } from "../../registry/ui/meter";
import { SearchField } from "../../registry/ui/search-field";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Slider } from "../../registry/ui/slider";
import { Switch } from "../../registry/ui/switch";
import {
  Toolbar,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarSeparator,
} from "../../registry/ui/toolbar";
import { CopyCommand } from "./copy-command";
import { useLanguage, useTexts } from "./language";
import { Piece } from "./wall";
import { wallTexts, type Meeting, type Status } from "./wall-texts";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const toneOf: Readonly<Record<Status, BadgeTone>> = {
  ready: "success",
  open: "warning",
  draft: "neutral",
};

const times = ["10:00", "13:30", "16:00"];

function meetingsOf(day: string, all: readonly Meeting[]): readonly Meeting[] {
  const first = parseIso(day)?.day ?? 0;
  return times.flatMap((_, index) => {
    const meeting = all[(first + index) % all.length];
    return meeting === undefined ? [] : [meeting];
  });
}

interface DayProps {
  readonly day: string;
  readonly onDay: (day: string) => void;
  readonly chosen: number;
  readonly onChoose: (index: number) => void;
}

export function DayPiece({ day, onDay, chosen, onChoose }: DayProps) {
  const t = useTexts(wallTexts);
  return (
    <Piece name="day" label={t.calendar}>
      <Calendar value={day} onChange={onDay} clearable={false} />
      <List size="compact">
        {meetingsOf(day, t.meetings).map((meeting, index) => (
          <ListItem key={times[index]}>
            <ListRow
              selected={index === chosen}
              onClick={() => onChoose(index)}
            >
              <span className="pv-day__time ui-tabular">{times[index]}</span>
              <ListText title={meeting.title} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    </Piece>
  );
}

interface Edits {
  readonly online?: boolean;
  readonly minutes?: number;
  readonly record?: boolean;
}

interface MeetingProps {
  readonly day: string;
  readonly onDay: (day: string) => void;
  readonly chosen: number;
}

export function MeetingPiece({ day, onDay, chosen }: MeetingProps) {
  const t = useTexts(wallTexts);
  const [edits, setEdits] = useState<Readonly<Record<string, Edits>>>({});
  const sending = useFeedback();
  const meeting = meetingsOf(day, t.meetings)[chosen];
  if (meeting === undefined) return null;
  const now = {
    online: meeting.online,
    minutes: meeting.minutes,
    record: true,
    ...edits[meeting.title],
  };
  const edit = (change: Edits) =>
    setEdits((all) => ({
      ...all,
      [meeting.title]: { ...all[meeting.title], ...change },
    }));
  return (
    <Piece name="meeting" label={t.meeting} tone="cream">
      <div className="pv-piece__head">
        <h2>{meeting.title}</h2>
        <Badge size="row" tone={toneOf[meeting.status]}>
          {t.status[meeting.status]}
        </Badge>
      </div>
      <dl className="pv-wall-meeting">
        <dt>{t.date}</dt>
        <dd>
          <DatePicker
            label={t.date}
            value={day}
            onChange={onDay}
            clearable={false}
          />
        </dd>
        <dt>{t.guests}</dt>
        <dd>
          <AvatarGroup>
            {meeting.people.map((name) => (
              <Avatar key={name} name={name} size="small" />
            ))}
          </AvatarGroup>
        </dd>
        <dt>{t.way}</dt>
        <dd>
          <SegmentedControl
            label={t.way}
            fill
            options={[
              { value: "room", label: t.room, icon: MapPin },
              { value: "online", label: t.online, icon: Video },
            ]}
            value={now.online ? "online" : "room"}
            onValueChange={(way) => edit({ online: way === "online" })}
          />
        </dd>
        <dt>{t.length}</dt>
        <dd className="pv-meeting__length">
          <Slider
            aria-label={t.length}
            min={15}
            max={90}
            step={15}
            value={now.minutes}
            onValueChange={(minutes) => edit({ minutes })}
          />
          <span className="ui-tabular">{t.minutes(now.minutes)}</span>
        </dd>
      </dl>
      <Choice
        controlAtEnd
        control={
          <Switch
            checked={now.record}
            onCheckedChange={(record) => edit({ record })}
          />
        }
      >
        {t.record}
      </Choice>
      <div className="pv-piece__actions">
        <Button tone="ghost">{t.later}</Button>
        <FeedbackButton
          tone="primary"
          feedback={sending.state}
          workingLabel={t.sending}
          doneLabel={t.sent}
          leading={<Icon icon={Send} size={16} />}
          onClick={() => void sending.run(() => wait(1200))}
        >
          {t.send}
        </FeedbackButton>
      </div>
    </Piece>
  );
}

function nextSunday(): number {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + (7 - date.getDay()));
  return date.getTime();
}

type Answer = "yes" | "maybe" | "no";

const others = 12;

export function EventPiece() {
  const t = useTexts(wallTexts);
  const [answer, setAnswer] = useState<Answer>("yes");
  const going = answer === "yes";
  return (
    <Piece name="event" label={t.event} tone="gold">
      <div className="pv-event__day">
        <DayLabel at={nextSunday()} />
        <span className="ui-tabular">11:00</span>
      </div>
      <h2 className="pv-event__title">{t.event}</h2>
      <div className="pv-event__people">
        <span className="ui-tabular">{t.going(others + (going ? 1 : 0))}</span>
        <AvatarGroup>
          {t.people.slice(1, 4).map(({ name }) => (
            <Avatar key={name} name={name} size="small" />
          ))}
          <Avatar
            className="pv-event__you"
            name={t.you}
            size="small"
            tone="accent"
            aria-hidden={!going}
          >
            {t.you}
          </Avatar>
        </AvatarGroup>
      </div>
      <SegmentedControl
        label={t.answer}
        fill
        options={[
          { value: "yes", label: t.yes },
          { value: "maybe", label: t.maybe },
          { value: "no", label: t.no },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
    </Piece>
  );
}

export function SettingsPiece() {
  const t = useTexts(wallTexts);
  const [remind, setRemind] = useState(true);
  const [digest, setDigest] = useState(false);
  const [sound, setSound] = useState(true);
  const [volume, setVolume] = useState(60);
  return (
    <Piece name="settings" label={t.settings}>
      <Choice
        controlAtEnd
        control={<Switch checked={remind} onCheckedChange={setRemind} />}
      >
        {t.remind}
      </Choice>
      <Choice
        controlAtEnd
        control={<Switch checked={digest} onCheckedChange={setDigest} />}
      >
        {t.digest}
      </Choice>
      <Choice
        controlAtEnd
        control={<Switch checked={sound} onCheckedChange={setSound} />}
      >
        {t.sound}
      </Choice>
      <Slider
        label={t.volume}
        showValue
        value={volume}
        onValueChange={setVolume}
        disabled={!sound}
      />
    </Piece>
  );
}

const plain = (text: string) => text.toLocaleLowerCase().replaceAll(/\s/g, "");

function Hit({ text, word }: { readonly text: string; readonly word: string }) {
  const at = word === "" ? -1 : text.toLocaleLowerCase().indexOf(word);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="pv-wall-hit">{text.slice(at, at + word.length)}</mark>
      {text.slice(at + word.length)}
    </>
  );
}

export function SearchPiece() {
  const t = useTexts(wallTexts);
  const [value, setValue] = useState(t.word);
  const word = value.trim().toLocaleLowerCase();
  const found = t.people
    .filter(({ name, team }) => plain(name + team).includes(plain(word)))
    .slice(0, 3);
  return (
    <Piece name="search" label={t.search} tone="cream">
      <SearchField label={t.search} value={value} onValueChange={setValue} />
      <ul className="pv-wall-people" aria-live="polite">
        {found.map(({ name, team }) => (
          <li key={name}>
            <strong>
              <Hit text={name} word={word} />
            </strong>
            <span>
              <Hit text={team} word={word} />
            </span>
          </li>
        ))}
        {found.length === 0 ? (
          <li className="pv-people__nobody">{t.nobody}</li>
        ) : null}
      </ul>
    </Piece>
  );
}

type FileMark = "pinned" | "shared" | "removed";

export function FilesPiece() {
  const t = useTexts(wallTexts);
  const [marks, setMarks] = useState<ReadonlySet<string>>(
    new Set(["plan pinned"]),
  );
  const set = (file: string, mark: FileMark, on: boolean) =>
    setMarks((now) => {
      const next = new Set(now);
      if (on) next.add(`${file} ${mark}`);
      else next.delete(`${file} ${mark}`);
      return next;
    });
  return (
    <Piece name="files" label={t.files} tone="cream">
      <List actions={1}>
        {t.names.map(([file, name, when]) => {
          const has = (mark: FileMark) => marks.has(`${file} ${mark}`);
          const removed = has("removed");
          return (
            <ListItem key={file}>
              <ListRow render={<div />}>
                <Icon icon={removed ? Trash2 : FileText} size={20} />
                <ListText
                  title={
                    <span
                      className="pv-files__name"
                      data-removed={removed || undefined}
                    >
                      {name}
                    </span>
                  }
                  description={
                    <span className="pv-files__facts">
                      {when}
                      {has("pinned") && !removed ? (
                        <span role="img" aria-label={t.pinned}>
                          <Icon icon={Pin} size={14} />
                        </span>
                      ) : null}
                      {has("shared") && !removed ? (
                        <span role="img" aria-label={t.shared}>
                          <Icon icon={Share2} size={14} />
                        </span>
                      ) : null}
                    </span>
                  }
                />
              </ListRow>
              <ListRowActions always>
                {removed ? (
                  <IconButton
                    size="compact"
                    label={t.undo}
                    onClick={() => set(file, "removed", false)}
                  >
                    <Icon icon={Undo2} size={16} />
                  </IconButton>
                ) : (
                  <Menu>
                    <MenuTrigger
                      render={
                        <IconButton size="compact" label={t.more(name)}>
                          <Icon icon={MoreHorizontal} size={16} />
                        </IconButton>
                      }
                    />
                    <MenuContent align="end">
                      <MenuCheckboxItem
                        checked={has("pinned")}
                        onCheckedChange={(on) => set(file, "pinned", on)}
                      >
                        {t.pin}
                      </MenuCheckboxItem>
                      <MenuCheckboxItem
                        checked={has("shared")}
                        onCheckedChange={(on) => set(file, "shared", on)}
                      >
                        {t.share}
                      </MenuCheckboxItem>
                      <MenuSeparator />
                      <MenuItem
                        tone="danger"
                        onClick={() => set(file, "removed", true)}
                      >
                        <Icon icon={Trash2} size={16} />
                        {t.remove}
                      </MenuItem>
                    </MenuContent>
                  </Menu>
                )}
              </ListRowActions>
            </ListItem>
          );
        })}
      </List>
    </Piece>
  );
}

const room = 50;
const recordings = 14.6;
const exported = 4.1;

export function StoragePiece() {
  const t = useTexts(wallTexts);
  const language = useLanguage();
  const [attached, setAttached] = useState(18.4);
  const tidying = useFeedback();
  const amount = (value: number) =>
    value.toLocaleString(language, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
  const kinds = [
    [t.attached, attached],
    [t.audio, recordings],
    [t.exported, exported],
  ] as const;
  return (
    <Piece name="storage" label={t.storage} tone="cream">
      <div className="pv-piece__head">
        <h2>{t.storage}</h2>
        <span className="ui-tabular">
          {t.of(amount(attached + recordings + exported))}
        </span>
      </div>
      {kinds.map(([kind, value]) => (
        <Meter key={kind} value={value} max={room}>
          <MeterLabel>{kind}</MeterLabel>
          <MeterValue>{() => `${amount(value)} GB`}</MeterValue>
        </Meter>
      ))}
      <FeedbackButton
        tone="secondary"
        feedback={tidying.state}
        workingLabel={t.tidying}
        doneLabel={t.tidied}
        onClick={() =>
          void tidying.run(async () => {
            await wait(900);
            setAttached((now) => now * 0.6);
          })
        }
      >
        {t.tidy}
      </FeedbackButton>
    </Piece>
  );
}

export function RoomPiece() {
  const t = useTexts(wallTexts);
  const [booked, setBooked] = useState(false);
  const booking = useFeedback();
  const book = () =>
    booking.run(async () => {
      await wait(700);
      setBooked(true);
    });
  return (
    <Piece name="room" label={t.free}>
      <div className="pv-wall-room">
        <Icon icon={DoorOpen} size={20} />
        <h2>{t.free}</h2>
        <p>{booked ? t.booking : t.unbooked}</p>
      </div>
      <FeedbackButton
        tone="secondary"
        feedback={booking.state}
        workingLabel={t.reserving}
        doneLabel={t.reserved}
        onClick={() => (booked ? setBooked(false) : void book())}
      >
        {booked && booking.state === "idle" ? t.release : t.reserve}
      </FeedbackButton>
    </Piece>
  );
}

const styles = {
  bold: Bold,
  italic: Italic,
  strikeThrough: Strikethrough,
  insertUnorderedList: Bullets,
} as const;

type Style = keyof typeof styles;

const styleNames = Object.keys(styles) as readonly Style[];

export function EditorPiece() {
  const t = useTexts(wallTexts);
  const text = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<ReadonlySet<Style>>(new Set());
  useEffect(() => {
    const read = () => {
      const node = document.getSelection()?.anchorNode ?? null;
      const inside = text.current?.contains(node) === true;
      setActive(
        new Set(
          inside
            ? styleNames.filter((style) => document.queryCommandState(style))
            : [],
        ),
      );
    };
    document.addEventListener("selectionchange", read);
    return () => document.removeEventListener("selectionchange", read);
  }, []);
  const run = (command: Style | "undo" | "redo") => {
    text.current?.focus();
    document.execCommand(command);
  };
  const names: Readonly<Record<Style, string>> = {
    bold: t.bold,
    italic: t.italic,
    strikeThrough: t.strike,
    insertUnorderedList: t.bullets,
  };
  return (
    <Piece name="editor" label={t.note}>
      {/* The words stay selected while a tool is pressed. */}
      <Toolbar
        aria-label={t.tools}
        onMouseDown={(event) => event.preventDefault()}
      >
        <ToolbarGroup>
          {styleNames.map((style) => (
            <ToolbarIconButton
              key={style}
              icon={styles[style]}
              label={names[style]}
              pressed={active.has(style)}
              onClick={() => run(style)}
            />
          ))}
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup>
          <ToolbarIconButton
            icon={Undo2}
            label={t.back}
            onClick={() => run("undo")}
          />
          <ToolbarIconButton
            icon={Redo2}
            label={t.again}
            onClick={() => run("redo")}
          />
        </ToolbarGroup>
      </Toolbar>
      <Written ref={text} label={t.note} html={t.written} />
    </Piece>
  );
}

interface WrittenProps {
  readonly ref: Ref<HTMLDivElement>;
  readonly label: string;
  readonly html: string;
}

function Written({ ref, label, html }: WrittenProps) {
  return (
    <div
      ref={ref}
      className="pv-wall-editor"
      role="textbox"
      aria-multiline
      aria-label={label}
      tabIndex={0}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onPaste={(event) => {
        event.preventDefault();
        document.execCommand(
          "insertText",
          false,
          event.clipboardData.getData("text/plain"),
        );
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

interface CornersProps {
  readonly corner: number;
  readonly onCorner: (corner: number) => void;
}

export const cornersOf = (corner: number) => ({
  "--radius-tool": corner,
  "--radius-control": corner + 4,
  "--radius-card": Math.round(corner * 3.4),
});

export function TokensPiece({ corner, onCorner }: CornersProps) {
  const t = useTexts(wallTexts);
  return (
    <Piece name="tokens" label={t.corners}>
      <code className="pv-wall-tokens">
        <span className="pv-tokens__file">src/ui/tokens.css</span>
        {Object.entries(cornersOf(corner)).map(([name, value]) => (
          <span key={name}>
            <span className="pv-tokens__name">{name}</span>:{" "}
            <mark className="pv-wall-hit ui-tabular">{value}px</mark>;
          </span>
        ))}
      </code>
      <Slider
        aria-label={t.corners}
        min={2}
        max={12}
        value={corner}
        onValueChange={onCorner}
      />
    </Piece>
  );
}

export function SkillPiece() {
  const t = useTexts(wallTexts);
  return (
    <Piece name="skill" label={t.skill} tone="ink">
      <p className="pv-skill__request">{t.request}</p>
      <ol className="pv-skill__steps">
        {t.done.map(([name, detail]) => (
          <li key={name}>
            <Icon icon={Check} size={16} />
            <strong>{name}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ol>
      <CopyCommand command={skillCommand} />
    </Piece>
  );
}
