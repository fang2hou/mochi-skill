# Review

Work through all of it in this order, on the files of the diff or of the page. Judge what is there, and do not mend it unless you are asked to.

1. **Run the program** on the changed files or the folder, and take over its findings. It has few false alarms, but look at each line: a colour that belongs to somebody else's logo is not a breach.

   ```sh
   bun <this skill>/scripts/review.ts src/pages/settings.tsx src/pages/settings.css
   bun <this skill>/scripts/review.ts --copies src/ui      # copies that lag behind
   ```

2. **Read the source** with the list below.
3. **Look at the page**, if it can run: at rest, hover, focus by keyboard, pressed, open, empty, loading, failed, with a very long text, at 375 and 1280 px, and once each motion in both directions. If you could not, say so in the answer.

## The list

Parts

- [ ] No part is rebuilt by hand, and no browser control stands where a part exists ([pick](pick.md)).
- [ ] Each part serves the need it is for: `switch` for at once, `check-box` for a form, `badge` for a state, `toast` for elsewhere.
- [ ] Every icon-only button is an `IconButton` with a `label`; every field has a `FieldLabel`.

Form ([design](design.md) 1 to 8)

- [ ] Radii by height, squircles, parallel edges, no pill.
- [ ] Colours, shadows, sizes from tokens; icons through `Icon`, none on a tile.
- [ ] Icon in `leading` or `trailing`; equal padding; gaps around hover grounds; one width for one level.

Emphasis (9 to 12)

- [ ] One `primary` in the view, counted over the whole page and not the component.
- [ ] Gold only as a ground or line. No dot, slash or bar between facts, in text built from pieces too: look at every `join`, template and separator.
- [ ] What can be pressed looks like it.

Motion (13 to 18)

- [ ] What appears also leaves with motion, along one axis.
- [ ] Exchanged content fades over; what takes time shows its shape, never an empty area.
- [ ] No label that changes its width, no content that pushes other content when it arrives.
- [ ] One glow after a confirming press, none without one; corners the same in every frame of an opening.

Behaviour (19 to 22)

- [ ] `ScrollArea` for what scrolls, and no fade that comes at a stroke; focus seen and in order; Enter and Escape wait for the input method.
- [ ] A drag across the page marks its content and none of its headings of groups, labels and names of controls (`ui-chrome`).
- [ ] Empty, loading and failed states exist, and failure says what to do.
- [ ] Texts are natural in the language of the product, and name the action: 削除する, not はい.

## Severity

| Level      | Means                                      | Examples                                                                             |
| ---------- | ------------------------------------------ | ------------------------------------------------------------------------------------ |
| **Stop**   | Somebody cannot do it, or loses something  | no focus style, no name, Enter sends during composition, deleting without a question |
| **Fix**    | It breaks a rule of the design             | a colour by hand, a pill, a dot between facts, two primaries, a jumping label        |
| **Polish** | It is within the rules and could be better | a clearer word, a part that fits better                                              |

A finding of the program is **Fix**, except `focus`, `input-method` and `browser-dialog`: **Stop**. One cause in many places is one finding with all its places.

## The answer

The findings only, the worst first, each on what is there and what to put. No praise, no summary of the code.

```
Verdict: fix first (1 stop, 2 fix, 0 polish)

Stop  src/pages/settings.tsx:41  rule 22
      The close button has no name. → <IconButton label="閉じる" tone="plain">

Fix   src/pages/settings.tsx:18, :52  rule 11
      "10分 · 佐藤" joins two facts with a dot. → <Facts items={["佐藤", "10分"]} />

Fix   src/pages/settings.css:7  rule 1
      A pill. → border-radius: var(--radius-button); corner-shape: squircle

Looked at: source of 2 files, the page at 1280 px at rest and hover.
Not looked at: narrow window, dark surroundings.
```

The verdict is **ship** (nothing, or polish only), or **fix first**. When nothing is found, say so in one line, with what you looked at.
