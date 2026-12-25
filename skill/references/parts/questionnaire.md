# questionnaire

The agent asks back: one question at a time, a choice, several or free words, and all answers once more before they are sent.

Not for: a yes or no to an action (`approval`), a form the user opened (`field`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/questionnaire
```

Files: `questionnaire.tsx`, `questionnaire.css`. Comes with: `button`, `check-box`, `choice`, `composer-keys`, `exchange`, `feedback`, `icon`, `input`, `part`, `questionnaire-state`, `radio-group`, `stable-text`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Questionnaire`: `questions: readonly Question[]`, `onSubmit: (answers: Answers) => void`, `defaultAnswers?: Answers`, `summaryTitle?: string`, `submitLabel?: string`, `sentText?: string`; plus the props of `<section>`

## Types

- `Question`: `{ id: string; question: string; note?: string; kind: "single" | "multiple" | "text"; options?: readonly QuestionOption[]; allowsOther?: boolean; optional?: boolean; placeholder?: string }`
- `Answers`: `Readonly<Record<string, Answer>>`
- `Answer`: `{ chosen: readonly string[]; text: string }`

## Sample

```tsx
import { Questionnaire } from "./questionnaire";

<Questionnaire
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
  onSubmit={() => undefined}
/>;
```
