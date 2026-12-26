import { $ } from "bun";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { brand } from "./brand";
import { type EarlierFiles, filesToKeep } from "./earlier-files";

const root = join(import.meta.dir, "..");
const site = join(root, "preview/dist");
const branch = "gh-pages";
const record = "earlier-files.json";
// GitHub Pages reads the domain of the site from this file; a publish without it takes the domain away.
const domainFile = "CNAME";
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");

function stop(reason: string): never {
  console.error(reason);
  process.exit(1);
}

const git = (...given: readonly string[]) => $`git ${given}`.cwd(root);
const blobOf = async (content: string) =>
  (
    await $`git hash-object -w --stdin < ${new Response(content)}`
      .cwd(root)
      .text()
  ).trim();
const isClean = async () =>
  (await git("status", "--porcelain").text()).trim() === "";

if (args.some((each) => each !== "--dry-run"))
  stop("Usage: mise run publish [--dry-run]");
if (!(await isClean())) stop("The tree has changes; commit them first.");
await git("fetch", "--quiet", "origin", "main");
const head = (await git("rev-parse", "HEAD").text()).trim();
const main = (await git("rev-parse", "FETCH_HEAD").text()).trim();
if (head !== main) stop("The site is built from the commit of origin/main.");

await $`mise run check:site`.cwd(root);
if (!(await isClean())) stop("The build changed files of the tree.");

await git("fetch", "--quiet", "origin", branch);
const published = (await git("rev-parse", "FETCH_HEAD").text()).trim();
const blobs = new Map(
  (await git("ls-tree", "-r", published, "assets/").text())
    .trim()
    .split("\n")
    .map((line) => {
      const [entry = "", file = ""] = line.split("\t");
      return [file, entry.split(" ")[2] ?? ""] as const;
    }),
);
const recorded = await git("show", `${published}:${record}`).nothrow().quiet();
const earlier = (
  recorded.exitCode === 0 ? recorded.json() : {}
) as EarlierFiles;

const scratch = await mkdtemp(join(tmpdir(), "mochi-site-"));
try {
  // An index of its own, so neither the tree nor what is staged in it is touched.
  const ofSite = (...given: readonly string[]) =>
    $`git --work-tree=${site} -c core.autocrlf=false ${given}`
      .cwd(site)
      .env({ ...process.env, GIT_INDEX_FILE: join(scratch, "index") });
  await ofSite("add", "--all", "--force", ".", ":(exclude,glob)**/.DS_Store");
  const built = (await ofSite("ls-files", "--", "assets").text()).trim();
  const kept = filesToKeep(
    [...blobs.keys()],
    new Set(built.split("\n")),
    earlier,
    new Date(),
  );
  const added = [
    ...Object.keys(kept).map((file) => [blobs.get(file), file]),
    [await blobOf(JSON.stringify(kept, null, 2)), record],
    [await blobOf(`${new URL(brand.site).hostname}\n`), domainFile],
  ].map(([blob, file]) => `100644 ${blob}\t${file}\n`);
  await $`git update-index --add --index-info < ${new Response(added.join(""))}`
    .cwd(root)
    .env({ ...process.env, GIT_INDEX_FILE: join(scratch, "index") });
  const tree = (await ofSite("write-tree").text()).trim();
  const source = (await git("rev-parse", "--short", head).text()).trim();
  const message = `chore: publish the preview of ${source}`;
  const commit = (await git("commit-tree", tree, "-m", message).text()).trim();
  const count = (await git("ls-tree", "-r", "--name-only", commit).text())
    .trim()
    .split("\n").length;
  console.log(
    `${commit}  ${message}, ${count} files, ${Object.keys(kept).length} of them from earlier builds`,
  );
  if (dryRun) console.log(`Dry run: ${branch} was not pushed.`);
  else await git("push", "--force", "origin", `${commit}:refs/heads/${branch}`);
} finally {
  await rm(scratch, { recursive: true, force: true });
}
