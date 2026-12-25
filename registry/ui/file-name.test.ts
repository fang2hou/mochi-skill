import { expect, test } from "bun:test";
import { cutFileName, fileKindOf, formatFileSize } from "./file-name";

test("a cut name keeps its extension and the letters before it", () => {
  expect(cutFileName("2026年度上期_営業部_経費精算一覧_第3版.xlsx")).toEqual([
    "2026年度上期_営業部_経費精算一覧",
    "_第3版.xlsx",
  ]);
  expect(cutFileName("backup-2026-12-01.tar.gz")).toEqual([
    "backup-2026-12",
    "-01.tar.gz",
  ]);
  expect(cutFileName("Travel expenses final v3.xlsx")[1]).toBe(" v3.xlsx");
});

test("a short name gives way as a whole before its extension", () => {
  expect(cutFileName("議事録.docx")).toEqual(["議事録", ".docx"]);
});

test("a name without an extension is not taken to have one", () => {
  expect(cutFileName(".gitignore").join("")).toBe(".gitignore");
  expect(cutFileName("Plan v1.2 for the board")[1]).toBe("oard");
  expect(cutFileName("README")).toEqual(["README", ""]);
});

test("a letter and its mark are never parted", () => {
  const name = "請求書一覧の作成ガイド.pdf".normalize("NFD");
  const [start, end] = cutFileName(name);
  expect(start + end).toBe(name);
  expect(end.normalize("NFC")).toBe("成ガイド.pdf");
});

test("the kind follows the extension in any case", () => {
  expect(fileKindOf("契約書.PDF")).toBe("document");
  expect(fileKindOf("売上.xlsx")).toBe("sheet");
  expect(fileKindOf("logs.tar.gz")).toBe("archive");
  expect(fileKindOf("README")).toBe("other");
});

test("a size is said in the unit that suits it", () => {
  expect(formatFileSize(0, "en")).toBe("0 KB");
  expect(formatFileSize(120, "en")).toBe("1 KB");
  expect(formatFileSize(84_300, "en")).toBe("84 KB");
  expect(formatFileSize(999_900, "en")).toBe("1 MB");
  expect(formatFileSize(2_440_000, "en")).toBe("2.4 MB");
  expect(formatFileSize(48_200_000, "en")).toBe("48 MB");
});
