import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./speed";
import "../../registry/ui/tokens.css";
import "../../registry/ui/theme-ink.css";
import "../../registry/ui/theme-technology.css";
import "../../registry/ui/theme-strawberry.css";
import "../../registry/ui/theme-matcha.css";
import "../../registry/ui/theme-sesame.css";
import "../../registry/ui/base.css";
import "../../registry/ui/fonts.css";
import "../../registry/ui/fonts-zh.css";
import "../../registry/ui/fonts-ko.css";
import "./preview.css";
import { App } from "./app";
import { LanguageProvider } from "./language";

const root = document.getElementById("root");
if (root === null) throw new Error("The page has no #root");
createRoot(root).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
