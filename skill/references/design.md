# Design

Each rule can be answered with yes or no. **P** marks what `scripts/review.ts` finds; the rest needs eyes.

## Form

**1. A button's radius follows its height only (P).** 32 to 36 px: `--radius-button`. 28 px: `--radius-button-compact`. Smaller: `--radius-button-tiny`. Never a pill. Only a thin bar, such as a meter or the track of a slider, has round ends: `--radius-bar`.

- Right: `border-radius: var(--radius-button); corner-shape: squircle;`
- Wrong: `border-radius: 999px;`

**2. Every corner is a squircle (P).** The scaled radii (`--radius-button…`, `--surface-radius-…`) stand with `corner-shape: squircle` in the same rule; alone they are far too round. `--squircle-extent` is smaller in a browser without squircles, so multiply by it and never by a number.

- Right: `border-radius: var(--surface-radius-card); corner-shape: squircle;`
- Wrong: `border-radius: 12px;`

**3. Nested edges run parallel.** The outer radius is the inner radius plus the gap: a frame 4 px around buttons of 10 has 14, `--radius-button-group`. In drawn pixels a squircle needs more: each pixel of distance adds `--squircle-offset` to the radius, and no corner counts for more than half the height of its box.

- Right: a bar with `padding: 4px; border-radius: var(--radius-button-group)` around regular buttons.
- Wrong: the same radius outside and inside.

A control inside another one, such as a button in a field, keeps the same room above, below and at the end: at least `--control-inset` (4 px). Inside one holder with a ground, such as a toolbar, a joined `ToggleGroup` or a `SegmentedControl`, the gap between the controls equals that inset (`--control-gap`). Neighbours of one group without a shared ground, such as chips, badges, names and plain buttons in a row, stand at least `--group-gap` (6 px) apart, and two groups at least twice as far. The parts do it; put such a button into `leading` or `trailing` instead of placing it by hand.

**4. Only tokens paint (P).** No colour, shadow or font size is written by hand. Letters take a token for letters, never that of a ground: `--color-surface` turns dark with the page. On a solid fill they are `--color-on-solid`, on that of the button that deletes `--color-on-danger-solid`, on the thumb of a selection `--color-on-thumb`.

- Right: `color: var(--color-text-2);`; `background: var(--color-accent); color: var(--color-on-solid);`
- Wrong: `color: #666;`, `text-gray-500`; `color: var(--color-surface);`

Text of different sizes in one line stands on one baseline: a figure and its unit, a label and its count, a title and its note. Only what is not text, such as an icon, a badge, an avatar or a button, is centred beside it.

- Right: `align-items: baseline` on the row, `align-self: center` on its icon.
- Wrong: `align-items: center` around `<strong>128</strong> 件`, which lets the small 件 float at half the height of the figure.

## Icons and gaps

**5. An icon goes through `Icon`**, 14 or 16 beside text, 20 in a title, 12 only in a control of 20 px. It is never put on a tinted tile, and an emoji is not an icon. One place differs: the mark at the head of a `preview-card`, where an `Avatar` around the icon stands in for a picture. Outline (`lucide-react`) is the rule. Filled (`lucide-extended-react`) says that something is on, as `pressedIcon` of a `Toggle`; duotone, from the same package, is for a large, quiet place such as an empty state, from 20 px up and best in the light. An agent and what AI wrote have the signs in `agent-icons`, never stars, a brain or a robot.

- Right: `<Icon icon={Bell} />`
- Wrong: `<span className="icon-tile"><Bell /></span>`

**6. A button holds icon and label as one group in the middle, with the same padding on both sides.** The icon goes into `leading` or `trailing`. An icon alone is an `IconButton`: a square, with a `label`.

- Right: `<Button tone="ghost" leading={<Icon icon={Plus} />}>追加</Button>`
- Wrong: an icon at the left edge and the label in the middle; `<Button tone="plain"><X /></Button>`

**7. A ground of hover or selection keeps a gap** of at least 4 px from the edge of its container and from lines, and 2 px from its neighbours.

- Right: rows with a radius inside a panel with `padding: var(--space-2)`.
- Wrong: a hovered row that touches the border of the card.

**8. Buttons of one level have one size and one width**, as in the foot of a dialog.

- Right: キャンセル and 削除 of equal width.
- Wrong: a small キャンセル beside a wide 削除する.

## Emphasis

**9. One emphasis in a view.** At most one `primary` button (or `danger`, in the dialog that asks) in a page or an open dialog. Colour of a role says something about the thing, never "look here".

- Right: 保存 `primary`, the others `ghost`, `quiet` or `plain`.
- Wrong: a `primary` button in each card of a page.

A button that deletes says so by its word and an icon, `Trash2` in `leading`, and not by its red alone: a theme may have a red main colour, and not every eye tells red from green.

**10. Gold is light only (P in part).** Gold is the highlight of the colours as they come; in another [theme](themes.md) the rule is the same for its highlight. `--color-accent-tint`, `--color-accent-fill` and `--color-accent-line` are the ground and the line behind what is selected or pressed, not the look of a button at rest. Text, icons and solid fills are ink, `--color-accent`, which is the cream of paper in the dark. The light that passes over words at work (`ShimmerText`) is white, never gold.

Gold has two strengths in the dark. Small things shine and have dark letters: `--color-accent-fill` and `--color-accent-chip` with `--color-on-accent-fill`. Wide grounds are deep and have light letters: `--color-accent-tint` with `--color-on-accent-tint`. On a wide gold ground the controls stay in its family, never neutral grey; `Surface tone="accent"` does it, and a ground of your own takes the class `ui-gold-ground`.

- Right: `background: var(--color-accent-tint); color: var(--color-on-accent-tint);`
- Wrong: `color: var(--color-accent-line);`

**11. Nothing stands between things side by side (P in part).** No `·`, `・`, `/` or `|` as a mark between two facts. Show the relation by form: `Facts` (the first bold, the others lighter) or `Tallies` from `facts`, a badge, a column of its own, or space. A `・` inside a name or a loan-word (レオナルド・ダ・ヴィンチ) is spelling and stays, and so does the slash of a ratio (3 / 10).

- Right: `<Facts items={["佐藤", "10分"]} />`
- Wrong: `10分 · 佐藤`

**12. What can be pressed looks like a button or a row with a hover ground; what cannot, does not.** A state is a filled `Badge`.

- Right: `<Badge tone="success">完了</Badge>`
- Wrong: a word in link colour that opens a dialog; a `Badge` with `onClick`.

**A mark stands at the middle of the letters beside it**, not of their line boxes, with one line as with three. `PreviewCardHead`, `ListText`, `Attachment` and the options do it. Lines of your own beside an avatar or an icon take the class `ui-ink-box`, with one element per line, in a row with `align-items: center`. A tick or a bullet belongs to the first line and stays there.

- Right: `<Avatar name={name} /><span className="ui-ink-box"><strong>{name}</strong><span className="my-note">{team}</span></span>`
- Wrong: `margin-top: -2px` on the mark, which fits one face and one number of lines.

## Motion

**13. Everything that appears, goes or changes state fades or moves, both ways**, with the durations and curves of the tokens. The parts do it already.

- Right: `transition: background-color var(--fade-out);`
- Wrong: `{open && <div className="panel" />}` with no way out; `transition: all 0.3s` (P)

Content that is exchanged in one place is part of this: the old fades out while the new fades in over it, and the room glides to the new height. `Exchange` does it, and `TabsPanel` has it. A press on the way goes on from what is seen. The old and the new always overlap and add up to a whole: a place that is empty for a moment flashes. A word, a figure, a title or a command that changes is a `ChangingText` that stays in the page and gets another `text`: the letters both have stand still, and the others pass each other by a small movement, so that they are not read as one. `StableText` is the same at a fixed width.

- Right: `<Exchange value={view}>{view === "month" ? <Months /> : <Teams />}</Exchange>`
- Right: `<ChangingText text={t.going(count)} />`
- Wrong: `{view === "month" ? <Months /> : <Teams />}` alone, where one frame shows the months and the next the teams; a delay on the new content until the old one is gone.

A pressed control gives way as one body: plate, line, icon and letters shrink together by about 3 px, whatever its size, and spring back, while the focus ring, the neighbours and an open menu stand still. A control of your own takes `pressClass` from `press` and leaves `scale` and `transition` to it. Its shade goes one way, from rest over hover to pressed: the tone sets `--press-ink`, the states only raise `--press-shade`.

- Right: ``<button className={`my-tile ${pressClass}`}>``
- Wrong: `:active { transform: scale(0.95); }`, which redraws the letters at every step and takes more from a wide control than from a small one; a plate that moves under a label that stands still.

An option is pressed as a whole, wherever on it the press begins. `Choice` lays a quiet ground under it on hover and gives all of that ground a deeper tone under a press, by mouse, finger or space bar; the box, circle or switch is squeezed and springs back. A card (`card`) gives way itself, shows hover in its line and turns gold when it is chosen. The ground reaches up to 7 px beyond the option without moving anything: leave 8 px between options in a column and 16 px in a row, as `RadioGroup` and `CheckBoxGroup` do, at least 14 px between options with a `Switch`, as `Fieldset` does, and at least 8 px of padding in a box of your own that cuts off its content.

- Right: `<Choice control={<Radio value="all" />}>すべての更新</Choice>`
- Wrong: a ripple from the pointer; a padding around the option to make room for a hover ground, which takes the circle off the line of the heading.

A piece that moves in a track, such as the knob of a `Switch`, never covers the edge of the track, however it bounces: the end is a wall, and the swing squeezes the piece instead. In a control of your own leave at least 1.5 px of the track in sight in every frame.

A ground that goes from one item to another changes nothing in the letters it passes. The chosen name turns bold once the ground lies under it, the one left is plain at once, and the room for the bold form is kept. In a row (`SegmentedControl`, `Tabs`) the ground slides the whole way. In a list (`Sidebar`) it is soft: it slides to a row close by, and to one far away it sinks where it is and comes up again beside the new row. One feels how far it came: in the next row it lies down softly, from far away it swings past its row and back, up to a limit. A row of your own with `SelectionThumb` writes its bold look for the chosen item, its colour as `var(--ground-ink, …)`, and gives the name `ui-bold-room` with `data-text`; a list of your own takes `FollowingPlate`, which brings both looks, and keeps 4 px free at its sides.

- Right: `.my-item[data-selected] { font-weight: 700; }`, which the part holds back until the ground is there.
- Wrong: `.my-item[data-selected] { background: var(--color-thumb); color: var(--color-on-thumb); }`, a second ground, and an ink that is there before the first one.

**14. A thing moves along one axis**: from the side of its trigger, or along the row or column it belongs to. Not diagonally, and not growing on both axes while it moves.

- Right: a menu below its button comes down by a few pixels; the selection in a row slides sideways, in a list up or down.
- Wrong: a panel that flies in from the corner while it scales from 0.

**15. Corners keep their radius while a box grows**, and `prefers-reduced-motion` is respected. `base.css` does the second for CSS; motion in script has to ask.

A box that opens grows downwards from an upper edge that stands still. Its heading does not move, and what is added stands where it will be from the first frame and is uncovered by the growing edge. So Motion's `layout` never stands on a box with text in it: it scales the letters with the box.

- Right: `useSteadyCorners` and `layout` on an empty ground, with the text over it in a box that is not animated; a box that grows by `height`.
- Wrong: `<motion.section layout>` around a heading, or `layout="position"` on the heading to mend it.
- Wrong: `transform: scale()` on a box to make it larger, which stretches its corners; a box lower than twice its radius, which flattens them; a rounded box inside a plain panel that opens, which cuts them off square (`CollapsiblePanel framed` is a box that grows itself).

**16. Nothing around a change moves.** A label that changes keeps the width of its longest form (`StableText`), figures that count have `ui-tabular`, work and success show inside the button (`FeedbackButton`), and content on its way has a `Skeleton` of its final size. What is pressed keeps its place and its size whatever the press shows: tabs, a collapsible and an accordion never take their width from what they open, so in a parent that shrinks to its content they get a `width`, and a button stands above what it changes, not below.

- Right: `<StableText current={label} variants={["録音", "録音を停止"]} />`
- Wrong: `{saving ? "保存しています…" : "保存"}` in a plain `Button`.

**17. A light answers a confirming press, once.** When the user's own press has ended in a drawn check, the edge of the control glows once. `FeedbackButton`, `CheckBox` and a toast of success do it; a control of your own calls `confirmGlow` in the handler of the press. The light lies on the layer of the control, so a panel over the control covers it too. It never plays on first render, for a value set from outside, for an error, or to draw the eye.

- Right: `<FeedbackButton feedback={saving.state} onClick={() => void saving.run(save)}>保存</FeedbackButton>`
- Wrong: `useEffect(() => confirmGlow(ref.current), [saved])`; a `box-shadow` that pulses.

**18. What takes time shows its shape.** Never an empty area, and never a lone spinner in place of a whole page. `Exchange` with `loading` and `skeleton` keeps the timing: what is there within 120 ms shows no skeleton, and one that has come stays for at least 300 ms. The shapes of `skeleton-shape` are as high as the real parts, so nothing jumps when the content comes; a `SkeletonGroup` around them is announced once.

- Right: `<Exchange value="members" loading={!members} skeleton={<SkeletonGroup><SkeletonShape shape="row" /></SkeletonGroup>}>…</Exchange>`
- Wrong: `<Suspense fallback={null}>`; `{members ? <Members /> : <Spinner />}` as the whole page.

## Behaviour

**19. What scrolls is a `ScrollArea` (P)**, so that its fades are there from the first frame and the bar never takes room. A fade shows as much as there is content hidden behind it: it creeps in with the first pixels and is whole after a little more than its own height. `--scroll-fade-top`, `--scroll-fade-bottom` and `--scroll-fade-side` set the size, and the distance follows.

- Right: `<ScrollArea>…</ScrollArea>`
- Wrong: `overflow-y: auto`; a fade of your own that is switched on by `data-more-above` or at the first scrolled pixel.

**20. Everything works by keyboard, and the focus shows (P in part).** Own controls have `:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }`.

- Right: `<Button onClick={…}>`, or `render` when it has to be a link.
- Wrong: `<div onClick={…}>`; `outline: none` alone.

A finger is not a pointer that hovers: after a tap `:hover` stays on what was tapped, so it stands in `@media (hover: hover)`. A control of your own takes `pressClass`, or `ui-touch` where it does not give way; both switch off the grey flash of a tap and give the finger 44 px where there is room. Where controls stand close, `--touch-block` and `--touch-inline` end the area at half the gap.

- Right: `@media (hover: hover) { .my-row:hover { background: var(--color-row-hover); } }`
- Wrong: `.my-row:hover { … }` alone; an invisible area that lies over the next button.

**21. A key pressed while an input method composes does nothing (P in part).** Own handlers of Enter or Escape ask `isComposing(event)` first; `onEnter` of `Input` and `onSubmit` of `Textarea` do it already.

- Right: `<Input onEnter={send} />`
- Wrong: `if (event.key === "Enter") send();`

What one presses is interface, with everything in it, and so are the names that lead: the heading of a group, a label, the name of a column, a step. Nobody can mark them, or the page feels cheap. The parts take care of theirs, and `base.css` of every `button`, `label` and pressed link; a name of your own takes the class `ui-chrome`, which holds for all that is in the element. All else (messages, values, errors, titles of documents) is content and stays as it is. A field, a link in running text and a title edited in place are pressed and still content. Do not put `ui-chrome` around a whole page; inside a shell `ui-content` gives a text back.

- Right: `<h2 className="my-group ui-chrome">今日</h2>`
- Wrong: `user-select: none` on `body`, or on a card with an error in it.

**22. Every control has a name** in the language of the product: a `FieldLabel`, or `label` or `aria-label` where no text is seen. A placeholder is an example, not a name.

- Right: `<IconButton label="閉じる"><Icon icon={X} /></IconButton>`
- Wrong: `<Input placeholder="メールアドレス" />` with nothing else.

A tap never zooms the page, and two fingers always can. `base.css` gives every field letters of at least 16 px under a finger and the root `touch-action: manipulation`; nothing is wider than the screen. The `--text-…` tokens grow under a finger too, `--text-md` to the 16 px of a field, so what is read beside a field is as large as what is written in it; take the token and never a size of your own.

- Right: `<meta name="viewport" content="width=device-width, initial-scale=1" />`
- Wrong: `user-scalable=no` or `maximum-scale=1`, which take the zoom from those who need it.

## People

**23. A person is never one character of a longer name.** `Avatar` works it out from the full name, which stays its accessible name.

- Chinese, Japanese, Korean: a tag with the family name (佐藤 美咲 → 佐藤), or the whole name when the family name is one character or no space marks it (林 晓雯 → 林晓雯).
- Latin: the initials in a square (Emma Clark → EC).
- Right: `<AvatarGroup><Avatar name="佐藤 美咲" /><Avatar name="鈴木 健" /></AvatarGroup>`
- Wrong: `<Avatar>佐</Avatar>`; a name tag right beside the same name in full.

## Agents

**23. An agent that asks always leaves room for the user's own words.** Every choice ends with a field in which one can simply write, an approval has a field for what should be done instead, which goes along with either button, and the `Composer` stays usable while a question is open: what is sent there is the answer, and the question closes (`closed`). `onlyOptions` is for a question that needs a definite answer, such as a yes to conditions, not for one whose options seem complete.

- Right: 自由に入力 as the last row of どの形で作りますか？; `onDecide={(decision, words) => …}` with the words given to the agent.
- Wrong: three options and nothing else; その他 that opens a field in a second step; a `Composer` that is disabled until the question is answered.
