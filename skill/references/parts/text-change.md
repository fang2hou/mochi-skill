# text-change

Which letters two texts share, and the way of each letter from the one to the other, from any moment of an earlier change.

```sh
bunx shadcn@latest add fang2hou/mochi/text-change
```

Files: `text-change.ts`. Comes with: `crossing`.

Also exports: `lettersOf`, `textChange( old: readonly string[], next: readonly string[], ): TextChange`, `seenAt(share: number, { letters, leaving }: Passage): Passage`, `moves`, `passageTo(seen: Passage, next: readonly Letter[]): Passage`.
