import { Check, FileText, Image, Trash2, TriangleAlert } from "lucide-react";
import { AgentIcon } from "../../registry/ui/agent-icons";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { Notice } from "../../registry/ui/notice";
import {
  ProgressBar,
  ProgressLabel,
  ProgressValue,
} from "../../registry/ui/progress-bar";
import { Surface } from "../../registry/ui/surface";
import { useTexts } from "./language";
import { pieceTexts } from "./theme-texts";
import "./theme-piece.css";

// A small living piece of an app, with one main thing to do and a little of everything else. It is a picture: nothing in
// it can be pressed.
export function ThemePiece() {
  const t = useTexts(pieceTexts);
  return (
    <Surface inert outlined radius="section" className="pv-sample">
      <header className="pv-sample__head">
        <div>
          <strong>{t.title}</strong>
          <span className="ui-tabular">{t.when}</span>
        </div>
        <Badge tone="success" leading={<Icon icon={Check} size={12} />}>
          {t.settled}
        </Badge>
      </header>
      <Notice tone="ai" className="pv-sample__summary">
        {t.summary}
      </Notice>
      <ul className="pv-sample__files">
        <li data-chosen>
          <Icon icon={Image} />
          <span>{t.photos}</span>
          <Icon icon={Check} />
        </li>
        <li>
          <Icon icon={FileText} />
          <span>{t.prices}</span>
          <Badge tone="warning">{t.byTomorrow}</Badge>
        </li>
      </ul>
      <ProgressBar value={72} tone="accent">
        <ProgressLabel>{t.ready}</ProgressLabel>
        <ProgressValue />
      </ProgressBar>
      <footer className="pv-sample__foot">
        <Button tone="ghost">{t.skip}</Button>
        <Button tone="primary">{t.join}</Button>
      </footer>
    </Surface>
  );
}

// What has to be told apart at a glance, side by side.
export function ThemeStates() {
  const t = useTexts(pieceTexts);
  return (
    <div inert className="pv-states">
      <div className="pv-states__row">
        <Button tone="primary">{t.join}</Button>
        <Button tone="danger" leading={<Icon icon={Trash2} />}>
          {t.remove}
        </Button>
        <Button tone="danger-soft" leading={<Icon icon={Trash2} />}>
          {t.remove}
        </Button>
        <Button tone="warning" leading={<Icon icon={TriangleAlert} />}>
          {t.publish}
        </Button>
        <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
          {t.polish}
        </Button>
      </div>
      <div className="pv-states__row">
        <Badge tone="accent">{t.isNew}</Badge>
        <Badge tone="danger">{t.failed}</Badge>
        <Badge tone="warning">{t.waiting}</Badge>
        <Badge tone="success">{t.done}</Badge>
        <Badge tone="ai" leading={<Icon icon={AgentIcon} size={12} />}>
          {t.byAi}
        </Badge>
        <Badge>{t.settled}</Badge>
      </div>
      <div className="pv-states__notices">
        <Notice tone="accent">{t.infoNote}</Notice>
        <Notice tone="danger">{t.removeNote}</Notice>
        <Notice tone="warning">{t.waitNote}</Notice>
        <Notice tone="success">{t.doneNote}</Notice>
        <Notice tone="ai">{t.aiNote}</Notice>
      </div>
    </div>
  );
}
