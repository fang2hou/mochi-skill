"use client";

import { Ban } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useAnnouncement } from "./announcement";
import { Button } from "./button";
import { Facts } from "./facts";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import "./approval.css";

export type Decision = "allowed" | "always" | "refused";

export interface ApprovalProps extends Omit<ComponentProps<"section">, "role"> {
  // What the agent wants to do, in one sentence.
  readonly request: string;
  // What one has to know to decide: to whom, how many, when.
  readonly facts?: readonly (readonly [name: string, value: ReactNode])[];
  // Below the facts, such as a command (`CodeCommand`) or the text of a mail.
  readonly children?: ReactNode;
  // Without it the part remembers the answer itself.
  readonly decision?: Decision;
  readonly onDecide?: (decision: Decision) => void;
  // Offers to stop asking about this kind of thing.
  readonly offersAlways?: boolean;
  // Beside the decision: who took it, and when.
  readonly decidedBy?: readonly ReactNode[];
  readonly allowLabel?: string;
  readonly alwaysLabel?: string;
  readonly refuseLabel?: string;
  readonly allowedText?: string;
  readonly alwaysText?: string;
  readonly refusedText?: string;
}

export function Approval({
  request,
  facts = [],
  children,
  decision,
  onDecide,
  offersAlways = false,
  decidedBy = [],
  allowLabel,
  alwaysLabel,
  refuseLabel,
  allowedText,
  alwaysText,
  refusedText,
  className,
  ...rest
}: ApprovalProps) {
  const text = useUiText(
    {
      ja: {
        asks: "確認してください",
        allow: "許可",
        always: "今後も許可",
        refuse: "許可しない",
        allowed: "許可しました",
        alwaysAllowed: "今後も許可します",
        refused: "許可しませんでした",
      },
      zh: {
        asks: "请确认",
        allow: "允许",
        always: "始终允许",
        refuse: "不允许",
        allowed: "已允许",
        alwaysAllowed: "已允许，今后不再询问",
        refused: "未允许",
      },
      "zh-Hant": {
        asks: "請確認",
        allow: "允許",
        always: "一律允許",
        refuse: "不允許",
        allowed: "已允許",
        alwaysAllowed: "已允許，今後不再詢問",
        refused: "未允許",
      },
      ko: {
        asks: "확인해 주세요",
        allow: "허용",
        always: "항상 허용",
        refuse: "허용 안 함",
        allowed: "허용했습니다",
        alwaysAllowed: "앞으로도 허용합니다",
        refused: "허용하지 않았습니다",
      },
      en: {
        asks: "Your approval is needed",
        allow: "Allow",
        always: "Always allow",
        refuse: "Don’t allow",
        allowed: "Allowed",
        alwaysAllowed: "Allowed from now on",
        refused: "Not allowed",
      },
    },
    {
      allow: allowLabel,
      always: alwaysLabel,
      refuse: refuseLabel,
      allowed: allowedText,
      alwaysAllowed: alwaysText,
      refused: refusedText,
    },
  );
  const [own, setOwn] = useState<Decision>();
  const decided = decision ?? own;
  // An answer from before needs no room for buttons and is not drawn anew.
  const [first] = useState(decided);
  const requestId = useId();
  const result = useRef<HTMLParagraphElement>(null);
  const pressed = useRef(false);

  const { region, announce } = useAnnouncement();
  const waits = decided === undefined;
  useEffect(() => {
    if (waits) announce(`${text.asks} ${request}`);
  }, [waits, announce, text.asks, request]);
  // The buttons are gone with the answer; the focus goes on to what was decided, which is read out by that.
  useEffect(() => {
    if (decided === undefined || !pressed.current) return;
    pressed.current = false;
    result.current?.focus();
  }, [decided]);

  const decide = (next: Decision) => () => {
    pressed.current = true;
    setOwn(next);
    onDecide?.(next);
  };
  const outcome =
    decided === undefined
      ? undefined
      : {
          allowed: text.allowed,
          always: text.alwaysAllowed,
          refused: text.refused,
        }[decided];
  return (
    <section
      aria-labelledby={requestId}
      {...rest}
      className={classes("ui-approval", className)}
      data-decision={decided}
    >
      <p id={requestId} className="ui-approval__request">
        {request}
      </p>
      {facts.length > 0 && (
        <dl className="ui-approval__facts">
          {facts.map(([name, value]) => (
            <div key={name} className="ui-approval__fact">
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {children}
      <div className="ui-approval__foot">
        {first === undefined && (
          <div
            className="ui-approval__buttons"
            inert={!waits}
            data-shown={waits || undefined}
          >
            <Button tone="quiet" onClick={decide("refused")}>
              {text.refuse}
            </Button>
            {offersAlways && (
              <Button tone="quiet" onClick={decide("always")}>
                {text.always}
              </Button>
            )}
            <Button tone="primary" onClick={decide("allowed")}>
              {text.allow}
            </Button>
          </div>
        )}
        {decided !== undefined && (
          <p ref={result} tabIndex={-1} className="ui-approval__result">
            {decided === "refused" ? (
              <Icon icon={Ban} />
            ) : (
              <DrawnCheck
                size={16}
                className={classes(first !== undefined && "ui-approval__still")}
              />
            )}
            <Facts items={[outcome, ...decidedBy]} />
          </p>
        )}
      </div>
      {region}
    </section>
  );
}
