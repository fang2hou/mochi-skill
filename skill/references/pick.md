# Pick

Start from what the person has to do, not from a part. [The catalogue](catalogue.md) has one line for each part, with what it is not for; the tables here settle the choices that are often made wrongly.

## By need

| Somebody has to…                       | Take                                                     | Not                                 |
| -------------------------------------- | -------------------------------------------------------- | ----------------------------------- |
| choose one of 2 to 4 words             | `segmented-control`                                      | `select`, `tabs`                    |
| choose one of 2 to 5 sentences         | `radio-group` with `Choice`                              | `segmented-control`                 |
| choose one of 5 to 20                  | `select`, or `select-menu` from an array                 | `<select>`, `menu`                  |
| find one of many                       | `combobox`                                               | `select`                            |
| turn a setting on, at once             | `switch` in a `Choice` with `controlAtEnd`               | `check-box`                         |
| agree, or pick several, then send      | `check-box` in a `Choice`                                | `switch`                            |
| keep a filter pressed                  | `toggle`, `toggle-group`                                 | `chip`, `badge`                     |
| run a command out of several           | `menu`, and `context-menu` for the same                  | `select`                            |
| finish something short before going on | `dialog`                                                 | `popover`                           |
| confirm what cannot be undone          | `ConfirmDialog` from `alert-dialog`                      | `window.confirm`, `dialog`          |
| see or set a detail beside its trigger | `popover`                                                | `dialog`, `tooltip`                 |
| know the name of an icon button        | nothing: `IconButton` shows its `label`                  | `title`, `tooltip` around it        |
| know that the button worked            | `FeedbackButton` from `feedback`                         | `toast`                             |
| know what happened elsewhere, or undo  | `toast`                                                  | `alert-dialog`                      |
| know a lasting state of the page       | `notice`                                                 | `toast`                             |
| know what failed here, and go on       | `error-bar`; in a field, `FieldMessage error`            | `toast`                             |
| wait while something is loading        | `skeleton-shape` in an `exchange`; one value: `skeleton` | an empty area, a lone spinner       |
| see other content in the same place    | `exchange`, or `tabs`                                    | a bare condition, which flashes     |
| know that something is being worked on | `spinner` with words, or `shimmer-text` alone            | both at once in every row           |
| see the state of a thing               | `badge`                                                  | coloured text, a coloured dot       |
| see its properties                     | `facts` in a line, `chip`, or a column                   | words joined by `·`                 |
| open one of several records            | `list`                                                   | `table` with a link in each row     |
| compare records by columns             | `table`                                                  | `list`                              |
| talk with an agent over many turns     | `chat-thread` with `message` in it                       | `scroll-area` with code to scroll   |
| start without knowing what to ask      | `suggestion`                                             | an example as a placeholder         |
| know a date or a state in the talk     | `marker`                                                 | a `message`, a `badge`              |
| write to an agent                      | `composer`                                               | `textarea` with a button            |
| speak instead of typing                | `dictation` in a `composer`                              | a dialog with a record button       |
| talk with an agent                     | `voice-conversation` in the place of the `chat-thread`   | a glowing ball, a `dialog`          |
| hear an answer                         | `read-aloud` in the `MessageActions`                     | a player with a time line           |
| write on while it answers              | `message-queue` above the `composer` with `onQueue`      | a locked field                      |
| ask the same thing in other words      | `EditableContent` from `message-editor`                  | a second message                    |
| read what an agent says                | `message`                                                | `card` for each turn                |
| see what an agent does                 | `run-steps`                                              | `progress-bar`, a spinner alone     |
| follow what an agent thinks            | `reasoning`                                              | grey text in the answer             |
| check one tool, command or helper      | `tool-call`, `terminal-run`, `sub-agent`                 | `accordion`, a raw log              |
| see what an agent intends to do        | `plan`                                                   | check boxes one cannot tick         |
| allow what an agent wants to do        | `approval`                                               | `alert-dialog`                      |
| answer what an agent asks              | `questionnaire`                                          | several questions in a `message`    |
| answer an agent in words of their own  | `questionnaire` and `approval` as they are               | an option その他 that opens a field |
| choose who answers, and how            | `model-picker`                                           | two `select` in the `composer`      |
| see how much room is left              | `context-meter`                                          | a number of tokens alone            |
| check what an agent changed            | `file-changes`                                           | `table` of paths                    |
| go back in a conversation              | `checkpoint`                                             | `alert-dialog` before it            |
| check where a statement comes from     | `source`                                                 | a bare link at the end              |

## Frames of pages

- **A screen of an app**: `Page` holds a `PageHeader` (`PageTitle`, `PageHeaderNav`, `PageHeaderActions`) and a `PageBody` with `columns`. Each column scrolls by itself: a `ScrollArea` around a `PageColumn` of `Card`s. Where a column would get less than `leastColumn`, they stand one under the other and scroll as one.
- **Settings**: one column, one `Card` for each subject. In a card, a `Field` for each value, and a `Choice` with `controlAtEnd` for each `Switch`. Settings that take effect at once have no save button; the others share one `FeedbackButton` at the end of their card. Put it into a row of its own at the right; the buttons of a `CardFooter` share the whole width, which suits a small card.
- **Fields under each other** have no part: a `div` with `display: flex; flex-direction: column; gap: var(--space-8)`.
- **Sign-in, not found, broken**: `EntryPage` with one `Card size="large"`.
- **A list with its detail**: two columns, a `list` and a `Card`; on a narrow window the detail is a `drawer`.

```tsx
<Page>
  <PageHeader>
    <PageTitle icon={Settings} title="設定" />
  </PageHeader>
  <PageBody columns="minmax(0, 640px)" style={{ justifyContent: "center" }}>
    <ScrollArea>
      <PageColumn>
        <Card>…</Card>
      </PageColumn>
    </ScrollArea>
  </PageBody>
</Page>
```

## What not to use

- The browser's own `<select>`, date inputs, `alert`, `confirm`, `title` tooltips and scrollbars. A part covers each.
- Another library of components or icons beside mochi. Icons are Lucide, through `Icon`.
- A card in a card, a dialog over a dialog, a tooltip with something to press.
- Helpers (`part`, `field-box`, `option-list`, `segmented`, …). They come with the parts that need them.
