import { expect, test } from "bun:test";
import { missingPackages, missingParts } from "./missing-parts";

const items = [
  { name: "dialog", registryDependencies: ["a/b/button", "a/b/theme"] },
  { name: "button", registryDependencies: ["a/b/icon", "a/b/dialog"] },
  { name: "icon", dependencies: ["lucide-react@^1.0.0"] },
  { name: "field", registryDependencies: ["a/b/icon"] },
];

test("only what the page's own item does not bring is missing", () => {
  const code = `import { useState } from "react";
import { Dialog } from "./ui/dialog";
import {
  Field,
} from "./ui/field";
import { Icon } from "./ui/icon";`;
  expect(missingParts(code, "dialog", items)).toEqual(["field"]);
  expect(missingParts(code, "field", items)).toEqual(["dialog"]);
});

test("a package is missing when neither the item nor a missing part brings it", () => {
  const code = `import { StarFilled } from "lucide-extended-react";
import { Star } from "lucide-react";
import { useState } from "react";
import { animate } from "motion/react";
import { Field } from "./ui/field";`;
  expect(missingPackages(code, "theme", items)).toEqual([
    "lucide-extended-react",
    "motion",
  ]);
});
