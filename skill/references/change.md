# Change

The files belong to the project. Take the first step on this ladder that does the job; each one further down costs more at the next update.

| Step | What is to change                          | How                                                   | At an update             |
| ---- | ------------------------------------------ | ----------------------------------------------------- | ------------------------ |
| 1    | The whole range of colours                 | A theme, ready or made: [themes](themes.md)           | Write a made one again   |
| 1    | A colour, radius, size or time, everywhere | Set the token in a sheet of the project               | Nothing to do            |
| 2    | One part in one place                      | A prop (`tone`, `size`), then `className` with a rule | Nothing to do            |
| 3    | The element a part is drawn as             | `render={<a href="…" />}`                             | Nothing to do            |
| 4    | One part everywhere, or how it works       | Edit the project's copy, as little as possible        | Merge that file          |
| 5    | Something every project should have        | Propose it to `fang2hou/mochi`                        | It comes with the update |

## Tokens

Never edit `tokens.css`. Write a sheet of the project's own, such as `src/theme.css`, and import it after the theme. A plain rule wins over the layers of mochi:

```css
:root,
.dark,
.light {
  --color-accent: light-dark(#1f3b57, #b9d3ea);
  --color-accent-pressed: light-dark(#142a40, #d6e6f5);
}
```

- A colour has a light and a dark side, and stands on all three selectors: a build for older browsers works `light-dark()` out where the token is written. In a project that stays light, one value on `:root` is enough.
- On gold (`.ui-gold-ground`, `Surface tone="accent"`) text, surfaces and controls have values of their own; a project that changes those tokens writes them there too: `.ui-gold-ground, .ui-surface-area[data-tone="accent"]`.

- The names stay; only values change. The names are in `tokens.css`.
- A role is a family: `--color-accent` (text and solid fills), `-pressed`, `-tint` and `-fill` (grounds, the second for what is pressed), `-line` (outline). Change the members together, and check on both sides that text on them keeps a contrast of 4.5. The letters on a ground are a token too: `--color-on-solid` on solid fills, `--color-on-danger-solid` on `--color-danger-solid`, `--color-on-accent-tint`, `--color-on-accent-fill`, `--color-on-thumb` and the other `--color-on-…`.
- A button's radius is `--radius-tool` (10), times `--squircle-extent`. Change the plain number, not the product, and keep the group radius 4 larger. `--squircle-offset` belongs to the shape of the corner and stays.
- The `--text-…` tokens have a second value under `@media (pointer: coarse)`. A project that changes one writes both, and leaves `--text-md` at 16 px or more there.

## One place

```tsx
<Button tone="primary" className="checkout__pay">
  …
</Button>
```

```css
.checkout__pay {
  width: 240px;
}
```

A plain rule needs no `!important`. Do not aim at the inner classes of a part (`.ui-dialog__…`) from outside; if you have to, step 4 is the honest way.

## The project's own copy

1. Commit first, so the change stands alone in the history.
2. Change only the lines you need; do not rename, reorder or format the file. Every line left alone is a line that merges by itself.
3. A new tone or size is a new rule and a new member of the type, beside the old ones:

   ```tsx
   export type ButtonTone = "primary" | /* … */ "ai" | "success-tint";
   ```

   ```css
   .ui-button--success-tint {
     background: var(--color-success-tint);
     color: var(--color-success);
   }
   ```

4. Commit with a message that says why. That is the note the next update needs.

## Take a later version

The commands use `npx`; take the form of the project's own package manager, as `take.md` lists them.

```sh
bun <this skill>/scripts/review.ts --copies src/ui               # which files, and whose changes
npx shadcn@latest add fang2hou/mochi/button --diff        # what differs; writes nothing
```

The first tells three cases apart. Commit before any of them.

**"behind, unchanged here"**: take it, then put back the files that were "changed here", because `--overwrite` replaces everything the part brings:

```sh
npx shadcn@latest add fang2hou/mochi/button --overwrite --yes
git checkout -- src/ui/icon.css      # each file that was changed here
```

**"changed here, up to date"**: nothing to take.

**"changed here and behind: merge it, began as `<commit>`"**: a merge of three, with the version the copy began as:

```sh
file=button.css; began=<commit>
raw() { curl -fsSL "https://raw.githubusercontent.com/fang2hou/mochi/$1/registry/ui/$file"; }
raw $began > /tmp/base; raw main > /tmp/theirs
git merge-file src/ui/$file /tmp/base /tmp/theirs                # marks what it cannot decide
```

Resolve what is marked: the project's change is wanted, and so is the new version around it. A part whose change is now in mochi itself takes the new file whole.

Then add the npm packages and files the new version needs (`yes n | npx shadcn@latest add … --yes`), run the type check, run `review.ts --copies` again, and look at the part in the browser. Update the `.tsx` and the `.css` of a part together.
