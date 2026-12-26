import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

const chrome =
  process.env["BUN_CHROME_PATH"] ??
  Bun.which("google-chrome") ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const measure = `(async () => {
  while (document.querySelector("[contenteditable]") === null)
    await new Promise(requestAnimationFrame);
  const read = getComputedStyle(document.body).fontSize;
  return [["body", Number.parseFloat(read)], ...[...document.querySelectorAll("input, textarea, [contenteditable]")]
    .filter((field) => !["radio", "checkbox"].includes(field.type))
    .map((field) => [
      field.className,
      Number.parseFloat(getComputedStyle(field).fontSize),
    ])];
})()`;

// Safari on a phone zooms the page in for a field with smaller letters. It needs a browser, so it rests without one.
test.skipIf(!existsSync(chrome))(
  "every field has letters of 16 px or more under a finger, and as large as what is read",
  async () => {
    const { outputs } = await Bun.build({
      entrypoints: [join(import.meta.dir, "touch-fields.tsx")],
      define: { "process.env.NODE_ENV": '"production"' },
    });
    const text = async (kind: string) =>
      (await outputs.find(({ path }) => path.endsWith(kind))?.text()) ?? "";
    const [script, sheet] = await Promise.all([text(".js"), text(".css")]);
    using server = Bun.serve({
      port: 0,
      routes: {
        "/": new Response(
          '<!doctype html><link rel="stylesheet" href="/page.css"><body><script type="module" src="/page.js"></script>',
          { headers: { "content-type": "text/html" } },
        ),
        "/page.js": new Response(script, {
          headers: { "content-type": "text/javascript" },
        }),
        "/page.css": new Response(sheet, {
          headers: { "content-type": "text/css" },
        }),
      },
    });
    await using view = new Bun.WebView({
      backend: { type: "chrome", path: chrome },
      width: 390,
      height: 800,
    });
    await view.navigate(server.url.href);
    await view.cdp("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 800,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await view.cdp("Emulation.setTouchEmulationEnabled", { enabled: true });
    const fields = await view.evaluate<[string, number][]>(measure);
    expect(fields.length).toBeGreaterThan(14);
    expect(fields.filter(([, size]) => size !== 16)).toEqual([]);
  },
  30_000,
);
