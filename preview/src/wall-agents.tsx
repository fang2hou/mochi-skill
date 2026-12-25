import { ChevronDown, Paperclip, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Approval, type Decision } from "../../registry/ui/approval";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { CheckBox, CheckBoxGroup } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import { Composer } from "../../registry/ui/composer";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import {
  Field,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
} from "../../registry/ui/field";
import { still } from "../../registry/ui/glide";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuTrigger,
} from "../../registry/ui/menu";
import {
  Conversation,
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
  MessageRating,
  type Rating,
} from "../../registry/ui/message";
import { RunSteps } from "../../registry/ui/run-steps";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SourceList, SourceMark } from "../../registry/ui/source";
import { StableText } from "../../registry/ui/stable-text";
import { Textarea } from "../../registry/ui/textarea";
import { formatClock } from "../../registry/ui/time-format";
import { useLanguage, useTexts } from "./language";
import { Piece, wait } from "./wall";
import { wallTexts } from "./wall-texts";

interface SentFile {
  readonly id: number;
  readonly name: string;
  readonly bytes: number;
}

interface Turn {
  readonly id: number;
  readonly from: "user" | "agent";
  readonly text: string;
  readonly files?: readonly SentFile[];
}

const thinkMs = 900;
const lettersMs = 32;

export function ChatPiece() {
  const t = useTexts(wallTexts);
  const [turns, setTurns] = useState<readonly Turn[]>([]);
  const [writing, setWriting] = useState(false);
  const [text, setText] = useState(t.draft);
  const [files, setFiles] = useState<readonly SentFile[]>([]);
  const [scopes, setScopes] = useState<readonly string[]>(t.scopes.slice(0, 2));
  const [rating, setRating] = useState<Rating>();
  const view = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const timer = useRef<number>(undefined);
  const nextId = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (turns.length > 0)
      view.current?.scrollTo({
        top: view.current.scrollHeight,
        behavior: writing && !still() ? "smooth" : "auto",
      });
  }, [turns, writing]);

  const send = (value: string) => {
    const reply = value === t.draft ? t.reply : t.unknown;
    const answer = nextId.current + 1;
    setTurns((now) => [
      ...now,
      { id: nextId.current, from: "user", text: value, files },
      { id: answer, from: "agent", text: "" },
    ]);
    nextId.current += 2;
    setText("");
    setFiles([]);
    setWriting(true);
    const write = (length: number) => {
      setTurns((now) =>
        now.map((turn) =>
          turn.id === answer ? { ...turn, text: reply.slice(0, length) } : turn,
        ),
      );
      if (length < reply.length)
        timer.current = window.setTimeout(() => write(length + 2), lettersMs);
      else setWriting(false);
    };
    timer.current = window.setTimeout(
      () => write(still() ? reply.length : 2),
      thinkMs,
    );
  };
  const stop = () => {
    window.clearTimeout(timer.current);
    setWriting(false);
    setTurns((now) =>
      now.filter(({ from, text }) => from === "user" || text !== ""),
    );
  };
  const attach = (chosen: FileList | null) => {
    const added = [...(chosen ?? [])].map(({ name, size }) => ({
      id: nextId.current++,
      name,
      bytes: size,
    }));
    setFiles((now) => [...now, ...added]);
  };
  const last = turns.at(-1)?.id;
  return (
    <Piece name="chat" label={t.chat} tone="cream">
      <div className="pv-piece__head">
        <h2>{t.chat}</h2>
        <Badge size="row">{t.example}</Badge>
      </div>
      <div className="pv-chat">
        <ScrollArea viewportRef={view} className="pv-chat__turns">
          <Conversation>
            <Message from="user">
              <MessageContent>{t.question}</MessageContent>
            </Message>
            <Message from="agent">
              <MessageContent>
                <p>
                  {t.answers.map(({ text, source }) => {
                    const from = t.sources[source - 1];
                    return (
                      <span key={text}>
                        {text}
                        {from === undefined ? null : (
                          <SourceMark number={source} source={from} />
                        )}{" "}
                      </span>
                    );
                  })}
                </p>
              </MessageContent>
              <SourceList sources={t.sources} />
              <MessageActions>
                <MessageCopy />
                <MessageRating value={rating} onValueChange={setRating} />
              </MessageActions>
            </Message>
            {turns.map(({ id, from, text, files: sent = [] }) => (
              <Message
                key={id}
                from={from}
                writing={writing && from === "agent" && id === last}
              >
                {sent.length > 0 && (
                  <AttachmentList>
                    {sent.map((file) => (
                      <Attachment
                        key={file.id}
                        size="compact"
                        name={file.name}
                        bytes={file.bytes}
                      />
                    ))}
                  </AttachmentList>
                )}
                {(from === "agent" || text !== "") && (
                  <MessageContent>{text}</MessageContent>
                )}
              </Message>
            ))}
          </Conversation>
        </ScrollArea>
        <Composer
          value={text}
          onValueChange={setText}
          maxRows={3}
          onSend={send}
          sendable={text.trim() !== "" || files.length > 0}
          working={writing}
          onStop={stop}
          attachments={
            <AttachmentList>
              {files.map((file) => (
                <Attachment
                  key={file.id}
                  size="compact"
                  name={file.name}
                  bytes={file.bytes}
                  onRemove={() =>
                    setFiles((now) => now.filter(({ id }) => id !== file.id))
                  }
                />
              ))}
            </AttachmentList>
          }
          tools={
            <>
              <IconButton
                label={t.attach}
                size="small"
                tone="plain"
                tooltipSide="top"
                onClick={() => picker.current?.click()}
              >
                <Icon icon={Paperclip} />
              </IconButton>
              <Menu>
                <MenuTrigger
                  render={
                    <Button
                      tone="plain"
                      size="small"
                      trailing={<Icon icon={ChevronDown} size={14} />}
                    >
                      {t.scope}
                    </Button>
                  }
                />
                <MenuContent align="start" side="top">
                  {t.scopes.map((scope) => (
                    <MenuCheckboxItem
                      key={scope}
                      checked={scopes.includes(scope)}
                      onCheckedChange={(on) =>
                        setScopes((now) =>
                          on
                            ? [...now, scope]
                            : now.filter((each) => each !== scope),
                        )
                      }
                    >
                      {scope}
                    </MenuCheckboxItem>
                  ))}
                </MenuContent>
              </Menu>
            </>
          }
        />
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          onChange={(event) => {
            attach(event.currentTarget.files);
            event.currentTarget.value = "";
          }}
        />
      </div>
    </Piece>
  );
}

function useSeen(ref: RefObject<HTMLElement | null>): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (ref.current === null) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setSeen(entry?.isIntersecting === true),
      { threshold: 0.6 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return seen;
}

const approvalTones = {
  open: "warning",
  allowed: "success",
  refused: "neutral",
} as const;

const stepMs = [2200, 3200, 2600, 3600, 2400] as const;
const runMs = stepMs.reduce((sum, ms) => sum + ms, 0);

export function RunPiece() {
  const t = useTexts(wallTexts);
  const content = useRef<HTMLDivElement>(null);
  const seen = useSeen(content);
  const [done, setDone] = useState(() => (still() ? stepMs.length : 1));
  const [open, setOpen] = useState(true);
  const finished = done >= stepMs.length;
  useEffect(() => {
    if (!seen || finished) return undefined;
    const timer = window.setTimeout(
      () => setDone((now) => now + 1),
      stepMs[done],
    );
    return () => window.clearTimeout(timer);
  }, [seen, finished, done]);
  return (
    <Piece name="run" label={t.run}>
      <h2>{t.run}</h2>
      <div ref={content}>
        <ScrollArea className="pv-run__steps">
          <RunSteps
            open={open}
            onOpenChange={setOpen}
            tookMs={finished ? runMs : undefined}
            steps={t.steps.map(({ plan, result, detail }, index) => ({
              id: plan,
              state:
                index < done ? "done" : index === done ? "running" : "waiting",
              text: index < done ? result : plan,
              detail: index < done ? detail : undefined,
            }))}
          />
        </ScrollArea>
      </div>
      <div className="pv-run__result">
        <Attachment
          name={t.quote}
          bytes={184_000}
          progress={finished ? undefined : (done / stepMs.length) * 100}
          uploadingLabel={t.writingQuote}
        />
        <Button
          tone="secondary"
          disabled={!finished}
          leading={<Icon icon={RotateCcw} size={16} />}
          onClick={() => {
            setOpen(true);
            setDone(0);
          }}
        >
          {t.runAgain}
        </Button>
      </div>
    </Piece>
  );
}

export function ApprovalPiece() {
  const t = useTexts(wallTexts);
  const language = useLanguage();
  const [decided, setDecided] = useState<{
    readonly decision: Decision;
    readonly at: number;
  }>();
  const state =
    decided === undefined
      ? "open"
      : decided.decision === "refused"
        ? "refused"
        : "allowed";
  return (
    <Piece name="approval" label={t.approval} tone="cream">
      <div className="pv-piece__head">
        <h2>{t.approval}</h2>
        <Badge size="row" tone={approvalTones[state]}>
          <StableText
            align="center"
            current={t.approvalState[state]}
            variants={Object.values(t.approvalState)}
          />
        </Badge>
      </div>
      <Approval
        request={t.ask}
        facts={t.mailFacts}
        allowLabel={t.allow}
        refuseLabel={t.refuse}
        insteadPlaceholder={t.instead}
        allowedText={t.allowed}
        refusedText={t.refused}
        decidedBy={
          decided === undefined ? [] : [formatClock(decided.at, language)]
        }
        onDecide={(decision) => setDecided({ decision, at: Date.now() })}
      />
    </Piece>
  );
}

export function CreateAgentPiece() {
  const t = useTexts(wallTexts);
  const [name, setName] = useState(t.agentNameValue);
  const creating = useFeedback();
  return (
    <Piece name="create" label={t.create}>
      <h2>{t.create}</h2>
      <Field>
        <FieldLabel>{t.agentName}</FieldLabel>
        <Input value={name} onValueChange={setName} />
      </Field>
      <Field>
        <FieldLabel>{t.instructions}</FieldLabel>
        <Textarea defaultValue={t.instructionsValue} minRows={4} maxRows={4} />
      </Field>
      <Fieldset className="pv-create__tools">
        <FieldsetLegend>{t.toolbox}</FieldsetLegend>
        <CheckBoxGroup defaultValue={t.toolNames.slice(0, 2)}>
          {t.toolNames.map((tool) => (
            <Choice key={tool} control={<CheckBox value={tool} />}>
              {tool}
            </Choice>
          ))}
        </CheckBoxGroup>
      </Fieldset>
      <FeedbackButton
        tone="primary"
        disabled={name.trim() === ""}
        feedback={creating.state}
        workingLabel={t.creating}
        doneLabel={t.created}
        onClick={() => void creating.run(() => wait(1200))}
      >
        {t.createIt}
      </FeedbackButton>
    </Piece>
  );
}
