import "./typed-text.css";

// Words in a field with the caret behind them. No scene takes the focus, so the browser draws none.
export function TypedText({ text }: { readonly text: string }) {
  return (
    <span className="ui-field-box__control pv-typed">
      {text}
      <i className="pv-typed__caret" />
    </span>
  );
}
