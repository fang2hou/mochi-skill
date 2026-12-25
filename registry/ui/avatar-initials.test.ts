import { expect, test } from "bun:test";
import { initialsOf } from "./avatar-initials";

test("takes the family name of an East Asian name and both initials of a Latin one", () => {
  expect(initialsOf("佐藤 美咲")).toBe("佐");
  expect(initialsOf("王芳")).toBe("王");
  expect(initialsOf("Emma Louise Clark")).toBe("EC");
  expect(initialsOf("élodie")).toBe("É");
  expect(initialsOf("  ")).toBe("");
});
