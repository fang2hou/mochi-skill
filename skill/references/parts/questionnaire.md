# questionnaire

The agent asks back: one question at a time, a choice, several or free words, and all answers once more before they are sent. Every choice ends with a row for the user's own words, and a message sent from the `composer` below answers as well (`closed`).

Not for: a yes or no to an action (`approval`), a form the user opened (`field`).

```sh
bunx shadcn@latest add fang2hou/mochi/questionnaire
```

Files: `questionnaire.tsx`, `questionnaire.css`. Comes with: `button`, `changing-text`, `check-box`, `choice`, `composer-keys`, `exchange`, `feedback`, `icon`, `is-composing`, `part`, `questionnaire-state`, `radio-group`, `stable-text`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Questionnaire`: `questions: readonly Question[]`, `onSubmit: (answers: Answers) => void`, `defaultAnswers?: Answers`, `closed?: boolean`, `summaryTitle?: string`, `submitLabel?: string`, `sentText?: string`, `closedText?: string`; plus the props of `<section>`
  - `onSubmit`: The answers by the id of the question. One that was passed over is missing; `text` holds the user's own words.
  - `closed`: The user has answered with a message instead. While questions are open, keep the `Composer` below usable, pass what is sent there to the agent as the answer, and set this: nothing can be chosen any more.

## Types

- `Question`: `{ id: string; question: string; note?: string; kind: "single" | "multiple" | "text"; options?: readonly QuestionOption[]; onlyOptions?: boolean; optional?: boolean; placeholder?: string }`
- `Answers`: `Readonly<Record<string, Answer>>`

## Sample

```tsx
import { Questionnaire } from "./questionnaire";

<Questionnaire
  style={{ width: 560 }}
  questions={[
    {
      id: "format",
      question: "What kind of report do you need?",
      kind: "single",
      options: [
        { value: "page", label: "A summary on one page" },
        { value: "slides", label: "Slides for the meeting" },
        { value: "full", label: "A full report with the evidence" },
      ],
    },
  ]}
  onSubmit={(answers) => console.log(answers)}
/>;
```
