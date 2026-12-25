# message

One turn of a conversation with an agent: the user's in a bubble at the end side, the agent's as plain text over the full width, with files above and actions below; `writing` while the answer is on its way.

Not for: a chat between people with many names (`list`), a Markdown renderer or a client for a model; pass what yours makes as children.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/message
```

Files: `message.tsx`, `message.css`. Comes with: `announcement`, `button`, `copy-button`, `feedback`, `icon`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Conversation`: plus the props of `<div>`
- `Message`: `from: MessageFrom`, `writing?: boolean`, `speaker?: string`, `writingLabel?: string`; plus the props of `<article>`
  - `writing`: The answer is on its way. It is read out once it is whole, not letter by letter.
  - `speaker`: Who speaks, for a screen reader.
- `MessageContent`: plus the props of `<div>`
- `MessageActions`: plus the props of `<div>`
- `MessageCopy`: `tone?: "plain" | "quiet"`, `labelled?: boolean`, `label?: string`, `copyingLabel?: string`, `copiedLabel?: string`, `className?: string`, `text?: CopyButtonProps["text"]`
  - `labelled`: Shows the word beside the icon.
  - `text`: Without it the words of the message are copied as they stand.
- `MessageRetry`: `label?: string`; plus the props of Base UI `IconButton`
- `MessageRating`: `value: Rating | undefined`, `onValueChange: (value: Rating | undefined) => void`, `goodLabel?: string`, `badLabel?: string`
  - `onValueChange`: A second press takes the rating back.

## Types

- `MessageFrom`: `"user" | "agent"`
- `CopyButtonProps`: `{ text: string | (() => string); tone?: "plain" | "quiet"; labelled?: boolean; label?: string; copyingLabel?: string; copiedLabel?: string; className?: string }`
- `Rating`: `"good" | "bad"`

## Sample

```tsx
import { Conversation, Message, MessageContent } from "./message";

<Conversation>
  <Message from="user">
    <MessageContent>When do I have to hand in my travel expenses?</MessageContent>
  </Message>
  <Message from="agent">
    <MessageContent>Hand them in within ten days of coming back. Photos of the receipts are fine, as long as the date and the amount can be read. If you travel near the end of the month, the monthly closing date comes first, so send them early to be paid back with your next salary.</MessageContent>
    <Actions />
  </Message>
  {asked !== undefined && (
    <>
      <Message from="user">
        <MessageContent>{asked}</MessageContent>
      </Message>
      <Message from="agent" writing={reply.writing}>
        <MessageContent>
          {function slice() { [native code] }(0, reply.shown)}
        </MessageContent>
        <Actions onRetry={answer} />
      </Message>
    </>
  )}
</Conversation>
```
