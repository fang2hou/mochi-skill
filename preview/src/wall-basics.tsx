import { ChevronDown, Mail } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "../../registry/ui/alert-dialog";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { CheckBox } from "../../registry/ui/check-box";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuTrigger,
} from "../../registry/ui/menu";
import { Radio, RadioGroup } from "../../registry/ui/radio-group";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SelectMenu } from "../../registry/ui/select-menu";
import { Switch } from "../../registry/ui/switch";
import { Textarea } from "../../registry/ui/textarea";
import { useTexts } from "./language";
import { Piece, wait } from "./wall";
import { wallTexts } from "./wall-texts";

const badgeTones = ["success", "warning", "neutral"] as const;

export function BasicsPiece() {
  const t = useTexts(wallTexts);
  const [mail, setMail] = useState("");
  const [message, setMessage] = useState("");
  const [team, setTeam] = useState(t.teams[0] ?? "");
  const [period, setPeriod] = useState(t.periods[1] ?? "");
  const [hidden, setHidden] = useState<ReadonlySet<string>>(
    new Set(t.columns.slice(2)),
  );
  const [asking, setAsking] = useState(false);
  const saving = useFeedback();
  const empty = () => {
    setMail("");
    setMessage("");
    setAsking(false);
  };
  return (
    <Piece name="basics" label={t.basics}>
      <div className="pv-piece__actions">
        <FeedbackButton
          tone="primary"
          feedback={saving.state}
          workingLabel={t.saving}
          doneLabel={t.saved}
          onClick={() => void saving.run(() => wait(900))}
        >
          {t.save}
        </FeedbackButton>
        <Button tone="secondary" onClick={empty}>
          {t.cancel}
        </Button>
        <Button tone="danger-soft" onClick={() => setAsking(true)}>
          {t.remove}
        </Button>
      </div>
      <ConfirmDialog
        open={asking}
        tone="danger"
        title={t.removeTitle}
        body={t.removeText}
        confirmLabel={t.removeIt}
        onCancel={() => setAsking(false)}
        onConfirm={empty}
      />
      <Input
        type="email"
        aria-label={t.mail}
        placeholder="name@example.com"
        leading={<Icon icon={Mail} />}
        value={mail}
        onValueChange={setMail}
      />
      <Textarea
        aria-label={t.message}
        placeholder={t.messageHint}
        minRows={2}
        maxRows={2}
        value={message}
        onValueChange={setMessage}
      />
      <div className="pv-basics__pair">
        <SelectMenu
          label={t.team}
          value={team}
          options={t.teams.map((name) => ({ value: name, label: name }))}
          onValueChange={setTeam}
        />
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="ghost"
                trailing={<Icon icon={ChevronDown} size={16} />}
              >
                {t.show}
              </Button>
            }
          />
          <MenuContent align="end">
            {t.columns.map((column) => (
              <MenuCheckboxItem
                key={column}
                checked={!hidden.has(column)}
                onCheckedChange={(shown) =>
                  setHidden((now) => {
                    const next = new Set(now);
                    if (shown) next.delete(column);
                    else next.add(column);
                    return next;
                  })
                }
              >
                {column}
              </MenuCheckboxItem>
            ))}
          </MenuContent>
        </Menu>
      </div>
      <SegmentedControl
        label={t.period}
        fill
        options={t.periods.map((name) => ({ value: name, label: name }))}
        value={period}
        onValueChange={setPeriod}
      />
      <div className="pv-basics__small">
        <span className="pv-basics__badges">
          {t.badges.map((text, index) => (
            <Badge key={text} size="row" tone={badgeTones[index]}>
              {text}
            </Badge>
          ))}
        </span>
        <span className="pv-basics__choices">
          <CheckBox label={t.checkBox} defaultChecked />
          <RadioGroup aria-label={t.radios} defaultValue="1">
            <Radio label="1" value="1" />
            <Radio label="2" value="2" />
          </RadioGroup>
          <Switch label={t.switch} defaultChecked />
        </span>
      </div>
    </Piece>
  );
}
