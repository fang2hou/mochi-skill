import { expect, test } from "bun:test";
import { filesInUse, filesToKeep } from "./earlier-files";

const now = new Date("2026-03-20T00:00:00.000Z");

test("a file that the new build lacks stays for two weeks from then on", () => {
  const recent = "2026-03-10T00:00:00.000Z";
  expect(
    filesToKeep(
      ["same.js", "gone.js", "recent.js", "old.js"],
      new Set(["same.js", "new.js"]),
      { "recent.js": recent, "old.js": "2026-03-01T00:00:00.000Z" },
      now,
    ),
  ).toEqual({ "gone.js": now.toISOString(), "recent.js": recent });
});

test("a file that has come back is no longer an earlier one", () => {
  expect(
    filesToKeep(["a.js"], new Set(["a.js"]), { "a.js": "2026-01-01" }, now),
  ).toEqual({});
});

test("a site that has moved leaves behind what it had already replaced", () => {
  const files = ["now.js", "earlier.js"];
  const earlier = { "earlier.js": "2026-03-10T00:00:00.000Z" };
  const index = `<meta property="og:url" content="https://example.org/a/">`;
  const inUse = (address: string) => filesInUse(files, earlier, index, address);
  expect(inUse("https://example.org/a/")).toEqual(files);
  expect(inUse("https://example.org/b/")).toEqual(["now.js"]);
});
