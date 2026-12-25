import { join, normalize } from "node:path";

export interface ServedSite {
  readonly address: string;
  readonly stop: () => Promise<void>;
}

// Serves a built site below a path, as the published one is.
export function serveSite(folder: string, path = "/mochi/"): ServedSite {
  const server = Bun.serve({
    port: 0,
    hostname: "127.0.0.1",
    async fetch(request) {
      const { pathname } = new URL(request.url);
      if (!pathname.startsWith(path))
        return new Response("Not found", { status: 404 });
      const asked = normalize(decodeURIComponent(pathname.slice(path.length)));
      const file = Bun.file(join(folder, asked === "." ? "index.html" : asked));
      return !asked.startsWith("..") && (await file.exists())
        ? new Response(file)
        : new Response("Not found", { status: 404 });
    },
  });
  return {
    address: `http://127.0.0.1:${server.port}${path}`,
    stop: () => server.stop(true),
  };
}
