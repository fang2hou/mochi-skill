# Catalogue

Generated from the library; do not edit. One line per part: what it is for, and what it is not for. The props, the command and a sample of a part are in `parts/<name>.md`.

## Basics

- `button`: Anything a press sets off; `IconButton` where the icon alone is understood, with its name as `label`. Not for: work the user waits for (`feedback`), an on and off state (`toggle`).
- `icon`: Every Lucide icon, at one of five sizes with a stroke that fits. The outline of `lucide-react` is the rule; from `lucide-extended-react` come the filled one for what is on (`pressedIcon` of a `toggle`) and the duotone one for a large, quiet place such as an `empty-state`, from 20 px up and best in the light. Not for: an icon on a tinted tile; the one exception is the mark of a `preview-card`; an agent, thinking or a voice (`agent-icons`).
- `ui-text`: The language of the texts the parts bring (Japanese, Chinese, Korean, English; any other reads English) and the locale of the dates: `UiTextProvider`, or `<html lang>` alone. Not for: the texts of the app itself.

## Inputs

- `check-box`: Something agreed to or picked out of a list, taking effect with the form. Not for: a setting that takes effect at once (`switch`).
- `combobox`: An option out of many, found by typing; several of them as chips. Not for: fewer than about 10 options (`select`).
- `field`: A label, a description and an error around one control; `Fieldset` around several. Not for: a control that has its label beside it (`check-box`, `radio-group`, `switch`).
- `inline-field`: Text that is read first and edited in its own place: a title, a name. Not for: a form (`input` in a `field`).
- `input`: One line of text. Not for: a search (`search-field`), a number (`number-field`), a title edited in its place (`inline-field`).
- `number-field`: A number with steps and a unit. Not for: a number that is only a name, such as a postal code (`input`); a rough amount (`slider`).
- `radio-group`: One of 2 to 5 options that need a sentence each. Not for: options of one word (`segmented-control`).
- `search-field`: A text that filters or searches, with a clear button.
- `segmented-control`: One of 2 to 4 short options, all in sight: a view, a mode, a period. Not for: whole panels of content (`tabs`), several at once (`toggle-group`).
- `select`: One or several of about 5 to 20 known options, composed by hand. Not for: 2 to 4 short options (`segmented-control`), options one has to search (`combobox`), commands (`menu`).
- `select-menu`: The same as `select` from an array of options, with columns of figures to compare. Not for: options with a layout of their own (`select`).
- `slider`: A rough amount or a range on a scale. Not for: an exact number (`number-field`).
- `switch`: A setting that is on or off and takes effect at once. Not for: a choice confirmed with a button (`check-box`).
- `tabs`: Panels of one subject of which one is shown. A panel never decides the width: in a parent that shrinks to its content the row of tabs does, or the `width` you set. Not for: a value (`segmented-control`), the pages of an app (links).
- `textarea`: Several lines; it grows with its content.
- `toggle`: One button that stays pressed: a filter, a pin. Not for: a setting in a form (`switch`).
- `toggle-group`: Several toggles that belong together, one or more pressed. Not for: exactly one of a few (`segmented-control`).

## Overlays

- `alert-dialog`: A question before something that cannot be undone; `ConfirmDialog` is the usual form. Not for: news (`toast`), anything that can be undone (do it, and offer the undo in a `toast`).
- `context-menu`: The same commands on a right click. Not for: the only way to a command; put it into a `menu` too.
- `dialog`: A task that has to be finished or left before going on, in five sizes from a short question to nearly the whole window (`size`). Not for: a question of yes or no (`alert-dialog`), a detail beside its trigger (`popover`), a detail with the page still in mind (`drawer`), what needs an address of its own (a page).
- `drawer`: A detail or a list from the edge, with the page still in mind; the sheet from below on a phone. Not for: a question (`alert-dialog`), a short task (`dialog`).
- `floating-panel`: A popover the app opens itself, at an element or a place in a text. Not for: a panel with a trigger of its own (`popover`).
- `menu`: Commands on one thing, behind a button. Not for: a value in a form (`select`), one or two commands there is room for (`button`).
- `popover`: A small panel at its trigger: filters, details, two or three fields. Not for: a list of commands (`menu`), a hint (`tooltip`).
- `portal-host`: A part of the page in a small window that stays in front (Picture-in-Picture): its menus, tips and dialogs open there and not in the page behind. Not for: an ordinary page; nothing is needed there.
- `preview-card`: A look at what lies behind a link, on hover: a mark that tells the kind, the title with one quiet line, a short text, then facts (`FactList`). Each is optional, and the card keeps the distances. Not for: anything one has to press or cannot find elsewhere (`popover`); a `badge` for the kind, which the mark tells.
- `toast`: News of something that happened elsewhere or can be undone. Not for: the success of the button just pressed (`feedback`), an error in a form (`field`), a lasting state (`notice`).
- `tooltip`: The name or the shortcut of a control, on hover and focus. Not for: anything the user must read, a link or a button (`popover`); `IconButton` has its tooltip already.

## Display

- `avatar`: A person, as a picture, a short name or initials; several in an `AvatarGroup`.
- `badge`: The state of a thing in one word, filled. Not for: a property, a topic or a person (`chip`), anything to press (`button`).
- `chip`: A property, a topic or a small fact beside others. Not for: a state (`badge`), a filter to press (`toggle`).
- `error-bar`: What failed in this place, and the way on. Not for: advice or a state (`notice`), an error of one field (`field`).
- `facts`: Facts or figures side by side in one line, told apart by space and weight (`Facts`, `Tallies`), or each with its name in two columns (`FactList`). Not for: a state (`badge`), columns that line up from row to row (`list`, `table`), the figures a page is about (`stat-tile`).
- `feedback`: A button whose work takes time: the turning mark and the drawn check appear inside it, and its edge glows once (`FeedbackButton`, `useFeedback`). Not for: work the page does by itself (`skeleton`, `progress-bar`).
- `kbd`: A key or a shortcut in a text or at the end of a row.
- `meter`: A measured share of a limit: storage, a quota. Not for: progress (`progress-bar`).
- `progress-bar`: How far a piece of work is. Not for: a share of a limit (`meter`), work without a known end (`spinner`).
- `separator`: A line between groups that space alone does not part. Not for: a mark between two words or facts (space, colour, a `chip`), a line between a header and its page.
- `skeleton`: Loading: one bar in the place of one word, picture or button on its way, at its final size. Not for: a whole text, list, table, card or chart (`skeleton-shape`), a press being worked on (`feedback`).
- `skeleton-shape`: Loading: the shape of a text, rows of a list, a table, a card or a chart, as high as the real one, in a `SkeletonGroup` that is announced once. `Exchange` brings it and takes it away. Not for: a single value (`skeleton`), a press being worked on (`feedback`), work without a shape (`spinner`).
- `spinner`: The turning mark for work without a known end, in the text colour and the sizes of the icons: in a button, a badge, a field, an empty state. Not for: content whose shape is known (`skeleton`), work that can be measured (`progress-bar`), a press on a button (`feedback` brings it).
- `stable-text`: A text that changes in place among a known few, at the width of the longest. Its letters pass as in `changing-text`. Not for: a free text or a figure (`changing-text`).

## Layout

- `accordion`: Several parts of a kind, each under its heading. Any number stays open; `multiple={false}` keeps one. In a parent that shrinks to its content set a `width`. Not for: content most people need; show it.
- `button-pair`: Two actions of one level whose place may get narrow. Not for: the two buttons at the foot of a dialog (`DialogFooter`).
- `card`: One subject on the page with a title, content and actions. Not for: a card inside a card (`surface` or space), each row of a list (`list`).
- `collapsible`: One part that opens and closes. What it opens never decides its width: in a parent that shrinks to its content set a `width`. Not for: several of a kind (`accordion`).
- `empty-state`: The place of a list with nothing in it, and the first step. Not for: loading (`skeleton`), a failure (`error-bar`).
- `floating-bar`: Actions on a selection, floating over the content.
- `list`: Rows that open something, with a state and actions of their own. Not for: figures to compare (`table`).
- `notice`: A lasting word about the page or the section it stands in. Not for: news (`toast`), a failure with a way on (`error-bar`).
- `page`: The frame of a screen that fills the window, in columns; `EntryPage` for a single card.
- `page-header`: The bar over a screen: where one is, its name, its actions.
- `pane`: A border around a part of a screen: an error in it leaves the rest working.
- `resizable`: Panels side by side or above each other whose line is drawn by hand and by key, such as a list and its letter: `ResizablePanelGroup`, `ResizablePanel` with its sizes in pixels or as a share, `ResizableHandle` between them. `collapsible` lets a panel go to nothing, and with `collapsedSize` it becomes a rail instead: a `List` in it shows only its marks, a `count` as a dot, a `ListLabel` as a line. The rail is as wide as the mark with its room on both sides (56 for icons of 16 px in rows with 8 px beside them), and each row takes a `Tooltip` with its name while `onCollapsedChange` says so. A rail is right for a few places people know well, each with a clear icon of its own; a list whose rows look alike without their names, such as letters or files, goes to nothing. `ResizablePanelHead` holds the name of the panel and the button that folds it, `storageKey` remembers the sizes. Not for: the pages of an app beside the content (`sidebar`, which has it); columns that fit the window by themselves (`page`).
- `scroll-area`: Everything that scrolls, with its fades and its own bar. Not for: the body of a dialog (`DialogScroll`), a menu or a select, which scroll by themselves.
- `sidebar`: The pages of an app or a site beside the content, in groups, with search; `SidebarProvider` around the page, `SidebarTrigger` in its header. With `collapsible` the button and Cmd or Ctrl with B hide it, and while it is hidden it comes in over the page when the pointer goes to its edge. With `resizable` its width is drawn at the edge. `storageKey` remembers both, and in a narrow window it is a drawer by itself. `SidebarPage` is the page beside it: a long one is laid out once while the sidebar goes or comes, and not in every frame. Not for: views of one page (`tabs`), records that open (`list`), commands (`menu`).
- `stat-tile`: A figure with its name; one of a group may be the main one. Not for: a figure inside a sentence or a row.
- `surface`: A painted area with the right corners, for a frame of your own. Not for: ordinary content (`card`).
- `table`: Records compared column by column. Not for: rows that open something (`list`).
- `toolbar`: Tools for one thing in a row, walked with the arrow keys. Not for: the actions of a page (`page-header`).

## Time

- `calendar`: A month open on the page, in any locale: names, first day of the week and days off follow `<html lang>`, `UiTextProvider` or `locale`. Not for: a date in a form (`date-picker`).
- `date-picker`: A date in a form.
- `day-label`: A date in words with its weekday.
- `elapsed-time`: A running clock since a moment.
- `time-range-picker`: A start and an end within a day.

## Motion

- `caret`: The drawn text cursor in an editor of your own.
- `changing-text`: A short text, a figure, a title or a command that changes in its place: the letters both have stay as they are, the others pass each other, and what follows glides along. Not for: a label among a known few that must keep its width (`stable-text`), larger content (`exchange`), text that is being written, a clock that ticks (`elapsed-time`).
- `exchange`: Content that is exchanged in one place: it fades over, the room glides to the new height, and what takes time shows its `skeleton`, neither too early nor too briefly. Not for: panels under tabs (`tabs`; they have it), a word, a figure or a command (`changing-text`), a label among a known few (`stable-text`), text that is being written.
- `following-plate`: The ground that follows the pointer and the soft one that goes to the current row, in a column of rows of your own. Put it first in the column, which is positioned and has 4 px free at its sides. A row takes the ink as far as the ground lies under it and turns bold once it has arrived; `--plate-row-ink` is the ink of the other rows, and `ui-bold-room` with `data-text` keeps the room of a bold name. Not for: `sidebar`; it has it. A row of segments or tabs (`selection-thumb`).
- `lazy-code`: A heavy part loaded on hover or in idle time, without a flash.
- `presence`: Fading and moving out of an element the parts do not cover. Not for: overlays; each brings its motion.
- `selection-thumb`: The ground that slides to the selected item in a control of your own. Put it first in the track. Give the items `color: var(--ground-ink, var(--color-text-2))` and a radius, say another ink of theirs, such as that of a hover, in `--track-ink`, give the track `isolation: isolate`, and write the bold look for `[data-selected]`: the part holds it back until the ground is there. Not for: `tabs` and `segmented-control`; they have it.
- `shimmer-text`: A few words that say what is being worked on, with a soft white light passing over them until it is done. `--shimmer-color` gives it a colour of your own. Not for: words that are to be noticed (`badge`, `notice`), text one reads at length.
- `steady-corners`: Corners that keep their radius while Motion stretches a box. Give it to a ground without text and lay the text over it, or the letters are stretched too. The box is never lower than twice its radius.

## AI agents

- `agent-icons`: The signs of an agent and of what AI wrote (`AgentIcon`), another agent it hands work to (`SubAgentIcon`), thinking (`ThinkingIcon`) and a spoken conversation (`VoiceIcon`), for screens of your own; the parts have them already. `AgentFilledIcon` stands for an agent without a logo among logos. They go through `Icon`. Not for: a tool call (`Wrench`) or dictation (`Mic`); stars, a brain or a robot beside them.
- `approval`: The agent asks before it acts, in the flow of the conversation; the answer stays where the buttons were. A field takes what should be done instead (`withoutWords` leaves it out). Not for: a question about the user's own press (`alert-dialog`).
- `attachment`: A file that goes with a message: its name, size, upload and failure, with a small picture where there is one; several in an `AttachmentList`. Not for: the files of a folder (`list`).
- `chat-thread`: The scrolling conversation with an agent: a question goes to the top and its answer grows below it, the view follows until the reader scrolls up, earlier messages load above without a jump. Not for: a few turns on a page that scrolls anyway (`Conversation` from `message`), a list of records (`list`).
- `checkpoint`: A point between two turns of a conversation one can return to. Not for: the days of a list (`day-label`).
- `code-block`: Code with its file name and a copy button (`CodeBlock`), and a command in one line (`CodeCommand`). Not for: a key or a shortcut (`kbd`), code one can edit.
- `composer`: The box in which one writes to an agent: grows, takes tools and files, also pasted or dropped, sends with Enter, and its send button becomes stop while the agent works. With `onQueue` one writes on meanwhile (`message-queue`), `voice` and `row` take `dictation`, and `onTalk` starts a `voice-conversation` from the empty box. Not for: a comment or a field in a form (`textarea`).
- `context-meter`: How much of the room of a conversation is used: a small ring for the row of a `composer`, with the parts on hover or press. Not for: any other share of a limit (`meter`).
- `dictation`: Speaking instead of typing: a microphone beside send (`DictationButton`, for `voice` of a `composer`), and the row that takes the place of the tools while it listens (`Dictation`, for `row`), with the voice, the time, cancel and accept, and what is wrong when nothing comes. Words that are not certain yet go into `uncertain`. Not for: talking with the agent (`voice-conversation`), recording sound; it asks for no microphone and recognises nothing.
- `file-changes`: The files an agent changed, folder by folder, with the lines added and removed. Not for: the files of a folder (`list`), files that go with a message (`attachment`).
- `marker`: One line in a conversation that nobody has said: a state, an event, a date, where something new begins. Not for: the steps of an agent (`run-steps`), a failure with a way on (`error-bar`), a line between groups of a page (`separator`).
- `message`: One turn of a conversation with an agent: the user's in a bubble at the end side, the agent's as plain text over the full width, with files above and actions below; `writing` while the answer is on its way. Not for: a chat between people with many names (`list`), a Markdown renderer or a client for a model; pass what yours makes as children.
- `message-editor`: Changing a message of one's own where it stands (`EditableContent` in the place of `MessageContent`), and the way back to what it was before (`MessageVersions`). `MessageEditor` is the field alone. Not for: a title or a name (`inline-field`).
- `message-queue`: What was written while the agent still answers, above the `composer` with `onQueue`: edit, remove, or send at once. Not for: the steps of a task (`plan`).
- `model-picker`: Which model answers and how long it thinks, two quiet menus side by side for the row of a `composer`. Not for: a choice in a form (`select-menu`).
- `plan`: What an agent intends to do and how far it is, visible while the work goes on; also a queue or a list of tasks. Not for: what it did, told in the conversation (`run-steps`).
- `questionnaire`: The agent asks back: one question at a time, a choice, several or free words, and all answers once more before they are sent. Every choice ends with a row for the user's own words, and a message sent from the `composer` below answers as well (`closed`). Not for: a yes or no to an action (`approval`), a form the user opened (`field`).
- `read-aloud`: The last of the `MessageActions`: read an answer aloud, pause, go on and stop. The voice belongs to the app. Not for: talking with the agent (`voice-conversation`), a player for sound.
- `reasoning`: What an agent thinks: open while the words come, one line afterwards. Not for: the answer itself (`message`), work in steps (`run-steps`).
- `run-steps`: What an agent does and did, step by step; one line once it is finished. Not for: steps the user goes through, a share that can be measured (`progress-bar`).
- `source`: Where a statement comes from: the small number in the sentence with its card (`SourceMark`), and the list under the answer (`SourceList`). Not for: an ordinary link in a text (`preview-card`).
- `sub-agent`: Another agent that was given a part of the work: its task, its own steps and its report. Not for: the agent's own steps (`run-steps`).
- `suggestion`: Short prompts that one press sends, at the start of a conversation or after an answer. Not for: filters (`toggle-group`), commands (`menu`), a choice the agent waits for (`approval`).
- `terminal-run`: A command an agent runs, with its output as it comes in (`TerminalRun`); inside a step of `run-steps`, `TerminalOutput`. Not for: a command the user is to copy (`code-block`).
- `tool-call`: One use of a tool from input to result or error (`ToolCall`); inside a step of `run-steps`, `ToolCallDetail`. Not for: several in a row (`run-steps`), a command (`terminal-run`).
- `voice-conversation`: Talking with an agent instead of writing, in the place of the thread: a mochi that listens, thinks and speaks, subtitles, mute, interrupt and end. What was said belongs in the thread as ordinary messages. Not for: one message by voice (`dictation`), a call between people.
- `voice-face`: The mochi of a `voice-conversation` alone, at any size, drawn flat in two colours: white it listens or thinks, in the highlight of the theme and with a gloss it speaks, honey in ink and gold. Not for: an avatar in a list (`avatar`), a sign of work in a line (`spinner`).
- `voice-level`: A voice as a row of lines, still while nobody speaks; a plain bar under reduced motion. Not for: a share of something (`meter`), the picture of a recording.

## Helpers

- `announcement`: One sentence said politely by a screen reader when something changes that has no text of its own on the page. Not for: an error (`error-bar`), news (`toast`); both are announced already.
- `chat-follow`: Where the view of a `chat-thread` belongs, worked out from its sizes.
- `chat-scroll`: Moves the view of a `chat-thread`: follows, lets go, keeps the place.
- `choice`: The label, the description and the card around a check box, radio or switch.
- `column-room`: Finds how many columns of a `list` can be read in the room it has. The title stays, and the last columns go first.
- `composer-keys`: Whether a key press sends a message: Enter alone, and never while an input method converts.
- `confirm-glow`: One soft light from the edge of a control of your own, once its check is drawn: call `confirmGlow(control, { after })` in the handler of the press. `--glow-color`, `--glow-spread` and `--glow-duration` set it. Not for: `feedback`, `check-box` and `toast`, which do it already; a value that changed by itself, a first render, an error, decoration.
- `context-use`: The share of a conversation's room that is used, when it runs low, and large amounts as each language writes them.
- `copy-button`: A button that puts a text into the clipboard and draws a check, as an icon or with its word.
- `crossing`: The one rule for whatever crosses in a place: the shares of the old and the new add up to a whole at every moment.
- `error-reports`: Where the errors a `pane` caught are sent.
- `file-name`: The kind of a file, its size in words, and its name cut so that the extension stays.
- `file-tree`: Folders and files from a list of paths, and the sum of their changed lines.
- `glide`: The springs of something that moves along one axis.
- `ground-arrival`: The way of a ground that slides, frame by frame, when it lies under the chosen item, which turns bold then, and how much of the letters it covers.
- `header-room`: Finds the place of the navigation in a `page-header`, from the widths of what stands there.
- `is-composing`: Whether a key press belongs to an input method; ask it before Enter or Escape does anything.
- `letter-passage`: Draws the letters of `changing-text` on their way, while the text itself stays whole in the page.
- `light-room`: How far the light of `confirm-glow` may shine on each side of a control.
- `minutes-since`: The whole minutes since a moment, kept up to date.
- `plate-motion`: The springs of a ground that slides along a row and can be sent elsewhere at any moment.
- `press`: Which class makes a control of your own give way under a press (`pressClass`), how far (`pressScale`), and which makes a label and the control in it one press (`pressWholeClass`). Not for: `button`, `toggle`, `menu`, `list` and the other parts, which do it already.
- `questionnaire-state`: When a question counts as answered, what is sent of the form, the answer in words, and which question comes next.
- `run-line`: The one shape of everything an agent does: icon, sentence, time and what lies behind it. `run-steps`, `reasoning`, `tool-call`, `terminal-run` and `sub-agent` are built on it.
- `run-state`: Whether a run of steps goes on, is done or has failed.
- `segment-room`: Finds the places of the names in a row of `tabs` or a `segmented-control` that has little room, and keeps the chosen one in view.
- `sliding-ground`: One element that slides along a row to a place of any length by its transform, keeps its corners, and goes on from its place and at its speed when it is sent elsewhere.
- `soft-ground`: The way of the grounds of a list, known before it begins: the soft one of the current row, the one under the pointer that it covers, and the row at a height.
- `soft-plates`: The plates of a list, moved by the browser alone along the way that `soft-ground` works out.
- `soft-shape`: Closed curves without a corner, as the `d` of a path: the outline of the mochi and what lies at one distance around it, and ovals whose halves move on their own.
- `spoken-text`: Text that comes with a voice: settled words in full ink, uncertain ones or those still to be said quieter.
- `state-icon`: The outline of an icon that fades to its filled form in one place, right inside a button of your own with `aria-pressed`: `<StateIcon off={…} on={…} />`. Not for: a `toggle`, which has it as `pressedIcon`; icons with two meanings, such as play and pause.
- `text-change`: Which letters two texts share, and the way of each letter from the one to the other, from any moment of an earlier change.
- `time-format`: Clock times, durations and dates in any locale.
- `use-auto-height`: The height of a text box that follows its content.
- `use-follow-end`: Keeps the end of growing text in sight in a `scroll-area`, until the user scrolls up.
- `use-now`: The current time, for everything that counts.
- `use-stream-level`: How loud a `MediaStream` is, as the `level` of `dictation`, `voice-level` and `voice-conversation`. It asks for no microphone; the app passes the stream.
- `use-takeover`: For a mode that takes the place of what one was doing: it has the focus, Escape leaves it, and the focus goes back.
- `voice-look`: The eyes and the mouth of a `voice-face`: how they look in each state, when they blink and when they smile.
- `voice-motion`: How a voice moves things: the level as a number or a function asked once per frame, its rise and fall, and the spring of the dough.
