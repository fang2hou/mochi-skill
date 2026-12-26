import { expect, test } from "bun:test";
import { join } from "node:path";

const read = (file: string) =>
  Bun.file(join(import.meta.dir, "../registry/ui", file)).text();

// The parts that lead through a page or operate it, as a whole, and the content that stands inside something pressed.
const marked = {
  "sidebar.tsx": ["ui-sidebar ui-chrome"],
  "menu.tsx": ["ui-menu ui-chrome"],
  "context-menu.tsx": ["ui-menu ui-chrome"],
  "option-list.tsx": ["ui-option-popup ui-chrome"],
  "segmented.ts": ["ui-segmented ui-holder ui-chrome"],
  "toolbar.tsx": ["ui-toolbar ui-holder ui-chrome"],
  "tooltip.tsx": ["ui-tooltip ui-chrome"],
  "calendar.tsx": ["ui-calendar ui-chrome"],
  "page-header.tsx": ["ui-page-header__nav ui-chrome"],
  "field.tsx": ["ui-fieldset__legend ui-chrome"],
  "list.tsx": ["ui-list-head ui-chrome", "ui-list-label ui-chrome"],
  "badge.tsx": ["ui-badge ui-word"],
  "kbd.tsx": ["ui-kbd ui-word"],
  "choice.tsx": ["ui-choice__description ui-content"],
  "message.tsx": ["ui-message__content ui-content"],
} as const;

for (const [file, classes] of Object.entries(marked))
  test(`${file} says what of it is interface and what is content`, async () => {
    const source = await read(file);
    for (const each of classes) expect(source).toContain(each);
  });
