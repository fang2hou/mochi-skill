import { localeOf } from "./locale";

export type FileKind =
  | "document"
  | "sheet"
  | "slides"
  | "image"
  | "audio"
  | "video"
  | "archive"
  | "code"
  | "other";

const extensions: Readonly<Record<Exclude<FileKind, "other">, string>> = {
  document: "pdf doc docx odt rtf txt md pages",
  sheet: "xls xlsx xlsm ods csv tsv numbers",
  slides: "ppt pptx odp key",
  image: "png jpg jpeg gif webp avif heic svg bmp tif tiff",
  audio: "mp3 m4a wav aac flac ogg",
  video: "mp4 mov m4v webm avi mkv",
  archive: "zip gz tgz tar 7z rar bz2 xz",
  code: "js jsx ts tsx json html css py rb go rs java kt swift c h cpp cs php sql sh yaml yml toml xml",
};

const kinds = new Map(
  Object.entries(extensions).flatMap(([kind, names]) =>
    names.split(" ").map((name) => [name, kind as FileKind] as const),
  ),
);

// Something stands before the point, and what follows it is short and has no space: v1.2 of a plan is no extension.
const extensionPattern = /(?<=.)(?:\.tar)?\.[a-z0-9]{1,8}$/iu;

const extensionOf = (name: string) => extensionPattern.exec(name)?.[0] ?? "";

export const fileKindOf = (name: string): FileKind =>
  kinds.get(extensionOf(name).split(".").at(-1)?.toLowerCase() ?? "") ??
  "other";

const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

const keptAtEnd = 4;

// The part of a name that gives way where there is no room, and the end that always stays: the extension and the few
// letters before it, where versions and dates stand. macOS hands over が as two characters, hence the graphemes.
export function cutFileName(
  name: string,
): readonly [start: string, end: string] {
  const extension = extensionOf(name);
  const stem = [
    ...segmenter.segment(name.slice(0, name.length - extension.length)),
  ].map(({ segment }) => segment);
  const kept = stem.length > keptAtEnd * 2 ? keptAtEnd : 0;
  const from = stem.length - kept;
  // Rather a whole word than the end of one: v3, not l v3.
  const word = stem.findIndex(
    (letter, index) => index >= from && /[\s_-]/u.test(letter),
  );
  const at = word === -1 ? from : word;
  return [stem.slice(0, at).join(""), stem.slice(at).join("") + extension];
}

const sizeUnits = ["KB", "MB", "GB", "TB"] as const;

export function formatFileSize(bytes: number, locale = "ja"): string {
  const amount = (value: number, digits: number) =>
    new Intl.NumberFormat(localeOf(locale), {
      maximumFractionDigits: digits,
    }).format(value);
  let value = Math.max(0, bytes) / 1000;
  // What rounds up to 1,000 is said in the next unit.
  let unit = 0;
  while (value >= 999.5 && unit < sizeUnits.length - 1) {
    value /= 1000;
    unit++;
  }
  const shown = bytes > 0 && value < 1 && unit === 0 ? 1 : value;
  return `${amount(shown, shown < 10 && unit > 0 ? 1 : 0)} ${sizeUnits[unit]}`;
}
