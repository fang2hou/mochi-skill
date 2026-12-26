import { CircleStop, RotateCcw } from "lucide-react";
import { type ReactNode, memo, useState } from "react";
import { Approval } from "../../registry/ui/approval";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { Button } from "../../registry/ui/button";
import { FactList } from "../../registry/ui/facts";
import { Icon } from "../../registry/ui/icon";
import { Marker } from "../../registry/ui/marker";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
  MessageRating,
  MessageRetry,
  type Rating,
} from "../../registry/ui/message";
import { type Reading, ReadAloud } from "../../registry/ui/read-aloud";
import { Questionnaire } from "../../registry/ui/questionnaire";
import {
  type Answers,
  answerWords,
  emptyAnswer,
} from "../../registry/ui/questionnaire-state";
import { Reasoning } from "../../registry/ui/reasoning";
import { RunSteps, type RunStepState } from "../../registry/ui/run-steps";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import { SourceList, SourceMark } from "../../registry/ui/source";
import { formatClock } from "../../registry/ui/time-format";
import { useUiLocale } from "../../registry/ui/ui-text";
import { blocksOf, type Piece } from "./answer-text";
import type { ChatAgent } from "./chat-agent";
import type { Evidence, Inquiry, Request, Script } from "./chat-script";
import { chatTexts } from "./chat-texts";
import { type AgentTurn, answerOf, isRunning } from "./chat-turns";
import { useTexts } from "./language";

interface PiecesProps {
  readonly pieces: readonly Piece[];
  readonly sources: readonly Evidence[];
}

function Pieces({ pieces, sources }: PiecesProps) {
  return pieces.map((piece, index) => {
    if (piece.kind === "source") {
      const source = sources[piece.number - 1];
      return source === undefined ? null : (
        <SourceMark key={index} source={source} number={piece.number} />
      );
    }
    return piece.kind === "text" ? (
      piece.text
    ) : (
      <strong key={index}>{piece.text}</strong>
    );
  });
}

function wordsOf(text: string, sources: readonly Evidence[]): ReactNode {
  return blocksOf(text).map((block, index) =>
    block.kind === "paragraph" ? (
      <p key={index}>
        <Pieces pieces={block.pieces} sources={sources} />
      </p>
    ) : (
      <ul key={index}>
        {block.points.map((point, at) => (
          <li key={at}>
            <Pieces pieces={point} sources={sources} />
          </li>
        ))}
      </ul>
    ),
  );
}

function Steps({ turn }: { readonly turn: AgentTurn }) {
  const { steps: all = [] } = turn.script;
  // Whoever stops the agent knows why; only what it did until then is left.
  const steps = turn.phase === "stopped" ? all.slice(0, turn.stepsDone) : all;
  const stateOf = (at: number): RunStepState => {
    if (at < turn.stepsDone) return "done";
    return at > turn.stepsDone ? "waiting" : "running";
  };
  return steps.length === 0 ? null : (
    <RunSteps
      since={turn.phaseAt}
      tookMs={turn.workedMs}
      steps={steps.map((step, at) => {
        const state = stateOf(at);
        const isDone = state === "done";
        return {
          id: String(at),
          state,
          text: isDone ? step.result : step.plan,
          detail: isDone ? step.detail : undefined,
        };
      })}
    />
  );
}

interface AskedProps {
  readonly turn: AgentTurn;
  readonly request: Request;
  readonly onDecide: (decision: "allowed" | "refused", words?: string) => void;
}

function Asked({ turn, request, onDecide }: AskedProps) {
  const locale = useUiLocale();
  return (
    <Approval
      request={request.request}
      facts={request.facts}
      decision={turn.decision}
      words={turn.words}
      onDecide={(decision, words) =>
        onDecide(decision === "refused" ? "refused" : "allowed", words)
      }
      decidedBy={
        turn.decidedAt === undefined
          ? []
          : [formatClock(turn.decidedAt, locale)]
      }
      allowLabel={request.allow}
      refuseLabel={request.refuse}
      allowedText={request.allowed}
      refusedText={request.refused}
    />
  );
}

interface InquiredProps {
  readonly inquiry: Inquiry;
  readonly answers: Answers | undefined;
  readonly onAnswer: (answers: Answers) => void;
}

function Inquired({ inquiry, answers, onAnswer }: InquiredProps) {
  // The part shows what it has sent itself; after a visit to another conversation the answers alone are left.
  const [isOwn, setOwn] = useState(false);
  const given = inquiry.questions.filter(
    ({ id }) => answers?.[id] !== undefined,
  );
  if (isOwn || given.length === 0)
    return (
      <Questionnaire
        questions={inquiry.questions}
        closed={answers !== undefined && !isOwn}
        onSubmit={(sent) => {
          setOwn(true);
          onAnswer(sent);
        }}
      />
    );
  return (
    <FactList
      items={given.map((question) => [
        question.question,
        answerWords(question, answers?.[question.id] ?? emptyAnswer).join(" "),
      ])}
    />
  );
}

interface AfterwordProps {
  readonly script: Script;
  readonly children?: ReactNode;
}

function Afterword({ script, children }: AfterwordProps) {
  return (
    <div className="pv-talk-after">
      {script.sources !== undefined && <SourceList sources={script.sources} />}
      {script.file !== undefined && (
        <AttachmentList>
          <Attachment {...script.file} />
        </AttachmentList>
      )}
      {children}
    </div>
  );
}

export interface ChatAnswerProps {
  readonly chat: string;
  readonly turn: AgentTurn;
  readonly isLast: boolean;
  readonly agent: ChatAgent;
  // The button that was pressed is gone afterwards; the focus goes on to the box to write in.
  readonly onRetried: () => void;
  readonly reading: Reading;
  readonly onReading: (turn: AgentTurn, reading: Reading) => void;
}

export const ChatAnswer = memo(function ChatAnswer({
  chat,
  turn,
  isLast,
  agent,
  onRetried,
  reading,
  onReading,
}: ChatAnswerProps) {
  const t = useTexts(chatTexts);
  const [rating, setRating] = useState<Rating>();
  const { script, phase } = turn;
  const { thoughts, steps, sources = [], approval, inquiry } = script;
  const running = isRunning(turn);
  const text = answerOf(turn);
  const isWhole = phase === "finished";
  const isThinking = phase === "thinking";
  const isSettled = turn.decision !== undefined || turn.answers !== undefined;
  const retry = () => {
    setRating(undefined);
    agent.retry(chat);
    onRetried();
  };
  return (
    <Message from="agent" writing={running}>
      {thoughts !== undefined && (
        <Reasoning
          thinking={isThinking}
          since={turn.startedAt}
          tookMs={turn.thoughtMs}
        >
          {isThinking ? thoughts.slice(0, turn.shown) : thoughts}
        </Reasoning>
      )}
      {steps !== undefined && !isThinking && <Steps turn={turn} />}
      {(text !== "" || (isThinking && thoughts === undefined)) && (
        <MessageContent>
          {text === "" ? (
            <ShimmerText>{t.thinking}</ShimmerText>
          ) : (
            wordsOf(text, sources)
          )}
        </MessageContent>
      )}
      {isWhole && (
        <Afterword script={script}>
          {approval !== undefined && (
            <Asked
              turn={turn}
              request={approval}
              onDecide={(decision, words) =>
                agent.decide(chat, decision, words)
              }
            />
          )}
          {inquiry !== undefined && (
            <Inquired
              inquiry={inquiry}
              answers={turn.answers}
              onAnswer={(answers) => agent.answer(chat, answers)}
            />
          )}
        </Afterword>
      )}
      {phase === "stopped" ? (
        <Marker
          icon={CircleStop}
          action={
            isLast && (
              <Button
                tone="quiet"
                size="compact"
                leading={<Icon icon={RotateCcw} size={14} />}
                onClick={retry}
              >
                {t.again}
              </Button>
            )
          }
        >
          {t.stopped}
        </Marker>
      ) : (
        text !== "" && (
          <MessageActions>
            <MessageCopy />
            {isLast && !isSettled && <MessageRetry onClick={retry} />}
            <MessageRating value={rating} onValueChange={setRating} />
            <ReadAloud
              state={reading}
              onStateChange={(next) => onReading(turn, next)}
            />
          </MessageActions>
        )
      )}
    </Message>
  );
});
