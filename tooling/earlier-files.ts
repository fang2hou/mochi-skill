// The files of earlier builds by the day on which a publish replaced them.
export type EarlierFiles = Readonly<Record<string, string>>;

const daysKept = 14;
const dayMs = 24 * 60 * 60 * 1000;

// A tab that is still open, or an index from a cache, asks for the files of the build it came with.
export function filesToKeep(
  published: readonly string[],
  built: ReadonlySet<string>,
  earlier: EarlierFiles,
  now: Date,
): EarlierFiles {
  return Object.fromEntries(
    published
      .filter((file) => !built.has(file))
      .map((file) => [file, earlier[file] ?? now.toISOString()] as const)
      .filter(
        ([, replaced]) =>
          now.getTime() - Date.parse(replaced) <= daysKept * dayMs,
      ),
  );
}

// After a move, tabs at the new address know only the build that moved with the site, none of the files it had replaced.
export function filesInUse(
  published: readonly string[],
  earlier: EarlierFiles,
  index: string,
  address: string,
): readonly string[] {
  return index.includes(`"${address}"`)
    ? published
    : published.filter((file) => earlier[file] === undefined);
}
