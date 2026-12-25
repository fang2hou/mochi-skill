import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { demoFolder, previewIndex } from "./preview-index";
import { sampleCode } from "./sample-code";

const port = Number(process.env["PORT"] ?? 5173);

export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  build: { license: { fileName: "licenses.md" } },
  plugins: [sampleCode(demoFolder), react(), previewIndex()],
  server: { port, strictPort: true, fs: { allow: [".."] } },
  preview: { port, strictPort: true },
});
