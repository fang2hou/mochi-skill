import { expect, test } from "bun:test";
import { examplesOf } from "./example-code";

const demo = (body: string) => `import { useState } from "react";
import { Button, type ButtonTone } from "../../registry/ui/button";
import { Example, Examples, defineTexts, useTexts, Variants } from "../src/demo";

const texts = defineTexts({
  ja: { title: "例", save: "保存", left: (count: number) => \`残り\${count}件\` },
  zh: { title: "示例", save: "保存", left: (count: number) => \`还剩 \${count} 条\` },
  en: { title: "Example", save: "Save", left: (count: number) => \`\${count} left\` },
});

const quiet: ButtonTone = "quiet";

${body}

export default function Demo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.title} of={WithCount} />
    </Examples>
  );
}
`;

const english = async (body: string) =>
  (await examplesOf("demo.tsx", demo(body)))[0]?.code.en;

test("the code of an example is a file of its own", async () => {
  expect(
    await english(`function WithCount() {
  const t = useTexts(texts);
  const [count, setCount] = useState(3);
  return (
    <Button tone={quiet} aria-label={t.save} onClick={() => setCount(count - 1)}>
      {t.left(count - 1)}
    </Button>
  );
}`),
  ).toBe(`import { useState } from "react";
import { Button, type ButtonTone } from "./ui/button";

const quiet: ButtonTone = "quiet";

export function WithCount() {
  const [count, setCount] = useState(3);
  return (
    <Button tone={quiet} aria-label="Save" onClick={() => setCount(count - 1)}>
      {\`\${count - 1} left\`}
    </Button>
  );
}`);
});

test("variants stand in a plain row", async () => {
  const code = await english(`function WithCount() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Button tone="primary">{t.save}</Button>
    </Variants>
  );
}`);
  expect(code).toContain('<div style={{ display: "flex"');
  expect(code).toContain('<Button tone="primary">Save</Button>');
  expect(code).not.toContain("Variants");
});

test("an example that needs the preview is refused", async () => {
  const failure = english(`function WithCount() {
  return <Button tone="primary" className="pv-wide" />;
}`);
  await expect(failure).rejects.toThrow("the example WithCount uses `pv-wide`");
});

test("a name with a single capital word is split before the next one", async () => {
  const [example] = await examplesOf(
    "demo.tsx",
    demo(`function InAList() {
  return <Button />;
}`).replace("of={WithCount}", "of={InAList}"),
  );
  expect(example?.id).toBe("in-a-list");
});

test("a text that takes a value not yet known keeps its letters", async () => {
  const [example] = await examplesOf(
    "demo.tsx",
    demo(`function WithCount() {
  const t = useTexts(texts);
  const [count] = useState(3);
  const say = t.left;
  return <Button>{say(count)}</Button>;
}`),
  );
  expect(example?.code.ja).toContain("残り");
  expect(example?.code.zh).toContain("还剩");
});
