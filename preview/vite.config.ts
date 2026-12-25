import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { previewIndex } from "./preview-index";

const port = Number(process.env["PORT"] ?? 5173);

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react(), previewIndex(process.env["PREVIEW_THEMES"])],
  server: { port, strictPort: true, fs: { allow: [".."] } },
  preview: { port, strictPort: true },
});
