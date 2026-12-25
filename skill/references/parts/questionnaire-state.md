# questionnaire-state

When a question counts as answered, the answer in words, and which question comes next.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/questionnaire-state
```

Files: `questionnaire-state.ts`. Comes with: `locale`.

Also exports: `placeText`, `otherValue`, `emptyAnswer`, `isAnswered(question: Question, answer: Answer): boolean`, `answerWords( question: Question, answer: Answer, ): readonly string[]`, `placeAfter`, `placeBefore`, `without(answers: Answers, id: string): Answers`.
