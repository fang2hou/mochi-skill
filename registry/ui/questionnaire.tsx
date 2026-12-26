"use client";

import { ArrowLeft } from "lucide-react";
import {
  type ComponentProps,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type RefObject,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Button } from "./button";
import { ChangingText } from "./changing-text";
import { CheckBox, CheckBoxGroup } from "./check-box";
import { Choice } from "./choice";
import { sendsMessage } from "./composer-keys";
import { Exchange } from "./exchange";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { isComposing } from "./is-composing";
import { classes } from "./part";
import {
  type Answers,
  answerIn,
  answersIn,
  answerWords,
  type Draft,
  draftOf,
  type Drafts,
  isAnswered,
  placeText,
  type Place,
  placeAfter,
  placeBefore,
  type Question,
  withOption,
  without,
  withOwn,
  withWords,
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
  // The answers by the id of the question. One that was passed over is missing; `text` holds the user's own words.
  readonly onSubmit: (answers: Answers) => void;
  readonly defaultAnswers?: Answers;
  // The user has answered with a message instead. While questions are open, keep the `Composer` below usable, pass what
  // is sent there to the agent as the answer, and set this: nothing can be chosen any more.
  readonly closed?: boolean;
  readonly summaryTitle?: string;
  readonly submitLabel?: string;
  readonly sentText?: string;
  readonly closedText?: string;
}

const ownValue = "own-words";

interface OwnWordsProps {
  readonly question: Question;
  readonly draft: Draft;
  readonly label: string;
  readonly field: RefObject<HTMLTextAreaElement | null>;
  readonly onDraft: (draft: Draft) => void;
}

// The last row of a choice is a field: a press anywhere on it chooses it and puts the caret in it.
function OwnWords({ question, draft, label, field, onDraft }: OwnWordsProps) {
  const single = question.kind === "single";
  const control = useRef<HTMLElement>(null);
  const write = ({ target }: MouseEvent) => {
    // The check box can also let the row go.
    if (!single && target instanceof Node && control.current?.contains(target))
      return;
    if (!draft.own) onDraft(withOwn(question, draft));
    field.current?.focus();
  };
  const keepFocus = (event: MouseEvent) => {
    if (event.target instanceof Element && !event.target.closest("[tabindex]"))
      if (event.target !== field.current) event.preventDefault();
  };
  const letGo = ({ currentTarget, relatedTarget }: FocusEvent) => {
    if (single || !draft.own || draft.text.trim() !== "") return;
    if (!currentTarget.contains(relatedTarget))
      onDraft({ ...draft, own: false });
  };
  // The arrows belong to the text. In an empty field there is none, so they go on through the options.
  const move = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (isComposing(event)) {
      event.stopPropagation();
      return;
    }
    if (event.key === "Escape") {
      event.stopPropagation();
      control.current?.focus();
    }
    if (!event.key.startsWith("Arrow")) return;
    event.stopPropagation();
    const back = event.key === "ArrowUp";
    if (!single || draft.text !== "" || !(back || event.key === "ArrowDown"))
      return;
    const radios = event.currentTarget
      .closest("[role='radiogroup']")
      ?.querySelectorAll<HTMLElement>("[role='radio']");
    const next = [...(radios ?? [])].at(back ? -2 : 0);
    event.preventDefault();
    next?.click();
    next?.focus();
  };
  return (
    <div
      className="ui-choice ui-choice--card ui-lined ui-touch ui-questionnaire__own"
      onMouseDown={keepFocus}
      onClick={write}
      onBlur={letGo}
    >
      <span className="ui-choice__control">
        {single ? (
          <Radio ref={control} value={ownValue} label={label} />
        ) : (
          <CheckBox ref={control} value={ownValue} label={label} />
        )}
      </span>
      <Textarea
        ref={field}
        aria-label={label}
        placeholder={question.placeholder ?? label}
        enterKeyHint="next"
        minRows={1}
        maxRows={8}
        value={draft.text}
        onValueChange={(text) => onDraft(withWords(question, draft, text))}
        onKeyDown={move}
        // The group would select the whole text.
        onFocus={(event) => event.stopPropagation()}
        className="ui-questionnaire__words"
      />
    </div>
  );
}

interface AskProps {
  readonly question: Question;
  readonly draft: Draft;
  readonly labelledBy: string;
  readonly ownLabel: string;
  readonly onDraft: (draft: Draft) => void;
  readonly onNext: () => void;
}

function Ask({
  question,
  draft,
  labelledBy,
  ownLabel,
  onDraft,
  onNext,
}: AskProps) {
  const { kind, options = [], onlyOptions = false, placeholder } = question;
  const field = useRef<HTMLTextAreaElement>(null);
  if (kind === "text")
    return (
      <Textarea
        aria-labelledby={labelledBy}
        placeholder={placeholder}
        minRows={3}
        maxRows={8}
        value={draft.text}
        onValueChange={(text) => onDraft(withWords(question, draft, text))}
        onSubmit={onNext}
      />
    );
  const single = kind === "single";
  const rows = (
    <>
      {options.map(({ value, label, note }) => (
        <Choice
          key={value}
          card
          description={note}
          control={
            single ? <Radio value={value} /> : <CheckBox value={value} />
          }
        >
          {label}
        </Choice>
      ))}
      {!onlyOptions && (
        <OwnWords
          question={question}
          draft={draft}
          label={ownLabel}
          field={field}
          onDraft={onDraft}
        />
      )}
    </>
  );
  // Within the press itself, or a phone would not bring up its keyboard.
  const chooseOwn = (next: Draft) => {
    onDraft(next);
    field.current?.focus();
  };
  return single ? (
    <RadioGroup
      aria-labelledby={labelledBy}
      value={draft.own ? ownValue : (draft.chosen[0] ?? "")}
      onValueChange={(value: string) =>
        value === ownValue
          ? chooseOwn(withOwn(question, draft))
          : onDraft(withOption(draft, value))
      }
    >
      {rows}
    </RadioGroup>
  ) : (
    <CheckBoxGroup
      aria-labelledby={labelledBy}
      value={[...draft.chosen, ...(draft.own ? [ownValue] : [])]}
      onValueChange={(values) => {
        const own = values.includes(ownValue);
        const next = {
          ...draft,
          chosen: values.filter((value) => value !== ownValue),
          own,
        };
        if (own && !draft.own) chooseOwn(next);
        else onDraft(next);
      }}
    >
      {rows}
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
  closed = false,
  summaryTitle,
  submitLabel,
  sentText,
  closedText,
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
        own: "自由に入力",
        summary: "この内容でよろしいですか？",
        answers: "回答の内容",
        edit: "変更",
        skipped: "回答なし",
        submit: "送信",
        sent: "回答を送信しました",
        closed: "メッセージで回答しました",
      },
      zh: {
        back: "上一步",
        next: "下一步",
        confirm: "去确认",
        skip: "跳过",
        several: "可以选择多项。",
        own: "自己填写",
        summary: "请确认你的回答",
        answers: "你的回答",
        edit: "修改",
        skipped: "未回答",
        submit: "提交",
        sent: "回答已提交",
        closed: "已通过消息回答",
      },
      "zh-Hant": {
        back: "上一步",
        next: "下一步",
        confirm: "前往確認",
        skip: "略過",
        several: "可以選擇多項。",
        own: "自行填寫",
        summary: "請確認你的回答",
        answers: "你的回答",
        edit: "修改",
        skipped: "未回答",
        submit: "送出",
        sent: "回答已送出",
        closed: "已用訊息回答",
      },
      ko: {
        back: "이전",
        next: "다음",
        confirm: "확인하기",
        skip: "건너뛰기",
        several: "여러 개를 선택할 수 있습니다.",
        own: "직접 입력",
        summary: "이대로 보낼까요?",
        answers: "답변 내용",
        edit: "수정",
        skipped: "답변 없음",
        submit: "보내기",
        sent: "답변을 보냈습니다",
        closed: "메시지로 답변했습니다",
      },
      en: {
        back: "Back",
        next: "Next",
        confirm: "Review",
        skip: "Skip",
        several: "Choose as many as you like.",
        own: "Type your own answer",
        summary: "Does this look right?",
        answers: "Your answers",
        edit: "Change",
        skipped: "No answer",
        submit: "Send",
        sent: "Your answers have been sent",
        closed: "Answered in a message",
      },
    },
    {
      summary: summaryTitle,
      submit: submitLabel,
      sent: sentText,
      closed: closedText,
    },
  );
  const [drafts, setDrafts] = useState<Drafts>(() =>
    Object.fromEntries(
      questions.map((each) => [
        each.id,
        draftOf(each, defaultAnswers[each.id]),
      ]),
    ),
  );
  const answers = answersIn(questions, drafts);
  const [place, setPlace] = useState<Place>({ at: 0, fromSummary: false });
  const [forward, setForward] = useState(true);
  const [sent, setSent] = useState(false);
  const id = useId();
  const result = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);
  const content = useGrowing();
  const { at } = place;
  const titleId = `${id}-title`;
  const alone = questions.length === 1;
  const answeredElsewhere = closed && !sent;
  const question = questions[at];
  const draft = question && (drafts[question.id] ?? draftOf(question));
  const answered = draft !== undefined && isAnswered(answerIn(draft));
  // A question opened again from the summary can come back without its answer.
  const complete = questions.every(
    ({ id, optional }) => optional === true || answers[id] !== undefined,
  );

  // The focus goes with the question, so it is read out and Tab goes on to its answers.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    (sent ? result.current : document.getElementById(titleId))?.focus();
  }, [titleId, at, sent]);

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
    const given = without(drafts, question.id);
    setDrafts(given);
    goOn(answersIn(questions, given));
  };
  const nextOnEnter = (event: KeyboardEvent) => {
    if (
      !sendsMessage(event) ||
      !(event.target instanceof Element) ||
      event.target.closest(
        "[role='radio'], [role='checkbox'], .ui-questionnaire__own",
      ) === null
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
      aria-labelledby={answeredElsewhere ? undefined : titleId}
      aria-label={answeredElsewhere ? text.closed : undefined}
      {...rest}
      className={classes("ui-questionnaire ui-lined", className)}
    >
      <div className="ui-questionnaire__stage">
        <div ref={content} className="ui-questionnaire__content">
          <Exchange value={answeredElsewhere} glides={false}>
            {answeredElsewhere ? (
              <ul className="ui-questionnaire__closed">
                {questions.map((each) => (
                  <li key={each.id}>{each.question}</li>
                ))}
              </ul>
            ) : (
              <>
                <div className="ui-questionnaire__head">
                  <ChangingText
                    render={<p />}
                    id={titleId}
                    tabIndex={-1}
                    className="ui-questionnaire__title"
                    text={
                      question?.question ?? (sent ? text.answers : text.summary)
                    }
                  />
                  <ChangingText
                    className="ui-questionnaire__count ui-chrome"
                    text={
                      question === undefined || alone
                        ? ""
                        : placeText(at + 1, questions.length, locale)
                    }
                  />
                </div>
                <Exchange value={at} glides={false}>
                  <div
                    className="ui-questionnaire__page"
                    data-forward={forward || undefined}
                    onKeyDown={nextOnEnter}
                  >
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
                                  : answerWords(each, given).map(
                                      (words, line) => (
                                        <span key={line}>{words}</span>
                                      ),
                                    )}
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
                          draft={drafts[question.id] ?? draftOf(question)}
                          labelledBy={titleId}
                          ownLabel={text.own}
                          onDraft={(next) =>
                            setDrafts({ ...drafts, [question.id]: next })
                          }
                          onNext={next}
                        />
                      </>
                    )}
                  </div>
                </Exchange>
              </>
            )}
          </Exchange>
        </div>
      </div>
      <Exchange value={sent || closed} className="ui-questionnaire__end">
        {sent || closed ? (
          <p
            ref={result}
            tabIndex={-1}
            className="ui-questionnaire__sent ui-chrome"
          >
            <DrawnCheck size={16} />
            {sent ? text.sent : text.closed}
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
                disabled={question === undefined ? !complete : !answered}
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
