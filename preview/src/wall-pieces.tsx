import { Check } from "lucide-react";
import { useState } from "react";
import { skillCommand } from "../../tooling/brand";
import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import { DayLabel } from "../../registry/ui/day-label";
import { Icon } from "../../registry/ui/icon";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { StableText } from "../../registry/ui/stable-text";
import { CopyCommand } from "./copy-command";
import { usePackageManager } from "./package-manager";
import { useTexts } from "./language";
import { Piece } from "./wall";
import { wallTexts } from "./wall-texts";

function nextSunday(): number {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + (7 - date.getDay()));
  return date.getTime();
}

type Answer = "yes" | "maybe" | "no";

const others = 12;

export function EventPiece() {
  const t = useTexts(wallTexts);
  const [answer, setAnswer] = useState<Answer>("yes");
  const going = answer === "yes";
  return (
    <Piece name="event" label={t.event} tone="gold">
      <div className="pv-event__day">
        <DayLabel at={nextSunday()} />
        <span className="ui-tabular">11:00</span>
      </div>
      <h2 className="pv-event__title">{t.event}</h2>
      <div className="pv-event__people">
        <StableText
          className="ui-tabular"
          current={t.going(others + (going ? 1 : 0))}
          variants={[t.going(others), t.going(others + 1)]}
        />
        <AvatarGroup>
          {t.people.slice(1, 4).map(({ name }) => (
            <Avatar key={name} name={name} size="small" />
          ))}
          <Avatar
            className="pv-event__you"
            name={t.you}
            size="small"
            tone="accent"
            aria-hidden={!going}
          >
            {t.you}
          </Avatar>
        </AvatarGroup>
      </div>
      <SegmentedControl
        label={t.answer}
        fill
        options={[
          { value: "yes", label: t.yes },
          { value: "maybe", label: t.maybe },
          { value: "no", label: t.no },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
    </Piece>
  );
}

export function SkillPiece() {
  const t = useTexts(wallTexts);
  const manager = usePackageManager();
  return (
    <Piece name="skill" label={t.skill} tone="ink">
      <p className="pv-skill__request">{t.request}</p>
      <ol className="pv-skill__steps">
        {t.done.map((line) => (
          <li key={line}>
            <Icon icon={Check} size={16} />
            <span>{line}</span>
          </li>
        ))}
      </ol>
      <CopyCommand command={skillCommand(manager)} />
    </Piece>
  );
}
