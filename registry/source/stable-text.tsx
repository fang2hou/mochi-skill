interface StableTextProps {
  readonly current: string;
  readonly variants: readonly string[];
}

export function StableText({ current, variants }: StableTextProps) {
  const all = variants.includes(current) ? variants : [...variants, current];
  return (
    <span className="stable-text">
      {all.map((text) => (
        <span
          key={text}
          className="stable-text__item"
          data-current={text === current || undefined}
          aria-hidden={text === current ? undefined : true}
        >
          {text}
        </span>
      ))}
    </span>
  );
}
