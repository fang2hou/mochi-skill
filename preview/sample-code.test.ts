import { expect, test } from "bun:test";
import { withSampleCode } from "./sample-code";
import { withTextsWritten } from "./source-text";

const demo = `import { Button } from "../../registry/ui/button";
import { DemoRow, DemoSection, defineTexts, useTexts } from "../src/demo";

const texts = defineTexts({
  ja: { title: "例", save: "保存" },
  zh: { title: "示例", save: "保存" },
  en: { title: "Example", save: "Save" },
});

export default function Demo() {
  const t = useTexts(texts);
  return (
    <DemoSection title={t.title}>
      <DemoRow>
        <Button tone="primary">{t.save}</Button>
      </DemoRow>
    </DemoSection>
  );
}
`;

test("the texts are written out in one language", async () => {
  const source = await withTextsWritten("demo.tsx", demo, "en");
  expect(source).toContain('<DemoSection title="Example">');
  expect(source).toContain('<Button tone="primary">Save</Button>');
});

test("a sample is what one would write in a project, without the frame", async () => {
  const source = await withSampleCode("demo.tsx", demo);
  const code = JSON.parse(
    /code=\{(\{.*?\})\}>/.exec(source)?.[1] ?? "{}",
  ) as Record<string, string>;
  expect(code["en"]).toBe(
    'import { Button } from "./ui/button";\n\n<Button tone="primary">Save</Button>',
  );
});
