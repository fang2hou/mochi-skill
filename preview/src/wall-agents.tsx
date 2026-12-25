import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import {
  Field,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
} from "../../registry/ui/field";
import { Input } from "../../registry/ui/input";
import { Textarea } from "../../registry/ui/textarea";
import { useTexts } from "./language";
import { Piece, wait } from "./wall";
import { wallTexts } from "./wall-texts";

export function CreateAgentPiece() {
  const t = useTexts(wallTexts);
  const [name, setName] = useState(t.agentNameValue);
  const creating = useFeedback();
  return (
    <Piece name="create" label={t.create} tone="cream">
      <h2>{t.create}</h2>
      <Field>
        <FieldLabel>{t.agentName}</FieldLabel>
        <Input value={name} onValueChange={setName} />
      </Field>
      <Field>
        <FieldLabel>{t.instructions}</FieldLabel>
        <Textarea defaultValue={t.instructionsValue} minRows={5} maxRows={5} />
      </Field>
      <Fieldset className="pv-create__tools">
        <FieldsetLegend>{t.toolbox}</FieldsetLegend>
        <CheckBoxGroup defaultValue={t.toolNames.slice(0, 2)}>
          {t.toolNames.map((tool) => (
            <Choice key={tool} control={<CheckBox value={tool} />}>
              {tool}
            </Choice>
          ))}
        </CheckBoxGroup>
      </Fieldset>
      <FeedbackButton
        tone="primary"
        disabled={name.trim() === ""}
        feedback={creating.state}
        workingLabel={t.creating}
        doneLabel={t.created}
        onClick={() => void creating.run(() => wait(1200))}
      >
        {t.createIt}
      </FeedbackButton>
    </Piece>
  );
}
