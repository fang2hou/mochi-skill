import { existsSync } from "node:fs";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Page, webkit } from "playwright-core";
import { serveSite } from "./built-site";
import { offCentre } from "./ink-centre";
import { leaksOfTiles } from "./leaks";
import { markedNames } from "./marked-names";
import { restless } from "./restless";
import { restlessSteps } from "./restless-steps";
import { unparallelCorners } from "./parallel-corners";

// Opens every page of the built preview in every language and names whatever goes wrong there.
const root = join(import.meta.dir, "..");
const languages = ["ja", "zh", "en"] as const;
// A letter as high and as deep as most of its script; Latin ones stand on the baseline.
const inkSamples = { ja: "国", zh: "国", en: "H" } as const;
const tabsPerLanguage = 4;
const patienceMs = 15_000;
// A page that never answers would hold up everything after it.
const limitMs = 240_000;
const watchedFrames = 16;

const args = process.argv.slice(2);
if (args.some((each) => each !== "--webkit")) {
  console.error("Usage: mise run check:site [--webkit]");
  process.exit(1);
}

const parts = (await readdir(join(root, "preview/demos")))
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => file.replace(/\.tsx$/, ""));
const routes = [
  "",
  "tokens",
  "chat",
  ...parts.flatMap((part) =>
    existsSync(join(root, `registry/ui/${part}.tsx`))
      ? [part, `${part}/props`]
      : [part],
  ),
  "voice-face/proposals",
];

const problems = new Set<string>();

function watch(page: Page, report: (problem: string) => void) {
  page.on("pageerror", (error) => report(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") report(message.text());
  });
  page.on("requestfailed", (request) =>
    report(`${request.url()} ${request.failure()?.errorText ?? ""}`),
  );
  page.on("response", (response) => {
    if (response.status() >= 400)
      report(`${response.url()} ${response.status()}`);
  });
}

// The page of the route stands there alone, without a skeleton and without the page before it.
function isThere(route: string): boolean {
  const [part = "", view] = route.split("/");
  const leaves = document.querySelector(
    ":is(.pv-frame__body, .ui-sidebar-page__content > *, .pv-part-page__view):is([data-exchanging], :has(> [data-skeleton]))",
  );
  if (leaves !== null) return false;
  const has = (selector: string) => document.querySelector(selector) !== null;
  if (part === "chat") return has(".ui-chat-thread, [data-broken]");
  if (part === "") return has(".pv-main--opening");
  if (part === "tokens") return has(".pv-motion__durations");
  return (
    document.querySelector(".pv-top__name")?.textContent === part &&
    has(
      view === "props"
        ? ".pv-part, [data-broken]"
        : view === "proposals"
          ? ".pv-white-dough"
          : ".pv-section, .pv-example, [data-broken]",
    )
  );
}

// Row after row, as a reader does it: all tiles at once are too much for Safari's engine.
async function passTiles() {
  for (const tile of document.querySelectorAll(".pv-tile")) {
    tile.scrollIntoView({ block: "center", behavior: "instant" });
    await new Promise((done) => setTimeout(done, 20));
  }
}

const areTilesThere = () => {
  const tiles = [...document.querySelectorAll(".pv-tile")];
  return (
    tiles.length > 0 &&
    tiles.every(
      (tile) =>
        tile.querySelector(".pv-tile__samples, .pv-scene") !== null &&
        tile.querySelector("[data-exchanging]") === null,
    )
  );
};

const start = performance.now();
// Where each tab stands, until it is through.
const standing = new Map<string, string>();
setTimeout(() => {
  for (const problem of [...problems].sort()) console.error(problem);
  const places = [...standing.values()].join(", ");
  console.error(
    `Not done after ${limitMs / 1000} s. Still open: ${places || "no page, only the browser"}`,
  );
  process.exit(1);
}, limitMs);

const inSafari = args.includes("--webkit");
const site = serveSite(join(root, "preview/dist"));
const browser = await (
  inSafari ? webkit.launch() : chromium.launch({ channel: "chrome" })
).catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});

async function visit(language: (typeof languages)[number], tab: number) {
  const own = routes.filter((_, index) => index % tabsPerLanguage === tab);
  const stand = (route: string) =>
    standing.set(`${language} ${tab}`, `#/${route} (${language})`);
  stand(own[0] ?? "");
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  let at = own[0] ?? "";
  let atRest = false;
  // The browser says so once when a part that has just come measures itself in its first frame. One that never stops is
  // found by `restless`.
  const report = (problem: string) => {
    if (atRest && problem.startsWith("ResizeObserver loop")) return;
    problems.add(`#/${at} (${language}): ${problem}`);
  };
  watch(page, report);
  await page.goto(`${site.address}?lang=${language}#/${at}`);
  for (const route of own) {
    at = route;
    stand(route);
    await page.evaluate((next) => {
      location.hash = `#/${next}`;
    }, route);
    try {
      await page.waitForFunction(isThere, route, { timeout: patienceMs });
      const broken = page.locator("[data-broken]");
      if ((await broken.count()) > 0) report(await broken.first().innerText());
      for (const lines of await page.evaluate(offCentre, inkSamples[language]))
        report(lines);
      for (const name of await page.evaluate(markedNames)) report(name);
      for (const pair of await page.evaluate(unparallelCorners)) report(pair);
      // Safari rounds lengths in its own way, above all under a zoom, so it is the one where a part may never settle.
      if (inSafari) {
        atRest = true;
        for (const part of await page.evaluate(restless, watchedFrames))
          report(part);
        atRest = false;
      }
    } catch {
      report("The page does not appear");
    }
  }
  await context.close();
  standing.delete(`${language} ${tab}`);
}

// Alone and once, for so many tiles take Safari's engine a while, and what leaks is the same in every language.
async function lookForLeaks() {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  standing.set("tiles", "the tiles of the opening page");
  try {
    await page.goto(`${site.address}#/`);
    await page.waitForSelector(".pv-tile", { timeout: patienceMs });
    await page.evaluate(passTiles);
    await page.waitForFunction(areTilesThere, undefined, {
      timeout: patienceMs,
    });
    for (const leak of await page.evaluate(leaksOfTiles))
      problems.add(`#/: ${leak}`);
  } catch {
    problems.add("#/: The tiles do not load");
  }
  await page.close();
  standing.delete("tiles");
}

async function watchSteps() {
  const page = await browser.newPage();
  standing.set("steps", "the steps of a run on the opening page");
  try {
    await page.goto(`${site.address}#/`);
    await page.waitForSelector('[data-piece="run"]', { timeout: patienceMs });
    for (const problem of await page.evaluate(restlessSteps, patienceMs))
      problems.add(`#/: ${problem}`);
  } catch {
    problems.add("#/: The steps of the run do not appear");
  }
  await page.close();
  standing.delete("steps");
}

await Promise.all(
  languages.flatMap((language) =>
    Array.from({ length: tabsPerLanguage }, (_, tab) => visit(language, tab)),
  ),
);
await Promise.all([lookForLeaks(), watchSteps()]);
await browser.close();
await site.stop();

for (const problem of [...problems].sort()) console.error(problem);
const seconds = Math.round((performance.now() - start) / 1000);
console.log(
  `${routes.length * languages.length} pages, ${problems.size} problems, ${seconds} s`,
);
process.exit(problems.size === 0 ? 0 : 1);
