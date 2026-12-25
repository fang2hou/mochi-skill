import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../registry/ui/tokens.css";
import "../../registry/ui/base.css";
import "../../registry/ui/fonts.css";
import "./preview.css";
import { App } from "./app";
import { startTheme } from "./theme";

startTheme();

const root = document.getElementById("root");
if (root === null) throw new Error("The page has no #root");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
