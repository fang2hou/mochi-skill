# questionnaire-state

When a question counts as answered, what is sent of the form, the answer in words, and which question comes next.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/questionnaire-state
```

Files: `questionnaire-state.ts`. Comes with: `locale`.

Also exports: `placeText`, `emptyAnswer`, `isAnswered`, `draftOf( { kind, onlyOptions = false }: Question, { chosen, text }: Answer = emptyAnswer, ): Draft`, `withOption`, `withOwn`, `withWords`, `answerIn`, `answersIn`, `answerWords( { options = [] }: Question, { chosen, text }: Answer, ): readonly string[]`, `placeAfter`, `placeBefore`, `without(drafts: Drafts, id: string): Drafts`.
