import {
  Bold,
  Check,
  Italic,
  List as Bullets,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { useEffect, useRef, useState, type Ref } from "react";
import { skillCommand } from "../../tooling/brand";
import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import { DayLabel } from "../../registry/ui/day-label";
import { Icon } from "../../registry/ui/icon";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  Toolbar,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarSeparator,
} from "../../registry/ui/toolbar";
import { CopyCommand } from "./copy-command";
import { useTexts } from "./language";
import { Piece } from "./wall";
import { wallTexts } from "./wall-texts";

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

export function SkillPiece() {
  const t = useTexts(wallTexts);
  return (
    <Piece name="skill" label={t.skill} tone="ink">
      <p className="pv-skill__request">{t.request}</p>
      <ol className="pv-skill__steps">
        {t.done.map((line) => (
          <li key={line}>
            <Icon icon={Check} size={16} />
            <span>{line}</span>
          </li>
        ))}
      </ol>
      <CopyCommand command={skillCommand} />
    </Piece>
  );
}
