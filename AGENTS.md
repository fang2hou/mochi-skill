# Agent guide

mochi: React 19 components on Base UI (`@base-ui/react`) with plain CSS, distributed as a shadcn registry from this repository, `fang2hou/mochi`. The class prefix `ui-` and the folder `registry/ui` stay as they are. What makes the library worth having is the feel, so every part must carry it, and a part Base UI offers that is new here must look as if it had always been there.

## Commands

| Command                    | What it does                                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `mise run install`         | Install dependencies and turn on the pre-push hook                                                                        |
| `mise run dev`             | The preview with hot reload; `PORT=…` chooses the port                                                                    |
| `mise run serve`           | Build the preview and serve the static result                                                                             |
| `mise run check`           | `bun lint`, `bun fmt --check`, `bun check`, `bun test`, registry, design, `check:examples` and `check:site`, side by side |
| `mise run fonts`           | Write the Chinese and Korean font sheets and copy their files into the preview                                            |
| `mise run registry`        | Write `registry.json` and the catalogue of the skill from the files                                                       |
| `mise run review <folder>` | Look for breaches of the design in source                                                                                 |
| `mise run check:site`      | Build the preview and open every page in every language in Chrome; `--webkit` takes Safari's engine                       |
| `mise run check:examples`  | Compile the code of every example as it is copied from the preview                                                        |
| `mise run publish`         | `check:site` for `main`, then put it on the site; `--dry-run` does all but the push                                       |

Bun only, with mise for commands. No pnpm, npm, eslint, prettier, oxlint or biome. No GitHub workflow, no tags, no releases. A tool's defaults stand; an override needs a one-sentence reason in the pull request.

## Layout

- `registry/ui/`: one flat folder with every component, hook and helper, and `tokens.css`, `base.css`, `fonts.css`, `fonts-zh.css`, `fonts-ko.css`, `shadcn-bridge.css`.
- `preview/`: the Vite app. `preview/demos/<name>.tsx` is one demo per component; `preview/scenes/<name>.tsx` is what its tile on the opening page shows; `preview/src` is the frame, `preview/example-code.ts` makes the code of the examples.
- `tooling/`: the registry generator and its contract check.
- `brand/`: the letters of the name. They are outlines from the font Tokyo Matcha by Khurasan Studio, free for personal and commercial use; the font itself is neither here nor on the site. `mochi.vectorcraft` is the source, one artboard per ground, and the SVGs are its export: `vectorcraft-cli run --in brand/mochi.vectorcraft --cmd document.export --params '{"path":"brand/mochi.svg","range":"all","includeArtboardFill":false,"svg":{"decimals":2}}'`. `tooling/brand.ts` holds the paths of `mochi-letters.svg`; bring a change there by hand.
- `fonts-zh.css` and `fonts-ko.css` are written by `mise run fonts` from the official packages, with their files copied into the preview. Never edit them by hand; the metrics are in `tooling/plex-fonts.ts`.
- `skill/`: the library as an Agent Skill. `references/catalogue.md` and `references/parts/` are generated; the other pages and `scripts/review.ts` are written by hand.
- The branch `gh-pages`: the built preview, served at https://mochi.fang2hou.com/. It is the output of `mise run publish` and nobody edits it. The build stands below any path, so what it loads has a relative address. A publish writes the domain of `brand.site` into `CNAME`, without which GitHub drops it. A publish keeps the files in `assets/` that it replaces for two weeks, noted in `earlier-files.json`, for the tabs and caches that still ask for them; a page whose file is gone all the same loads the site anew once (`preview/src/page-code.tsx`).
- `registry.json`: generated and checked in, like the catalogue. Never edit or merge them by hand; run `mise run registry`.

## Contracts

The registry check enforces the ones it can; the others hold all the same.

**Files**

- `<name>.tsx` (or `.ts`) with its styles in `<name>.css` beside it, imported by the component itself: `import "./<name>.css"`. Names are lower-case with hyphens.
- Imports between files are relative and without extension (`./icon`), and never leave the folder, so the files work wherever a project puts them.
- A file that imports a value from `react`, `react-dom`, `motion/react` or `@base-ui/react/*` starts with `"use client";`. A file that imports only types does not, unless it hands a function to an element.
- A component knows no app, route or domain word.

**CSS**

- Every sheet starts with `@layer theme, base, components, utilities;`, so the order holds whichever sheet loads first. Component rules are in `@layer components`. The names are Tailwind v4's, so its utilities override us; a project without Tailwind overrides with plain rules.
- Classes are prefixed: `ui-button`, `ui-button--primary`, `ui-button__label`. States come from data attributes, Base UI's where it has them.
- Colours, radii, sizes, durations and layers only through the tokens in `tokens.css`. Never write a colour value. Token names do not change. A colour token holds both sides, `light-dark(…, …)`, and stands on `:root, .dark, .light`; a role that is one colour in the light but parts from it in the dark is a token of its own. A value one component needs alone is a local variable in its own sheet.
- Letters on a ground take its `--color-on-…`, never the colour of another ground. Small gold (`accent-fill`, `accent-chip`) shines with dark letters, wide gold (`accent-tint`) is deep in the dark with light ones, and controls on it stay in its family (`ui-gold-ground`). `tooling/token-contrast.test.ts` holds the pairs: 4.5 for letters, 3 for edges; a new pair goes in there.
- What opens in a portal from a part takes its side through `usePopupSide`; dialogs, drawers and toasts take that of the page.
- Shared helpers are in `base.css`: `ui-hover-fade`, `ui-press`, `ui-touch`, `ui-bold-room`, `ui-ink-box`, `ui-label`, `ui-tabular`, `ui-surface`, `ui-lined`, `ui-spoken`, `ui-typed`, `ui-chrome`, `ui-word`, `ui-content`. Use the class; do not copy the rule.

**API**

- Where Base UI has parts, offer composable parts in the shadcn manner (`Dialog`, `DialogContent`, `DialogTitle`, …) that pass on `className`, `ref`, `render` and the other props. Strict types, `readonly` props.
- Text a component brings itself comes in Japanese, Simplified Chinese, Korean and English through `useUiText({ ja: {…}, zh: {…}, ko: {…}, en: {…} }, { key: prop })` from `./ui-text`, each written natively, and each replaceable by a prop.
- Keyboard, focus return, roles and names as Base UI gives them. IME composition never submits or closes anything (`isComposing`).

**Look**

- Corners: `corner-shape: squircle` with the radius times `--squircle-extent`, never times a number of its own: a browser without squircles gets a smaller extent, or every button would be a pill there. A button's radius follows its height only: 32–36 px → 10, 28 → 8, smaller → 6. Never pills. Only thin bars (meter, progress, slider track, scrollbar, drawer handle) have round ends: `--radius-bar`. A container 4 px around buttons uses the group radius (inner + gap), so the edges stay parallel. An expanding part keeps its radius through the animation.
- Two corners, one inside the other, are parallel when the outer radius is the inner one, as it is drawn, plus the distance times `--squircle-offset`; `--squircle-extent` only turns a plain radius into a drawn one. As it is drawn: no corner is rounder than half the height of its box. So a box of several rows with controls in its corner, such as a notice or a field of chips, takes the corner of its first row (`--holder-corner` with the height of one row), not a rounder one its controls cannot follow. `check:site` measures every control up to 8 px inside a round corner.
- Icons are Lucide, matched by visual size through `Icon`. No icon on a tinted tile; only the mark at the head of a preview card stands on a quiet neutral ground, in an `Avatar`, for there it takes the place of a picture.
- One sign has one meaning: `AgentIcon` for an agent and for what AI wrote, `SubAgentIcon`, `ThinkingIcon` and `VoiceIcon` (`agent-icons`), `AgentFilledIcon` for an agent without a logo among logos, `Wrench` for a tool call, `Bookmark` for a checkpoint, `RotateCw` for trying again; no robot, brain or stars. Outline is the rule, filled is for what is on (`StateIcon`), duotone from 20 px up for a large, quiet place; both come from `lucide-extended-react`, on which nothing in `registry/ui` depends.
- Everything fades or moves: hover, press, menus and popovers from the trigger side, opening and closing; a selection slides. `prefers-reduced-motion` is respected.
- A ground that goes from one item to another (`FollowingPlate` in a list, `SelectionThumb` in a row of segments) changes no weight, width or place of the letters it passes. Only the chosen one turns bold, at once and as a whole, when the ground lies under it (`plainUntilArrival`); the one left is plain from the press on, and without motion the chosen one is bold from the start, also in HTML from a server. The sheet says bold for the chosen item alone, an animation holds it back, and `ui-bold-room` keeps the room of the bold name.
- Every such ground has a layer of its own and is there from the first paint to the last, at rest as on its way, and it is only moved and faded: none is made, dropped, or shown by `display` or `visibility` when it goes or arrives, no item has a ground of its own beside it, there is no copy of the letters and no clip, for Safari on a phone may show nothing while it changes its layers. Its whole way is known when it starts and is an animation of its transform; its corners stay round. A press on the way goes on from its place and at its speed. In a window of another width it stands in its new place at once. No script per frame, no attribute toggled per frame.
- In a row of segments the ground (`SlidingGround`) is one element that slides the whole way. In a list it is soft (`soft-ground`, `soft-plates`): a piece of dough that is drawn out, runs into itself and settles, up to 4 px wider than the rows, for which the list keeps room at its sides. Its force follows the distance (`forceOf`): a base for the next row, where it lies down softly and does not tremble (0.5 px past the row in front, 2 px in from behind, 1 px wider at each side), quickly more for the rows after it, and a limit far away (4, 10 and 4 px). Whatever speaks of force, how far it swings, bulges and is drawn out, its friction, how fast and how long it comes up, takes it from there and from no number of its own, and nothing jumps where the short way begins. As far as the next row but one it goes the whole way; from further away it sinks where it is, on one of three spare plates, and comes up again close to its row, so it crosses no rows that have nothing to do with it. It lies down over the ground under the pointer, which takes on its colour.
- A row of segments measures its names alone and settles in one pass: the track says how wide it would like to be by `--segments-wish`, and what the items get counts for nothing in it. What the row lacks comes evenly from the padding, down to 8 px, then from the gap at the mark, down to 4 px; only then it scrolls, and its edge cuts an item in the first half, never by a few pixels. Its letters always lie in layers of their own above the thumb, the only ones a control has at rest, for else Safari paints them into the row that scrolls, below the thumb; the fades lie outside what scrolls.
- When the pointer has left a list, the ground under it fades where it is seen, also in the middle of a slide, and goes nowhere. Only on the chosen row does it wait for the chosen ground.
- No letter is ever transparent or painted through a gradient. A word takes the ink of the ground as far as the ground lies under it, in the same frame (`--ground-cover` and `--ground-ink` in a row of segments, `--plate-cover` in a list). In a row of segments either ink is lost on the other ground in the dark: so the page moves the thumb. Rows of a list are readable on both grounds: the browser alone moves the plates, so a busy page does not hold them up.
- What is pressed is painted before the work it sets off (`afterPaint` in the preview), and a large page follows as a transition of React.
- Every `:hover` stands in `@media (hover: hover)`, for a finger leaves it behind; the pressed look stays on touch. What can be pressed has `pressClass`, or `ui-touch` where it does not give way: they switch off the grey tap highlight and the zoom of a double tap. The registry check reads both.
- With `pointer: coarse` a control answers in an invisible area around it, 44 px high and wide where there is room: `--touch-block` and `--touch-inline` are its insets. Neighbours in one track or list share the gap by halves, and no area lies over a neighbour.
- Content exchanged in one place fades over through `Exchange` (`TabsPanel` has it), never from one frame to the next. What takes time is `loading` there with a `skeleton` in its shape; no `fallback={null}`, no lone spinner for a page. No place is empty on the way: old and new overlap and add up to a whole, and the registry check names a delay that waits for emptiness. A word, a figure, a title or a command that changes is one lasting `ChangingText` (`StableText` at a fixed width), which holds the whole words and the digits both texts have and nothing between two texts with little in common, not two texts in an `Exchange`.
- A tap never zooms the page, two fingers always can. In `base.css` every field a finger types in has letters of 16 px or more, whatever its part says, and the root takes `touch-action: manipulation`; what stands in the place of a field or measures it takes `ui-typed`. The `--text-…` tokens have a second value with `pointer: coarse`, where `--text-md` is the 16 px of a field: what is read, chosen and written side by side has `--text-md` and so one size on either pointer. `text-size-adjust: 100%` keeps Safari from enlarging text by itself. Nothing makes a page wider than the screen.
- Running text fills its lines: no sheet says `text-wrap: pretty`, for Safari shortens every line for it. A short title takes `text-wrap-style: var(--title-wrap)`, as `h1` to `h3` do: it is balanced where lines break between words, in Japanese only where the browser knows the phrases (`word-break: auto-phrase`). In the preview a short text whose line breaks matter goes through `JointedText`, which is balanced in every language and browser: it breaks between clauses first, then between words. A field, and what stands in its place (`ui-typed`), breaks at the end of the line and nowhere before.
- A field that grows is as high as its text and as its placeholder, at every width and in every browser (`ui-textarea__measure`); a placeholder is one line on a phone of 320 px.
- A popup moves along one axis, away from its trigger, and is never scaled (`ui-pop`), so its width and its text stand still.
- A pressed control shrinks as one body, plate, line, icon and letters, by about 3 px whatever its size, and springs back. The one rule is `ui-press` in `base.css`: a control takes `pressClass` from `./press`, writes no `scale` on `:active` and no `transition` of its own, and names what else it changes in `--press-also`. The browser moves a picture of the control, so its layer stays while it is held and none is left at rest. The focus ring, the tooltip, the neighbours and what the control has opened stand still. Under reduced motion only the shade changes.
- An option is pressed as a whole: its label takes `pressWholeClass`, and `press.ts` marks label and control with `data-held`, by mouse, finger and space bar alike; one that is disabled or read only is never marked. Hover lays one quiet ground under it (`--color-choice-hover`), a press gives all of that ground the deeper tone at once (`--color-choice-pressed`), quick on the way down and softer on the way back: nothing spreads from the pointer or the circle. The box, circle or switch is squeezed and springs back (`--spring-lively`). A card gives way instead, keeps its ground under a press, shows hover in its line and turns gold by a crossfade.
- The ground of an option stands up to 7 px outside it, so the control keeps its line with the heading, and options in a group stand 8 px apart, 16 px side by side. Around a switch the ground is 5 px higher and lower than the switch, so such options stand at least 14 px apart. What cuts off its content at the edge gives it room in `choice.css`.
- The end of a track is a wall for the piece that moves in it, for a white piece on a white page has no edge but the strip of track around it. Its end in front gives by 0.5 px at most, the one behind runs on, and the swing becomes a squeeze (`switch.css`): at least 1.5 px of track are seen on every side in every frame. `tooling/switch-wall.test.ts` reads the curves.
- The shade of a control goes one way from rest over hover to pressed, darker in the light and, unless it lies on gold, lighter in the dark, and the same way back: `--press-ink` belongs to the tone and no state changes it, only `--press-shade` grows. The registry check and `tooling/press-shade.test.ts` read it.
- Text of different sizes in one line stands on one baseline, a figure with its unit as much as a label with its count: `align-items: baseline`, with the line height of the row. Only what is not text, an icon, a badge, an avatar or a control, is centred (`align-self: center`).
- Every text is interface or content, and the part decides which. What one presses is interface, with everything in it, and so are the names that lead: nobody can mark them. `base.css` does it for buttons, labels and pressed links, `ui-chrome` for the rest: a heading of a group, or the whole of a shell such as a sidebar or a menu. All else is content and can always be marked; `ui-content` gives it back inside a shell. Three things are pressed and still content: a field, a link in running text, and the title of a page that is edited in place (`useMarking` tells a drag over it from a press). `ui-word` is for a badge or a key cap: interface alone, a word where it stands in a sentence, a cell or a message. No other sheet says `user-select`; the registry check reads it, and `check:site` looks at what is called `__label`, `__heading`, `__legend`, `__count` or `__unit`.

  | Borderline                                    | It is     | Because                                                                         |
  | --------------------------------------------- | --------- | ------------------------------------------------------------------------------- |
  | Title of a dialog, card, page or empty state  | Content   | It says something about this one thing, and one quotes it to ask for help       |
  | Name in `FactList`, `StatTile`, `Meter`       | Content   | A figure copied without its name says nothing                                   |
  | Column head of a table                        | Interface | It leads; in a message the table is what was written, and its heads go along    |
  | Head of a row, caption, foot of a table       | Content   | They are data                                                                   |
  | Badge, key cap or chip in a cell or sentence  | Content   | The copied row or sentence would lack a word                                    |
  | Row, run or file that opens when pressed      | Interface | It is pressed as a whole; the same line without a press is content              |
  | Description of an option                      | Interface | It lies in what one presses; the question, its note and the summary are content |
  | Number of a source in a message               | Interface | It is a button, and a copied sentence should not end in a stray 1               |
  | `Marker`                                      | Content   | It records what happened; with `line` it is a separator and interface           |
  | `ShimmerText`, `Thinking`                     | Interface | They say that work goes on; once `active` is over, the words are content        |
  | Date in `DayLabel`                            | As around | It is a value in a text and a separator in a chat                               |
  | Value of a slider, unit in a field            | Interface | They are the reading of a control                                               |
  | Text of a toast                               | Content   | Errors arrive there; a mouse marks it, a finger still pushes the toast away     |
  | Name of a file in a `CodeBlock`, `Attachment` | Content   | One looks for the file by it                                                    |

- Selected text is ink on gold everywhere (`::selection` in `base.css`). A selection we paint ourselves follows `selectionchange` in the frame it changes, never the `select` event.
- A control inside another one keeps at least `--control-inset` to the edge around it, the same above, below and at the end, and the same room to its neighbour: inside one holder with a ground the gap equals the inset (`--control-gap` beside `--control-inset`), and `--group-gap` is for neighbours without a shared ground. The outer one takes `ui-holder` and makes the inset a transparent border, the inner one takes `--inner-radius`; a holder sets its own `--holder-inset`, for one around it may have set another; a field gives its buttons their size and `fieldIconSize` their icon. Lines are borders, never a box 1 px high, so they and the insets fall on whole device pixels at every zoom.

  | Around it                 | Height | Inset | Control in it | Icon |
  | ------------------------- | ------ | ----- | ------------- | ---- |
  | Field `large`             | 40     | 6     | 28            | 16   |
  | Field `regular`           | 36     | 5     | 26            | 16   |
  | Field `small`             | 32     | 4     | 24            | 14   |
  | Field `compact`           | 28     | 4     | 20            | 12   |
  | Field of chips            | 40     | 6     | 28            |      |
  | Chip with a remove button | 28     | 4     | 20            | 12   |
  | Segments `large`          | 40     | 4     | 32            | 16   |
  | Segments `regular`        | 36     | 4     | 28            | 16   |
  | Segments `compact`        | 32     | 4     | 24            | 14   |
  | Toolbar                   | 40     | 4     | 32            | 16   |
  | Row `regular`             | 56     | 14    | 28            | 16   |
  | Row `compact`             | 40     | 6     | 28            | 16   |
  | Attachment `regular`      | 56     | 14    | 28            | 16   |
  | Attachment `compact`      | 40     | 6     | 28            | 16   |
  | Queued message            | 40     | 6     | 28            | 16   |
  | Composer                  |        | 8     | 32            | 16   |
  | Switch `regular`, thumb   | 24     | 2     | 20            |      |
  | Switch `small`, thumb     | 20     | 2     | 16            |      |

- A badge says a state; it never stands in one line with thin facts to name a kind. In a preview card the mark tells the kind and `PreviewCardDetail` holds the facts in one weight: `PreviewCardHead`, `PreviewCardText` and `FactList` bring the distances, so no card lays itself out by hand.
- A mark and the lines beside it share one visual centre: from the top of the mark to the letters of the first line it is as far as from the letters of the last line to its bottom, however many lines there are. The lines take `ui-ink-box` around them, one element per line, and the row `align-items: center`; `--ink-over` and `--ink-under` in `base.css` say how far a script goes over the capitals and under the baseline, and Latin letters count from capitals to baseline. This is for what stands for the whole: an avatar, the mark of a preview card, the icon of a file, a row or an option, the number of a source. What belongs to the first line stays with it, centred on that line: the tick, radio or switch of a choice, the icon of a notice, a toast, a marker or a step of a run. `check:site` measures the first kind.
- Neighbours of one group without a shared ground, such as chips, badges, names and plain buttons in a row, stand `--group-gap` apart, two groups at least twice as far.
- A confirming press ends in a drawn check and one glow from the edge (`confirmGlow`), on the user's own action only. The light is a shadow of the control, on its layer: what covers or scrolls away the control does the same to its light.
- A dialog has five sizes (`--width-dialog-…`, and `full`), and padding, gaps and measure follow the size; the close button takes the radius of the surface less the padding. From `large` on it is the whole screen on a phone, square and without a line. Opening travels the same pixels at every width, never the same share.
- A box that opens grows itself, at a constant radius, and is never lower than twice that radius; no plain panel clips a rounded box.
- Nothing inside a surface covers its line: the surface takes `ui-lined`, which lays the line over its content (`--line-color`, `--line-width`), or a real border where it scrolls itself, and it says its ground in `--surface-color`, the colour the fades take.
- Hover and selected backgrounds keep a gap from edges, dividers and each other. Buttons hug icon and label with equal side padding; buttons of one level are equally wide.
- What is pressed stays where it is and keeps its size, whatever the press shows elsewhere. A panel, a detail or an error never decides the width of the part around it (`contain: inline-size` on the panel), what comes beside a button stands out of the flow, and a row that scrolls leaves an item alone that can be read. In an example the button stands above what it changes, a composer at the foot of a fixed height, and the stage lays out from its upper edge.
- No layout shift: a label that changes keeps its width (`StableText`), work and success show inside the button (`FeedbackButton`, a green button with a drawn check).
- A line between two panels is a `PanelLine`: it follows the hand in the same frame and without React, gives by a few pixels past a limit (`give`) and springs back, and changes only the two panels at it. The arithmetic is in `panel-sizes.ts` and the size one wished for is kept apart from the one there is room for.
- A panel that folds to a rail changes its form by `data-collapsed` and `--panel-short` alone: the marks stand still, for the rail is exactly as wide as a mark with its room on both sides, the ground of a row ends with the panel, and what is beside the mark keeps its width, fades and is covered by the edge. No row changes its height, and nothing is squeezed or set anew.
- A hidden sidebar comes in over the page and never moves it. When it comes and goes is decided in `sidebar-peek.ts` alone; an app gives `SidebarProvider` `collapsible`, `resizable` and a `storageKey` and writes no listener of its own. Without the first two `Sidebar` is a plain `nav`.
- A long page is not laid out in every frame while the sidebar beside it moves. `SidebarPage` lays it out once, as wide as it is without the sidebar, and only its box and its offset move, which `sidebar-page.ts` alone decides; `[data-moving]` is there for as long. While the line is drawn the page does follow in every frame, so what stands on it answers a new size through `watchSize` in `together.ts` and never through a `ResizeObserver` of its own that reads after it has written: a step reads or writes, and all parts take the same step before the next one. No new container query stands on a box that holds a whole page (`ui-page` still has one), for Safari works out the styles of everything in it anew with every width; `useRoom` in the preview says `data-below` instead.
- A box in the page hands a finished scroll on to the page at both ends and may keep only the sideways one; only a layer that covers the page (dialog, drawer, popover, menu, option list, preview card) has `overscroll-behavior: contain`. The registry check reads it.
- Never the browser scrollbar (`ScrollArea`); its fades exist from the first frame. A fade follows the distance, never a switch: as much of it shows as there is content hidden behind it, along `fadeShown` in `scroll-fade.ts`, nothing at the end and all of it after 1.2 times its own height, 40 px at least, so a first row scrolled by 8 px stays clear. A short transition only rounds off a leap, and what appears anew has none. `data-more-above` and the like say that there is more and paint nothing. A row of segments has the same curve on a timeline of its scrolling. Dialog backdrops are frosted page colour.
- Every clickable thing looks like a button. Status labels are filled badges.
- A drawn body has no corner: its outline is one curve of `soft-shape`, whose curvature goes on all around, and never a `border-radius` of different ellipses. What follows the body, light, shade and halo, is made from the same curve; it changes its colour in place, not under a second body, and light that only one colour has fades in over it.
- A voice moves only what stands for it, by transforms, and nothing renders for it: a part takes its `level` as a function that is asked once per frame (`voice-motion`). While nobody speaks there is a quiet breath at most. No part asks for a microphone, records or plays.
- Emphasis is ink, not hue; gold is a light ground only. The light over words at work (`ShimmerText`) is white: dark letters brighten, light ones rest dimmer and reach white.

**Demos and registry**

- `preview/demos/<name>.tsx` exports `meta = { title, group, order }` and a default component. The title is given in `ja`, `zh` and `en`; the group is one of `basics`, `inputs`, `overlays`, `display`, `layout`, `time`, `motion`, `agents`. Texts go through `defineTexts` and `useTexts`.
- The default component returns `<Examples>` with one `<Example title={t.disabled} of={Disabled} />` for each thing a reader would look for: a plain title of a few words, a `note` of one sentence only where the example does not say it itself. `button.tsx` is the model. Pages with `DemoSection` and `DemoRow` are still to be brought over; new ones do not use them.
- The order: the most ordinary use, variants, states, sizes, scenes, and last `<Advice>` with `DemoDo` and `DemoDont` in turn: every two share a frame, and its halves share their rows, so stages and texts are level whatever they hold. Between them the examples show every size, tone and state.
- An example is a function of its own in the demo file, and the build makes the code below it from exactly this function: imports from `./ui/…`, the texts written out in the language of the page, `export` before it, and any constant, type or function of the file it uses. So write it as one would in a project: state inside, values written out, no array and `.map` to save typing, no helper shared only for brevity, no `pv-` class, nothing from `../src` but `useTexts` and `Variants`. What it needs of layout is a short `style` with the tokens.
- In a tile of the opening page (`ExamplesAlone`) no popup is drawn, whatever an example opens by itself (`NothingOpens`), and `check:site` looks for one outside the tiles.
- The name of the function is the address of the example and the name of its file: `WithIcon` is `#/button/with-icon` and `src/with-icon.tsx`. Links lead there, so a name stays.
- Tones, sizes and the like stand in one `<Variants by="tone">`, one element after another, each with that prop written out: the page sets its value under it, the code has them in a plain row. `wide` is for fields.
- The code of an example folds when it has more than 16 lines without its imports. Folded, it begins below the imports; unfolded, they open upwards and the rows in view stay where they are. No fold hides fewer than six lines, and copying takes the whole.
- The parts and npm packages an example imports and the install command of its page does not bring stand in one line at the foot of its frame, with the commands for them. `preview/missing-parts.ts` works them out from the imports and the registry; nobody writes them by hand.
- The stage centres the example. `ground="desk"` is for what is a white surface itself, `flush` for what fills a window. A width is written as `style={{ width: 360 }}`; the page narrows it where there is less room.
- `mise run check:examples` compiles the code of every example in every language as a new Vite project would, and names the one that does not stand on its own.
- The preview speaks Japanese, Simplified Chinese and English, frame and samples alike. Each language is written natively, with its own names and dates, without markers that the content is made up.
- The name, the mark, the install address and the address of the site live in `tooling/brand.ts`, the title and description of the page in `preview/src/head-texts.ts`.
- The commands per agent live in `tooling/agent-setup.ts`, the prompt to hand over in `preview/src/agent-prompt.ts`, the form each package manager gives a command in `tooling/package-managers.ts`. The README repeats them for npm and a test compares them. On the site every command is written for the one manager that was chosen (`usePackageManager`); none names a runner itself. A command stands there only after it was run, and an agent only when its own documentation agrees.
- A tile of the opening page shows a scene, `preview/scenes/<name>.tsx` with its sheet beside it, made for this one part: one moment, the most telling one, at natural size or larger, never a list of variants or a small page. It is centred with air or runs out over an edge on purpose, unlike the tiles beside it, with real words of office life in the three languages and one small detail that gives it a feeling. A part without a scene still shows its examples there, small.
- A scene returns `<Scene name ground>` with the real parts in it. What opens in a portal stands open with the classes of the part, for the part itself would take the focus, listen to Escape and place itself by the window. Grounds are the four of `Scene`, and gold is on one tile in six at most.
- A scene is still at rest. `useBeats(180, 700)` gives the beat it is in while it plays its moment once, 0.6 to 2 s, under the pointer, with the focus, or under a finger when all of it has come into view; everything between the beats is a transition in its sheet, so no script runs per frame. What lives by moving has a slow animation, which the tile holds still out of view. Under reduced motion nothing plays.
- Where the tile is narrow, `@container pv-scene (width < 220px)` leaves something out or crops it on purpose. A scene loads no demo and belongs to a part; the registry check reads both.
- `registry.json` is worked out from the files: one item per file in `registry/ui`, its npm packages and its other items from the imports, title and group from the demo's `meta`, the description from `tooling/parts.ts`. A component exports nothing extra for it.

## Adding a component

1. Write `registry/ui/<name>.tsx` and `<name>.css` under the contracts above. Import what you need from the neighbours by name.
2. Write `preview/demos/<name>.tsx`; it appears in the preview by itself.
3. Look at it in the preview, light and dark: at rest, hover, pressed, focus, open, disabled, and the motion in both directions.
4. Write its purpose, and what it is not for, in `tooling/parts.ts`; a part with a demo needs it.
5. `mise run registry`, then `mise run check`.
6. A new npm package goes into `package.json`; the generator takes its version from there.

## Working rules

- Clean code, few comments (only a why that is not obvious), configuration files without comments. English in code, commits (Conventional Commits) and pull requests.
- Few small tests, of pure logic only.
- No company, bank or provider names, no secrets. Never commit renders or screenshots; `preview/public/share.jpg`, the picture of a shared link, is the one exception.
