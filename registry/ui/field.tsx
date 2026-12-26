"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useState,
} from "react";
import { classes } from "./part";
import "./field.css";

type Styled<Props> = Omit<Props, "className"> & { readonly className?: string };

export type FieldProps = Styled<ComponentProps<typeof BaseField.Root>>;

export function Field({ className, ...rest }: FieldProps) {
  return (
    <BaseField.Root className={classes("ui-field", className)} {...rest} />
  );
}

export interface FieldLabelProps extends Styled<
  ComponentProps<typeof BaseField.Label>
> {
  // Stands after the label: 任意, a badge, a count.
  readonly note?: ReactNode;
}

export function FieldLabel({
  note,
  className,
  children,
  ...rest
}: FieldLabelProps) {
  return (
    <BaseField.Label
      className={classes("ui-field__label", className)}
      {...rest}
    >
      {children}
      {note !== undefined && <span className="ui-field__note">{note}</span>}
    </BaseField.Label>
  );
}

export type FieldDescriptionProps = Styled<
  ComponentProps<typeof BaseField.Description>
>;

export function FieldDescription({
  className,
  ...rest
}: FieldDescriptionProps) {
  return (
    <BaseField.Description
      className={classes("ui-field__description", className)}
      {...rest}
    />
  );
}

export type FieldErrorProps = Styled<ComponentProps<typeof BaseField.Error>>;

export function FieldError({ className, ...rest }: FieldErrorProps) {
  return (
    <BaseField.Error
      className={classes("ui-field__error", className)}
      {...rest}
    />
  );
}

export interface FieldMessageProps {
  // What to know before typing. The error takes its place.
  readonly children?: ReactNode;
  // An error found outside the field; without it the field's own validation speaks.
  readonly error?: string;
  readonly className?: string;
  readonly style?: CSSProperties;
}

// The line under a field. It is there from the beginning, so an error comes and goes without moving what is below.
export function FieldMessage({
  children,
  error,
  className,
  style,
}: FieldMessageProps) {
  const [last, setLast] = useState(error);
  if (error !== undefined && error !== last) setLast(error);
  return (
    <div
      className={classes("ui-field__message", className)}
      style={style}
      aria-live="polite"
    >
      {children !== undefined && (
        <FieldDescription>{children}</FieldDescription>
      )}
      {error === undefined ? (
        <FieldError />
      ) : (
        <FieldError match>{error}</FieldError>
      )}
      {error === undefined && last !== undefined && (
        <div
          className="ui-field__error ui-field__error--leaving"
          aria-hidden
          onAnimationEnd={() => setLast(undefined)}
        >
          {last}
        </div>
      )}
    </div>
  );
}

export type FieldsetProps = Styled<ComponentProps<typeof BaseFieldset.Root>>;

export function Fieldset({ className, ...rest }: FieldsetProps) {
  return (
    <BaseFieldset.Root
      className={classes("ui-fieldset", className)}
      {...rest}
    />
  );
}

export type FieldsetLegendProps = Styled<
  ComponentProps<typeof BaseFieldset.Legend>
>;

export function FieldsetLegend({ className, ...rest }: FieldsetLegendProps) {
  return (
    <BaseFieldset.Legend
      className={classes("ui-fieldset__legend ui-chrome", className)}
      {...rest}
    />
  );
}
