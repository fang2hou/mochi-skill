# feedback

A button whose work takes time: the spinner and the drawn check appear inside it, and its edge glows once (`FeedbackButton`, `useFeedback`).

Not for: work the page does by itself (`skeleton`, `progress-bar`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/feedback
```

Files: `feedback.tsx`, `feedback.css`. Comes with: `button`, `confirm-glow`, `part`, `ui-text`.

## Components

- `Thinking`: `label?: string`; plus the props of `<span>`
- `DrawnCheck`: `size?: 16 | 20`; plus the props of `<svg>`
- `Spinner`: `size?: 16 | 20`; plus the props of `<svg>`
- `FeedbackButton`: `tone: ButtonTone`, `size?: ButtonSize`, `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`, `feedback: Feedback`, `workingLabel?: string`, `doneLabel?: string`; plus the props of Base UI `Button`

Also exports: `useFeedback(): { readonly state: Feedback; readonly run: (task: () => Promise<boolean | void>) => Promise<void>; }`.

## Types

- `Feedback`: `"idle" | "working" | "done"`

## Sample

```tsx
const saving = useFeedback();

<FeedbackButton
  tone="primary"
  feedback={saving.state}
  onClick={() => void saving.run(save)}
>
  保存
</FeedbackButton>;
```
