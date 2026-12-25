import { expect, test } from "bun:test";
import { finishedText, runStateOf } from "./run-state";

test("a run goes on while a step runs or waits", () => {
  expect(runStateOf([])).toBe("running");
  expect(runStateOf(["done", "running", "waiting"])).toBe("running");
  expect(runStateOf(["done", "waiting"])).toBe("running");
  expect(runStateOf(["done", "done"])).toBe("done");
});

test("a failed step ends the run unless another follows it", () => {
  expect(runStateOf(["done", "failed", "waiting"])).toBe("failed");
  expect(runStateOf(["failed", "running"])).toBe("running");
  expect(runStateOf(["failed", "done"])).toBe("done");
});

test("counts the steps as each language does", () => {
  expect(finishedText(5, "ja")).toBe("5つの手順を完了");
  expect(finishedText(12, "ja")).toBe("12の手順を完了");
  expect(finishedText(5, "zh")).toBe("已完成 5 个步骤");
  expect(finishedText(1, "en")).toBe("Finished 1 step");
});
