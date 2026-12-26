import type { PartNote } from "./catalogue";

export const partNotes: Readonly<Record<string, PartNote>> = {
  button: {
    use: "Anything a press sets off; `IconButton` where the icon alone is understood, with its name as `label`.",
    not: "work the user waits for (`feedback`), an on and off state (`toggle`).",
  },
  icon: {
    use: "Every Lucide icon, at one of five sizes with a stroke that fits. The outline of `lucide-react` is the rule; from `lucide-extended-react` come the filled one for what is on (`pressedIcon` of a `toggle`) and the duotone one for a large, quiet place such as an `empty-state`, from 20 px up and best in the light.",
    not: "an icon on a tinted tile; the one exception is the mark of a `preview-card`; an agent, thinking or a voice (`agent-icons`).",
  },
  "agent-icons": {
    use: "The signs of an agent and of what AI wrote (`AgentIcon`), another agent it hands work to (`SubAgentIcon`), thinking (`ThinkingIcon`) and a spoken conversation (`VoiceIcon`), for screens of your own; the parts have them already. `AgentFilledIcon` stands for an agent without a logo among logos. They go through `Icon`.",
    not: "a tool call (`Wrench`) or dictation (`Mic`); stars, a brain or a robot beside them.",
    sample: `import { AgentIcon } from "./agent-icons";
import { Button } from "./button";
import { Icon } from "./icon";

<Button tone="ai" leading={<Icon icon={AgentIcon} />}>
  Polish
</Button>`,
  },
  "state-icon": {
    use: "The outline of an icon that fades to its filled form in one place, right inside a button of your own with `aria-pressed`: `<StateIcon off={…} on={…} />`.",
    not: "a `toggle`, which has it as `pressedIcon`; icons with two meanings, such as play and pause.",
  },
  "ui-text": {
    use: "The language of the texts the parts bring (Japanese, Chinese, Korean, English; any other reads English) and the locale of the dates: `UiTextProvider`, or `<html lang>` alone.",
    not: "the texts of the app itself.",
  },
  input: {
    use: "One line of text.",
    not: "a search (`search-field`), a number (`number-field`), a title edited in its place (`inline-field`).",
  },
  textarea: { use: "Several lines; it grows with its content." },
  field: {
    use: "A label, a description and an error around one control; `Fieldset` around several.",
    not: "a control that has its label beside it (`check-box`, `radio-group`, `switch`).",
  },
  "inline-field": {
    use: "Text that is read first and edited in its own place: a title, a name.",
    not: "a form (`input` in a `field`).",
  },
  "search-field": {
    use: "A text that filters or searches, with a clear button.",
  },
  "number-field": {
    use: "A number with steps and a unit.",
    not: "a number that is only a name, such as a postal code (`input`); a rough amount (`slider`).",
  },
  select: {
    use: "One or several of about 5 to 20 known options, composed by hand.",
    not: "2 to 4 short options (`segmented-control`), options one has to search (`combobox`), commands (`menu`).",
  },
  "select-menu": {
    use: "The same as `select` from an array of options, with columns of figures to compare.",
    not: "options with a layout of their own (`select`).",
  },
  combobox: {
    use: "An option out of many, found by typing; several of them as chips.",
    not: "fewer than about 10 options (`select`).",
  },
  "check-box": {
    use: "Something agreed to or picked out of a list, taking effect with the form.",
    not: "a setting that takes effect at once (`switch`).",
  },
  "radio-group": {
    use: "One of 2 to 5 options that need a sentence each.",
    not: "options of one word (`segmented-control`).",
  },
  switch: {
    use: "A setting that is on or off and takes effect at once.",
    not: "a choice confirmed with a button (`check-box`).",
  },
  slider: {
    use: "A rough amount or a range on a scale.",
    not: "an exact number (`number-field`).",
  },
  "segmented-control": {
    use: "One of 2 to 4 short options, all in sight: a view, a mode, a period.",
    not: "whole panels of content (`tabs`), several at once (`toggle-group`).",
  },
  tabs: {
    use: "Panels of one subject of which one is shown. A panel never decides the width: in a parent that shrinks to its content the row of tabs does, or the `width` you set.",
    not: "a value (`segmented-control`), the pages of an app (links).",
  },
  toggle: {
    use: "One button that stays pressed: a filter, a pin.",
    not: "a setting in a form (`switch`).",
  },
  "toggle-group": {
    use: "Several toggles that belong together, one or more pressed.",
    not: "exactly one of a few (`segmented-control`).",
  },
  dialog: {
    use: "A task that has to be finished or left before going on, in five sizes from a short question to nearly the whole window (`size`).",
    not: "a question of yes or no (`alert-dialog`), a detail beside its trigger (`popover`), a detail with the page still in mind (`drawer`), what needs an address of its own (a page).",
  },
  "alert-dialog": {
    use: "A question before something that cannot be undone; `ConfirmDialog` is the usual form.",
    not: "news (`toast`), anything that can be undone (do it, and offer the undo in a `toast`).",
  },
  popover: {
    use: "A small panel at its trigger: filters, details, two or three fields.",
    not: "a list of commands (`menu`), a hint (`tooltip`).",
  },
  "floating-panel": {
    use: "A popover the app opens itself, at an element or a place in a text.",
    not: "a panel with a trigger of its own (`popover`).",
  },
  tooltip: {
    use: "The name or the shortcut of a control, on hover and focus.",
    not: "anything the user must read, a link or a button (`popover`); `IconButton` has its tooltip already.",
  },
  menu: {
    use: "Commands on one thing, behind a button.",
    not: "a value in a form (`select`), one or two commands there is room for (`button`).",
  },
  "context-menu": {
    use: "The same commands on a right click.",
    not: "the only way to a command; put it into a `menu` too.",
  },
  "preview-card": {
    use: "A look at what lies behind a link, on hover: a mark that tells the kind, the title with one quiet line, a short text, then facts (`FactList`). Each is optional, and the card keeps the distances.",
    not: "anything one has to press or cannot find elsewhere (`popover`); a `badge` for the kind, which the mark tells.",
    sample: `<PreviewCard>
  <PreviewCardTrigger href="/notes/42">Notes on the new prices</PreviewCardTrigger>
  <PreviewCardContent>
    <PreviewCardHead
      mark={
        <Avatar name="Document">
          <Icon icon={FileText} size={20} />
        </Avatar>
      }
    >
      <PreviewCardTitle>Notes on the new prices</PreviewCardTitle>
      <PreviewCardDetail items={["Updated 19 Dec", "4 pages"]} />
    </PreviewCardHead>
    <PreviewCardText>
      Compares three options for the yearly discount.
    </PreviewCardText>
    <FactList
      items={[
        ["Author", "Maya Reed"],
        ["Comments", "2 open"],
      ]}
    />
  </PreviewCardContent>
</PreviewCard>`,
  },
  toast: {
    use: "News of something that happened elsewhere or can be undone.",
    not: "the success of the button just pressed (`feedback`), an error in a form (`field`), a lasting state (`notice`).",
    sample: `// ToastProvider stands once around the app.
const toast = useToast();

const id = toast.add({
  type: "success",
  title: "議事録を削除しました",
  actionProps: { children: "元に戻す", onClick: () => toast.close(id) },
});`,
  },
  drawer: {
    use: "A detail or a list from the edge, with the page still in mind; the sheet from below on a phone.",
    not: "a question (`alert-dialog`), a short task (`dialog`).",
  },
  "portal-host": {
    use: "A part of the page in a small window that stays in front (Picture-in-Picture): its menus, tips and dialogs open there and not in the page behind.",
    not: "an ordinary page; nothing is needed there.",
  },
  badge: {
    use: "The state of a thing in one word, filled.",
    not: "a property, a topic or a person (`chip`), anything to press (`button`).",
  },
  chip: {
    use: "A property, a topic or a small fact beside others.",
    not: "a state (`badge`), a filter to press (`toggle`).",
  },
  "changing-text": {
    use: "A short text, a figure, a title or a command that changes in its place: the letters both have stay as they are, the others pass each other, and what follows glides along.",
    not: "a label among a known few that must keep its width (`stable-text`), larger content (`exchange`), text that is being written, a clock that ticks (`elapsed-time`).",
  },
  crossing: {
    use: "The one rule for whatever crosses in a place: the shares of the old and the new add up to a whole at every moment.",
  },
  "text-change": {
    use: "Which letters two texts share, and the way of each letter from the one to the other, from any moment of an earlier change.",
  },
  "letter-passage": {
    use: "Draws the letters of `changing-text` on their way, while the text itself stays whole in the page.",
  },
  "header-room": {
    use: "Finds the place of the navigation in a `page-header`, from the widths of what stands there.",
  },
  "column-room": {
    use: "Finds how many columns of a `list` can be read in the room it has. The title stays, and the last columns go first.",
  },
  "segment-room": {
    use: "Finds the places of the names in a row of `tabs` or a `segmented-control` that has little room, and keeps the chosen one in view.",
  },
  "stable-text": {
    use: "A text that changes in place among a known few, at the width of the longest. Its letters pass as in `changing-text`.",
    not: "a free text or a figure (`changing-text`).",
  },
  avatar: {
    use: "A person, as a picture, a short name or initials; several in an `AvatarGroup`.",
  },
  "progress-bar": {
    use: "How far a piece of work is.",
    not: "a share of a limit (`meter`), work without a known end (`spinner`).",
  },
  meter: {
    use: "A measured share of a limit: storage, a quota.",
    not: "progress (`progress-bar`).",
  },
  skeleton: {
    use: "Loading: one bar in the place of one word, picture or button on its way, at its final size.",
    not: "a whole text, list, table, card or chart (`skeleton-shape`), a press being worked on (`feedback`).",
  },
  "skeleton-shape": {
    use: "Loading: the shape of a text, rows of a list, a table, a card or a chart, as high as the real one, in a `SkeletonGroup` that is announced once. `Exchange` brings it and takes it away.",
    not: "a single value (`skeleton`), a press being worked on (`feedback`), work without a shape (`spinner`).",
  },
  kbd: { use: "A key or a shortcut in a text or at the end of a row." },
  separator: {
    use: "A line between groups that space alone does not part.",
    not: "a mark between two words or facts (space, colour, a `chip`), a line between a header and its page.",
  },
  facts: {
    use: "Facts or figures side by side in one line, told apart by space and weight (`Facts`, `Tallies`), or each with its name in two columns (`FactList`).",
    not: "a state (`badge`), columns that line up from row to row (`list`, `table`), the figures a page is about (`stat-tile`).",
  },
  feedback: {
    use: "A button whose work takes time: the turning mark and the drawn check appear inside it, and its edge glows once (`FeedbackButton`, `useFeedback`).",
    sample: `const saving = useFeedback();

<FeedbackButton
  tone="primary"
  feedback={saving.state}
  onClick={() => void saving.run(save)}
>
  保存
</FeedbackButton>;`,
    not: "work the page does by itself (`skeleton`, `progress-bar`).",
  },
  spinner: {
    use: "The turning mark for work without a known end, in the text colour and the sizes of the icons: in a button, a badge, a field, an empty state.",
    not: "content whose shape is known (`skeleton`), work that can be measured (`progress-bar`), a press on a button (`feedback` brings it).",
  },
  "shimmer-text": {
    use: "A few words that say what is being worked on, with a soft white light passing over them until it is done. `--shimmer-color` gives it a colour of your own.",
    not: "words that are to be noticed (`badge`, `notice`), text one reads at length.",
  },
  "error-bar": {
    use: "What failed in this place, and the way on.",
    not: "advice or a state (`notice`), an error of one field (`field`).",
  },
  surface: {
    use: "A painted area with the right corners, for a frame of your own.",
    not: "ordinary content (`card`).",
  },
  card: {
    use: "One subject on the page with a title, content and actions.",
    not: "a card inside a card (`surface` or space), each row of a list (`list`).",
  },
  "scroll-area": {
    use: "Everything that scrolls, with its fades and its own bar.",
    not: "the body of a dialog (`DialogScroll`), a menu or a select, which scroll by themselves.",
  },
  "button-pair": {
    use: "Two actions of one level whose place may get narrow.",
    not: "the two buttons at the foot of a dialog (`DialogFooter`).",
  },
  collapsible: {
    use: "One part that opens and closes. What it opens never decides its width: in a parent that shrinks to its content set a `width`.",
    not: "several of a kind (`accordion`).",
  },
  accordion: {
    use: "Several parts of a kind, each under its heading. Any number stays open; `multiple={false}` keeps one. In a parent that shrinks to its content set a `width`.",
    not: "content most people need; show it.",
  },
  toolbar: {
    use: "Tools for one thing in a row, walked with the arrow keys.",
    not: "the actions of a page (`page-header`).",
  },
  table: {
    use: "Records compared column by column.",
    not: "rows that open something (`list`).",
  },
  list: {
    use: "Rows that open something, with a state and actions of their own.",
    not: "figures to compare (`table`).",
  },
  resizable: {
    use: "Panels side by side or above each other whose line is drawn by hand and by key, such as a list and its letter: `ResizablePanelGroup`, `ResizablePanel` with its sizes in pixels or as a share, `ResizableHandle` between them. `collapsible` lets a panel go to nothing, and with `collapsedSize` it becomes a rail instead: a `List` in it shows only its marks, a `count` as a dot, a `ListLabel` as a line. The rail is as wide as the mark with its room on both sides (56 for icons of 16 px in rows with 8 px beside them), and each row takes a `Tooltip` with its name while `onCollapsedChange` says so. A rail is right for a few places people know well, each with a clear icon of its own; a list whose rows look alike without their names, such as letters or files, goes to nothing. `ResizablePanelHead` holds the name of the panel and the button that folds it, `storageKey` remembers the sizes.",
    not: "the pages of an app beside the content (`sidebar`, which has it); columns that fit the window by themselves (`page`).",
    sample: `<ResizablePanelGroup storageKey="letters" style={{ height: 440 }}>
  <ResizablePanel defaultSize={280} minSize={200} maxSize={420} collapsible>
    <LetterList />
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel minSize={320}>
    <Letter />
  </ResizablePanel>
</ResizablePanelGroup>

// A rail of icons. The padding stands around the list, never as a margin on it.
<ResizablePanel
  collapsible
  collapsedSize={56}
  minSize={176}
  collapsed={folded}
  onCollapsedChange={setFolded}
>
  <nav style={{ padding: "var(--space-4)" }}>
    <List size="compact" following>
      <ListItem>
        <Tooltip label="受信箱" side="inline-end" disabled={!folded}>
          <ListRow selected>
            <Icon icon={Inbox} />
            <ListText title="受信箱" count={12} />
          </ListRow>
        </Tooltip>
      </ListItem>
    </List>
  </nav>
</ResizablePanel>`,
  },
  sidebar: {
    use: "The pages of an app or a site beside the content, in groups, with search; `SidebarProvider` around the page, `SidebarTrigger` in its header. With `collapsible` the button and Cmd or Ctrl with B hide it, and while it is hidden it comes in over the page when the pointer goes to its edge. With `resizable` its width is drawn at the edge. `storageKey` remembers both, and in a narrow window it is a drawer by itself. `SidebarPage` is the page beside it: a long one is laid out once while the sidebar goes or comes, and not in every frame.",
    sample: `<SidebarProvider collapsible resizable storageKey="app-sidebar">
  <header>
    <SidebarTrigger />
  </header>
  <Sidebar label="ノートの場所">
    <SidebarSearch focusKey="/" value={word} onValueChange={setWord} />
    <SidebarContent>
      <SidebarGroup heading="自分用">
        <SidebarItem href="/inbox" icon={Inbox} trailing={12} current>
          受信箱
        </SidebarItem>
        <SidebarItem href="/drafts" icon={NotebookPen}>
          下書き
        </SidebarItem>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>;`,
    not: "views of one page (`tabs`), records that open (`list`), commands (`menu`).",
  },
  page: {
    use: "The frame of a screen that fills the window, in columns; `EntryPage` for a single card.",
  },
  "page-header": {
    use: "The bar over a screen: where one is, its name, its actions.",
  },
  notice: {
    use: "A lasting word about the page or the section it stands in.",
    not: "news (`toast`), a failure with a way on (`error-bar`).",
  },
  "stat-tile": {
    use: "A figure with its name; one of a group may be the main one.",
    not: "a figure inside a sentence or a row.",
  },
  "empty-state": {
    use: "The place of a list with nothing in it, and the first step.",
    not: "loading (`skeleton`), a failure (`error-bar`).",
  },
  "floating-bar": { use: "Actions on a selection, floating over the content." },
  pane: {
    use: "A border around a part of a screen: an error in it leaves the rest working.",
  },
  "day-label": { use: "A date in words with its weekday." },
  "elapsed-time": { use: "A running clock since a moment." },
  calendar: {
    use: "A month open on the page, in any locale: names, first day of the week and days off follow `<html lang>`, `UiTextProvider` or `locale`.",
    not: "a date in a form (`date-picker`).",
  },
  "date-picker": { use: "A date in a form." },
  "time-range-picker": { use: "A start and an end within a day." },
  exchange: {
    use: "Content that is exchanged in one place: it fades over, the room glides to the new height, and what takes time shows its `skeleton`, neither too early nor too briefly.",
    not: "panels under tabs (`tabs`; they have it), a word, a figure or a command (`changing-text`), a label among a known few (`stable-text`), text that is being written.",
  },
  presence: {
    use: "Fading and moving out of an element the parts do not cover.",
    not: "overlays; each brings its motion.",
  },
  caret: { use: "The drawn text cursor in an editor of your own." },
  "lazy-code": {
    use: "A heavy part loaded on hover or in idle time, without a flash.",
  },
  "confirm-glow": {
    use: "One soft light from the edge of a control of your own, once its check is drawn: call `confirmGlow(control, { after })` in the handler of the press. `--glow-color`, `--glow-spread` and `--glow-duration` set it.",
    not: "`feedback`, `check-box` and `toast`, which do it already; a value that changed by itself, a first render, an error, decoration.",
  },
  press: {
    use: "Which class makes a control of your own give way under a press (`pressClass`), how far (`pressScale`), and which makes a label and the control in it one press (`pressWholeClass`).",
    not: "`button`, `toggle`, `menu`, `list` and the other parts, which do it already.",
  },
  "light-room": {
    use: "How far the light of `confirm-glow` may shine on each side of a control.",
  },
  "steady-corners": {
    use: "Corners that keep their radius while Motion stretches a box. Give it to a ground without text and lay the text over it, or the letters are stretched too. The box is never lower than twice its radius.",
  },
  "selection-thumb": {
    use: "The ground that slides to the selected item in a control of your own. Put it first in the track. Give the items `color: var(--ground-ink, var(--color-text-2))` and a radius, say another ink of theirs, such as that of a hover, in `--track-ink`, give the track `isolation: isolate`, and write the bold look for `[data-selected]`: the part holds it back until the ground is there.",
    not: "`tabs` and `segmented-control`; they have it.",
  },
  "following-plate": {
    use: "The ground that follows the pointer and the soft one that goes to the current row, in a column of rows of your own. Put it first in the column, which is positioned and has 4 px free at its sides. A row takes the ink as far as the ground lies under it and turns bold once it has arrived; `--plate-row-ink` is the ink of the other rows, and `ui-bold-room` with `data-text` keeps the room of a bold name.",
    not: "`sidebar`; it has it. A row of segments or tabs (`selection-thumb`).",
  },
  "ground-arrival": {
    use: "The way of a ground that slides, frame by frame, when it lies under the chosen item, which turns bold then, and how much of the letters it covers.",
  },
  "sliding-ground": {
    use: "One element that slides along a row to a place of any length by its transform, keeps its corners, and goes on from its place and at its speed when it is sent elsewhere.",
  },
  "plate-motion": {
    use: "The springs of a ground that slides along a row and can be sent elsewhere at any moment.",
  },
  "soft-ground": {
    use: "The way of the grounds of a list, known before it begins: the soft one of the current row, the one under the pointer that it covers, and the row at a height.",
  },
  "soft-plates": {
    use: "The plates of a list, moved by the browser alone along the way that `soft-ground` works out.",
  },
  choice: {
    use: "The label, the description and the card around a check box, radio or switch.",
  },
  glide: { use: "The springs of something that moves along one axis." },
  "minutes-since": {
    use: "The whole minutes since a moment, kept up to date.",
  },
  "time-format": {
    use: "Clock times, durations and dates in any locale.",
  },
  "use-auto-height": {
    use: "The height of a text box that follows its content.",
  },
  "use-now": { use: "The current time, for everything that counts." },
  "is-composing": {
    use: "Whether a key press belongs to an input method; ask it before Enter or Escape does anything.",
  },
  message: {
    use: "One turn of a conversation with an agent: the user's in a bubble at the end side, the agent's as plain text over the full width, with files above and actions below; `writing` while the answer is on its way.",
    not: "a chat between people with many names (`list`), a Markdown renderer or a client for a model; pass what yours makes as children.",
  },
  composer: {
    use: "The box in which one writes to an agent: grows, takes tools and files, also pasted or dropped, sends with Enter, and its send button becomes stop while the agent works. With `onQueue` one writes on meanwhile (`message-queue`), `voice` and `row` take `dictation`, and `onTalk` starts a `voice-conversation` from the empty box.",
    not: "a comment or a field in a form (`textarea`).",
  },
  dictation: {
    use: "Speaking instead of typing: a microphone beside send (`DictationButton`, for `voice` of a `composer`), and the row that takes the place of the tools while it listens (`Dictation`, for `row`), with the voice, the time, cancel and accept, and what is wrong when nothing comes. Words that are not certain yet go into `uncertain`.",
    not: "talking with the agent (`voice-conversation`), recording sound; it asks for no microphone and recognises nothing.",
  },
  "voice-conversation": {
    use: "Talking with an agent instead of writing, in the place of the thread: a mochi that listens, thinks and speaks, subtitles, mute, interrupt and end. What was said belongs in the thread as ordinary messages.",
    not: "one message by voice (`dictation`), a call between people.",
  },
  "voice-face": {
    use: "The mochi of a `voice-conversation` alone, at any size, drawn flat in two colours: white it listens or thinks, in the highlight of the theme and with a gloss it speaks, honey in ink and gold.",
    not: "an avatar in a list (`avatar`), a sign of work in a line (`spinner`).",
  },
  "voice-level": {
    use: "A voice as a row of lines, still while nobody speaks; a plain bar under reduced motion.",
    not: "a share of something (`meter`), the picture of a recording.",
  },
  "read-aloud": {
    use: "The last of the `MessageActions`: read an answer aloud, pause, go on and stop. The voice belongs to the app.",
    not: "talking with the agent (`voice-conversation`), a player for sound.",
  },
  "message-queue": {
    use: "What was written while the agent still answers, above the `composer` with `onQueue`: edit, remove, or send at once.",
    not: "the steps of a task (`plan`).",
  },
  "message-editor": {
    use: "Changing a message of one's own where it stands (`EditableContent` in the place of `MessageContent`), and the way back to what it was before (`MessageVersions`). `MessageEditor` is the field alone.",
    not: "a title or a name (`inline-field`).",
  },
  attachment: {
    use: "A file that goes with a message: its name, size, upload and failure, with a small picture where there is one; several in an `AttachmentList`.",
    not: "the files of a folder (`list`).",
  },
  source: {
    use: "Where a statement comes from: the small number in the sentence with its card (`SourceMark`), and the list under the answer (`SourceList`).",
    not: "an ordinary link in a text (`preview-card`).",
  },
  "run-steps": {
    use: "What an agent does and did, step by step; one line once it is finished.",
    not: "steps the user goes through, a share that can be measured (`progress-bar`).",
  },
  reasoning: {
    use: "What an agent thinks: open while the words come, one line afterwards.",
    not: "the answer itself (`message`), work in steps (`run-steps`).",
  },
  "tool-call": {
    use: "One use of a tool from input to result or error (`ToolCall`); inside a step of `run-steps`, `ToolCallDetail`.",
    not: "several in a row (`run-steps`), a command (`terminal-run`).",
  },
  "terminal-run": {
    use: "A command an agent runs, with its output as it comes in (`TerminalRun`); inside a step of `run-steps`, `TerminalOutput`.",
    not: "a command the user is to copy (`code-block`).",
  },
  "sub-agent": {
    use: "Another agent that was given a part of the work: its task, its own steps and its report.",
    not: "the agent's own steps (`run-steps`).",
  },
  plan: {
    use: "What an agent intends to do and how far it is, visible while the work goes on; also a queue or a list of tasks.",
    not: "what it did, told in the conversation (`run-steps`).",
  },
  questionnaire: {
    use: "The agent asks back: one question at a time, a choice, several or free words, and all answers once more before they are sent. Every choice ends with a row for the user's own words, and a message sent from the `composer` below answers as well (`closed`).",
    not: "a yes or no to an action (`approval`), a form the user opened (`field`).",
  },
  "model-picker": {
    use: "Which model answers and how long it thinks, two quiet menus side by side for the row of a `composer`.",
    not: "a choice in a form (`select-menu`).",
  },
  "context-meter": {
    use: "How much of the room of a conversation is used: a small ring for the row of a `composer`, with the parts on hover or press.",
    not: "any other share of a limit (`meter`).",
  },
  "file-changes": {
    use: "The files an agent changed, folder by folder, with the lines added and removed.",
    not: "the files of a folder (`list`), files that go with a message (`attachment`).",
  },
  checkpoint: {
    use: "A point between two turns of a conversation one can return to.",
    not: "the days of a list (`day-label`).",
  },
  approval: {
    use: "The agent asks before it acts, in the flow of the conversation; the answer stays where the buttons were. A field takes what should be done instead (`withoutWords` leaves it out).",
    not: "a question about the user's own press (`alert-dialog`).",
  },
  "code-block": {
    use: "Code with its file name and a copy button (`CodeBlock`), and a command in one line (`CodeCommand`).",
    not: "a key or a shortcut (`kbd`), code one can edit.",
  },
  "chat-thread": {
    use: "The scrolling conversation with an agent: a question goes to the top and its answer grows below it, the view follows until the reader scrolls up, earlier messages load above without a jump.",
    not: "a few turns on a page that scrolls anyway (`Conversation` from `message`), a list of records (`list`).",
  },
  marker: {
    use: "One line in a conversation that nobody has said: a state, an event, a date, where something new begins.",
    not: "the steps of an agent (`run-steps`), a failure with a way on (`error-bar`), a line between groups of a page (`separator`).",
  },
  suggestion: {
    use: "Short prompts that one press sends, at the start of a conversation or after an answer.",
    not: "filters (`toggle-group`), commands (`menu`), a choice the agent waits for (`approval`).",
  },
  "chat-scroll": {
    use: "Moves the view of a `chat-thread`: follows, lets go, keeps the place.",
  },
  "chat-follow": {
    use: "Where the view of a `chat-thread` belongs, worked out from its sizes.",
  },
  "copy-button": {
    use: "A button that puts a text into the clipboard and draws a check, as an icon or with its word.",
  },
  "spoken-text": {
    use: "Text that comes with a voice: settled words in full ink, uncertain ones or those still to be said quieter.",
  },
  "voice-look": {
    use: "The eyes and the mouth of a `voice-face`: how they look in each state, when they blink and when they smile.",
  },
  "soft-shape": {
    use: "Closed curves without a corner, as the `d` of a path: the outline of the mochi and what lies at one distance around it, and ovals whose halves move on their own.",
  },
  "voice-motion": {
    use: "How a voice moves things: the level as a number or a function asked once per frame, its rise and fall, and the spring of the dough.",
  },
  "use-stream-level": {
    use: "How loud a `MediaStream` is, as the `level` of `dictation`, `voice-level` and `voice-conversation`. It asks for no microphone; the app passes the stream.",
    sample:
      "const level = useStreamLevel(stream);\n\n<VoiceLevel level={level} />;",
  },
  "use-takeover": {
    use: "For a mode that takes the place of what one was doing: it has the focus, Escape leaves it, and the focus goes back.",
  },
  announcement: {
    use: "One sentence said politely by a screen reader when something changes that has no text of its own on the page.",
    not: "an error (`error-bar`), news (`toast`); both are announced already.",
  },
  "file-name": {
    use: "The kind of a file, its size in words, and its name cut so that the extension stays.",
  },
  "run-state": {
    use: "Whether a run of steps goes on, is done or has failed.",
  },
  "composer-keys": {
    use: "Whether a key press sends a message: Enter alone, and never while an input method converts.",
  },
  "run-line": {
    use: "The one shape of everything an agent does: icon, sentence, time and what lies behind it. `run-steps`, `reasoning`, `tool-call`, `terminal-run` and `sub-agent` are built on it.",
  },
  "use-follow-end": {
    use: "Keeps the end of growing text in sight in a `scroll-area`, until the user scrolls up.",
  },
  "context-use": {
    use: "The share of a conversation's room that is used, when it runs low, and large amounts as each language writes them.",
  },
  "file-tree": {
    use: "Folders and files from a list of paths, and the sum of their changed lines.",
  },
  "questionnaire-state": {
    use: "When a question counts as answered, what is sent of the form, the answer in words, and which question comes next.",
  },
  "error-reports": { use: "Where the errors a `pane` caught are sent." },
};
