import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const port = Number(process.env["PORT"] ?? 5173);

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react()],
  server: { port, strictPort: true, fs: { allow: [".."] } },
  preview: { port, strictPort: true },
});
