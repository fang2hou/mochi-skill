"use client";

import { ArrowLeft } from "lucide-react";
import {
  type ComponentProps,
  type KeyboardEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Button } from "./button";
import { CheckBox, CheckBoxGroup } from "./check-box";
import { Choice } from "./choice";
import { sendsMessage } from "./composer-keys";
import { Exchange } from "./exchange";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { Input } from "./input";
import { classes } from "./part";
import {
  type Answer,
  type Answers,
  answerWords,
  emptyAnswer,
  isAnswered,
  placeText,
  otherValue,
  type Place,
  placeAfter,
  placeBefore,
  type Question,
  without,
} from "./questionnaire-state";
import { Radio, RadioGroup } from "./radio-group";
import { StableText } from "./stable-text";
import { Textarea } from "./textarea";
import { useUiLocale, useUiText } from "./ui-text";
import "./questionnaire.css";

export type { Answer, Answers, Question } from "./questionnaire-state";

export interface QuestionnaireProps extends Omit<
  ComponentProps<"section">,
  "children" | "onSubmit"
> {
  readonly questions: readonly Question[];
  readonly onSubmit: (answers: Answers) => void;
  readonly defaultAnswers?: Answers;
  readonly summaryTitle?: string;
  readonly submitLabel?: string;
  readonly sentText?: string;
}

interface AskProps {
  readonly question: Question;
  readonly answer: Answer;
  readonly labelledBy: string;
  readonly otherLabel: string;
  readonly onAnswer: (answer: Answer) => void;
  readonly onNext: () => void;
}

function Ask({
  question,
  answer,
  labelledBy,
  otherLabel,
  onAnswer,
  onNext,
}: AskProps) {
  const { kind, options = [], allowsOther = false, placeholder } = question;
  if (kind === "text")
    return (
      <Textarea
        aria-labelledby={labelledBy}
        placeholder={placeholder}
        minRows={3}
        maxRows={8}
        value={answer.text}
        onValueChange={(text) => onAnswer({ chosen: [], text })}
        onSubmit={onNext}
      />
    );
  const single = kind === "single";
  const choices = options.map(({ value, label, note }) => (
    <Choice
      key={value}
      card
      description={note}
      control={single ? <Radio value={value} /> : <CheckBox value={value} />}
    >
      {label}
    </Choice>
  ));
  const other = allowsOther && (
    <>
      <Choice
        key={otherValue}
        card
        control={
          single ? (
            <Radio value={otherValue} />
          ) : (
            <CheckBox value={otherValue} />
          )
        }
      >
        {otherLabel}
      </Choice>
      {answer.chosen.includes(otherValue) && (
        <Input
          autoFocus
          aria-label={otherLabel}
          placeholder={placeholder}
          value={answer.text}
          onValueChange={(text) => onAnswer({ ...answer, text })}
          onEnter={onNext}
          className="ui-questionnaire__other"
        />
      )}
    </>
  );
  return single ? (
    <RadioGroup
      aria-labelledby={labelledBy}
      value={answer.chosen[0] ?? ""}
      onValueChange={(value: string) =>
        onAnswer({ ...answer, chosen: [value] })
      }
    >
      {choices}
      {other}
    </RadioGroup>
  ) : (
    <CheckBoxGroup
      aria-labelledby={labelledBy}
      value={[...answer.chosen]}
      onValueChange={(chosen) => onAnswer({ ...answer, chosen })}
    >
      {choices}
      {other}
    </CheckBoxGroup>
  );
}

// The box grows and shrinks to what stands in it.
function useGrowing() {
  const content = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = content.current;
    const box = element?.parentElement;
    if (!element || !box) return undefined;
    const observer = new ResizeObserver(() => {
      box.style.height = `${element.offsetHeight}px`;
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return content;
}

// The agent asks back: one question at a time, and all answers once more before they are sent.
export function Questionnaire({
  questions,
  onSubmit,
  defaultAnswers = {},
  summaryTitle,
  submitLabel,
  sentText,
  className,
  ...rest
}: QuestionnaireProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: {
        back: "戻る",
        next: "次へ",
        confirm: "確認へ",
        skip: "スキップ",
        several: "いくつでも選べます。",
        other: "その他",
        summary: "この内容でよろしいですか？",
        answers: "回答の内容",
        edit: "変更",
        skipped: "回答なし",
        submit: "送信",
        sent: "回答を送信しました",
      },
      zh: {
        back: "上一步",
        next: "下一步",
        confirm: "去确认",
        skip: "跳过",
        several: "可以选择多项。",
        other: "其他",
        summary: "请确认你的回答",
        answers: "你的回答",
        edit: "修改",
        skipped: "未回答",
        submit: "提交",
        sent: "回答已提交",
      },
      "zh-Hant": {
        back: "上一步",
        next: "下一步",
        confirm: "前往確認",
        skip: "略過",
        several: "可以選擇多項。",
        other: "其他",
        summary: "請確認你的回答",
        answers: "你的回答",
        edit: "修改",
        skipped: "未回答",
        submit: "送出",
        sent: "回答已送出",
      },
      ko: {
        back: "이전",
        next: "다음",
        confirm: "확인하기",
        skip: "건너뛰기",
        several: "여러 개를 선택할 수 있습니다.",
        other: "기타",
        summary: "이대로 보낼까요?",
        answers: "답변 내용",
        edit: "수정",
        skipped: "답변 없음",
        submit: "보내기",
        sent: "답변을 보냈습니다",
      },
      en: {
        back: "Back",
        next: "Next",
        confirm: "Review",
        skip: "Skip",
        several: "Choose as many as you like.",
        other: "Something else",
        summary: "Does this look right?",
        answers: "Your answers",
        edit: "Change",
        skipped: "No answer",
        submit: "Send",
        sent: "Your answers have been sent",
      },
    },
    { summary: summaryTitle, submit: submitLabel, sent: sentText },
  );
  const [answers, setAnswers] = useState<Answers>(defaultAnswers);
  const [place, setPlace] = useState<Place>({ at: 0, fromSummary: false });
  const [forward, setForward] = useState(true);
  const [sent, setSent] = useState(false);
  const id = useId();
  const result = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);
  const content = useGrowing();
  const { at } = place;
  // The page that goes is still there for a moment, so each has a title of its own.
  const titleId = `${id}-${at}`;
  const alone = questions.length === 1;
  const question = questions[at];
  const answer =
    question === undefined
      ? emptyAnswer
      : (answers[question.id] ?? emptyAnswer);
  const answered = question !== undefined && isAnswered(question, answer);

  // The focus goes with the question, so it is read out and Tab goes on to its answers.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    (sent ? result.current : document.getElementById(titleId))?.focus();
  }, [titleId, sent]);

  const go = (next: Place, ahead: boolean) => {
    moved.current = true;
    setForward(ahead);
    setPlace(next);
  };
  const submit = (given: Answers) => {
    moved.current = true;
    setSent(true);
    onSubmit(given);
  };
  // One answer alone needs no second look; it is sent and stays to be read.
  const goOn = (given: Answers) => {
    go(placeAfter(place, questions.length), true);
    if (alone) submit(given);
  };
  const next = () => {
    if (answered) goOn(answers);
  };
  const skip = () => {
    if (question === undefined) return;
    const given = without(answers, question.id);
    setAnswers(given);
    goOn(given);
  };
  const nextOnEnter = (event: KeyboardEvent) => {
    if (
      !sendsMessage(event) ||
      !(event.target instanceof Element) ||
      event.target.closest("[role='radio'], [role='checkbox']") === null
    )
      return;
    event.preventDefault();
    next();
  };

  const onward =
    alone || question === undefined
      ? text.submit
      : place.fromSummary || at === questions.length - 1
        ? text.confirm
        : text.next;

  return (
    <section
      aria-labelledby={titleId}
      {...rest}
      className={classes("ui-questionnaire ui-lined", className)}
    >
      <div className="ui-questionnaire__stage">
        <div ref={content} className="ui-questionnaire__content">
          <Exchange value={at} inTurn glides={false}>
            <div
              className="ui-questionnaire__page"
              data-forward={forward || undefined}
              onKeyDown={nextOnEnter}
            >
              <div className="ui-questionnaire__head">
                <p
                  id={titleId}
                  tabIndex={-1}
                  className="ui-questionnaire__title"
                >
                  {question?.question ?? (sent ? text.answers : text.summary)}
                </p>
                {question !== undefined && !alone && (
                  <span className="ui-questionnaire__count ui-tabular">
                    {placeText(at + 1, questions.length, locale)}
                  </span>
                )}
              </div>
              {question === undefined ? (
                <ul className="ui-questionnaire__summary">
                  {questions.map((each, index) => {
                    const given = answers[each.id];
                    return (
                      <li key={each.id}>
                        <span className="ui-questionnaire__asked">
                          {each.question}
                        </span>
                        <span
                          className="ui-questionnaire__given"
                          data-skipped={given === undefined || undefined}
                        >
                          {given === undefined
                            ? text.skipped
                            : answerWords(each, given).map((words) => (
                                <span key={words}>{words}</span>
                              ))}
                        </span>
                        <Button
                          tone="quiet"
                          size="compact"
                          aria-label={`${text.edit} ${each.question}`}
                          className="ui-questionnaire__edit"
                          inert={sent}
                          onClick={() =>
                            go({ at: index, fromSummary: true }, false)
                          }
                        >
                          {text.edit}
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <>
                  {(question.note !== undefined ||
                    question.kind === "multiple") && (
                    <p className="ui-questionnaire__note">
                      {question.note ?? text.several}
                    </p>
                  )}
                  <Ask
                    question={question}
                    answer={answer}
                    labelledBy={titleId}
                    otherLabel={text.other}
                    onAnswer={(given) =>
                      setAnswers({ ...answers, [question.id]: given })
                    }
                    onNext={next}
                  />
                </>
              )}
            </div>
          </Exchange>
        </div>
      </div>
      <Exchange value={sent} inTurn className="ui-questionnaire__end">
        {sent ? (
          <p ref={result} tabIndex={-1} className="ui-questionnaire__sent">
            <DrawnCheck size={16} />
            {text.sent}
          </p>
        ) : (
          <div className="ui-questionnaire__foot">
            <Button
              tone="plain"
              leading={<Icon icon={ArrowLeft} />}
              className="ui-questionnaire__back"
              data-hidden={at === 0 || undefined}
              inert={at === 0}
              onClick={() => go(placeBefore(place, questions.length), false)}
            >
              {text.back}
            </Button>
            <div className="ui-questionnaire__onward">
              {questions.some(({ optional }) => optional === true) && (
                <Button
                  tone="quiet"
                  className="ui-questionnaire__skip"
                  data-hidden={question?.optional !== true || undefined}
                  inert={question?.optional !== true}
                  onClick={skip}
                >
                  {text.skip}
                </Button>
              )}
              <Button
                tone="primary"
                disabled={question !== undefined && !answered}
                focusableWhenDisabled
                onClick={question === undefined ? () => submit(answers) : next}
              >
                <StableText
                  align="center"
                  current={onward}
                  variants={
                    alone
                      ? [text.submit]
                      : [text.next, text.confirm, text.submit]
                  }
                />
              </Button>
            </div>
          </div>
        )}
      </Exchange>
    </section>
  );
}
