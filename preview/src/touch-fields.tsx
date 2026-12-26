import { createRoot } from "react-dom/client";
import { Approval } from "../../registry/ui/approval";
import {
  Combobox,
  ComboboxChips,
  ComboboxInput,
} from "../../registry/ui/combobox";
import { Composer } from "../../registry/ui/composer";
import type { FieldSize } from "../../registry/ui/field-box";
import { InlineField } from "../../registry/ui/inline-field";
import { Input } from "../../registry/ui/input";
import { NumberField } from "../../registry/ui/number-field";
import { Questionnaire } from "../../registry/ui/questionnaire";
import { SearchField } from "../../registry/ui/search-field";
import { Textarea } from "../../registry/ui/textarea";
import { Toolbar, ToolbarInput } from "../../registry/ui/toolbar";
import "../../registry/ui/tokens.css";
import "../../registry/ui/base.css";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];
const nothing = () => undefined;
const long = "Whatever should be done in another way ".repeat(4).trim();

function Fields() {
  return (
    <>
      {sizes.map((size) => (
        <Input key={size} size={size} />
      ))}
      <SearchField label="Search" size="small" />
      <NumberField size="compact" />
      <Textarea />
      <Textarea
        className="long-placeholder"
        style={{ width: 300 }}
        minRows={1}
        placeholder={long}
      />
      <Textarea
        className="long-text"
        style={{ width: 300 }}
        minRows={1}
        defaultValue={long}
      />
      <InlineField initial="Name" focusOnMount={false} />
      <Combobox items={[]}>
        <ComboboxInput size="small" />
      </Combobox>
      <Combobox items={[]} multiple>
        <ComboboxChips>{() => null}</ComboboxChips>
      </Combobox>
      <Toolbar>
        <ToolbarInput />
      </Toolbar>
      <Composer onSend={nothing} />
      <Questionnaire
        questions={[{ id: "a", question: "Which?", kind: "single" }]}
        onSubmit={nothing}
      />
      <Approval request="Send it?" />
      <div contentEditable suppressContentEditableWarning>
        Text
      </div>
    </>
  );
}

const root = document.createElement("div");
document.body.append(root);
createRoot(root).render(<Fields />);
