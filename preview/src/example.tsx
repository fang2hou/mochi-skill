import { Link } from "lucide-react";
import { animate, type AnimationPlaybackControls } from "motion/react";
import {
  Children,
  type ComponentType,
  createContext,
  type CSSProperties,
  isValidElement,
  type ReactElement,
  type ReactNode,
  use,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { Button } from "../../registry/ui/button";
import { CopyButton } from "../../registry/ui/copy-button";
import { Icon } from "../../registry/ui/icon";
import { NothingOpens } from "../../registry/ui/portal-host";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { StableText } from "../../registry/ui/stable-text";
import { installCommand } from "../../tooling/brand";
import { packageCommand } from "../../tooling/package-managers";
import { painted } from "./code-block";
import { DemoCompare } from "./compare";
import { Code } from "./demo";
import { demos } from "virtual:preview-index";
import { useLanguage, useTexts, type Texts } from "./language";
import { usePackageManager } from "./package-manager";
import { useRoute } from "./route";
import { frameTexts } from "./texts";
import "./example.css";

const Alone = createContext(false);

// Where a page is only a small picture of itself, its examples stand there without frame, name or code, and nothing
// they open leaves the picture.
export function ExamplesAlone({ children }: { readonly children: ReactNode }) {
  return (
    <Alone value>
      <NothingOpens>{children}</NothingOpens>
    </Alone>
  );
}

// Rows without the imports. What folds hides six rows at the least, or the press would not be worth it.
const wholeUpTo = 16;
const rowsAtFirst = 9;
const unfolding = { duration: 0.24, ease: [0.65, 0, 0.35, 1] } as const;

const importsOf = (code: string) =>
  /^(?:import [^;]*;\n+)*/.exec(code)?.[0] ?? "";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function scrollTo(section: Element, glides: boolean) {
  section.scrollIntoView({
    block: "start",
    behavior: glides && !reduced() ? "smooth" : "instant",
  });
}

interface CodeProps {
  readonly code: string;
  readonly fileName: string;
}

function ExampleCode({ code, fileName }: CodeProps) {
  const t = useTexts(frameTexts);
  const id = useId();
  const part = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const lines = useRef<HTMLPreElement>(null);
  const running = useRef<AnimationPlaybackControls>(undefined);
  const rows = code.split("\n").length;
  const rowsOfImports = importsOf(code).split("\n").length - 1;
  const long = rows - rowsOfImports > wholeUpTo;
  useEffect(() => () => running.current?.stop(), []);
  const toggle = () => {
    const box = part.current;
    const text = lines.current;
    const page = box?.parentElement?.closest(".ui-scroll-area__viewport");
    const section = box?.closest("[data-example]");
    if (!box || !text || !page || !section) return;
    const from = Number(getComputedStyle(box).getPropertyValue("--unfolded"));
    const to = open ? 0 : 1;
    setOpen(!open);
    running.current?.stop();
    const heightOfImports = rowsOfImports * (text.offsetHeight / rows);
    const firstRow = () => text.getBoundingClientRect().top + heightOfImports;
    // Closed from far below, the reader would be left somewhere on the page.
    const isLeftBehind = open && firstRow() < page.getBoundingClientRect().top;
    const unfold = (share: number) => {
      const before = firstRow();
      box.style.setProperty("--unfolded", String(share));
      // The imports open upwards: the rows in view stay where they are on the screen.
      if (!isLeftBehind) page.scrollTop += firstRow() - before;
    };
    if (reduced()) unfold(to);
    else
      running.current = animate(from, to, { ...unfolding, onUpdate: unfold });
    if (isLeftBehind) scrollTo(section, true);
  };
  return (
    <div
      ref={part}
      className="pv-example__code"
      data-long={long || undefined}
      data-open={open || undefined}
      style={
        {
          "--rows": rows,
          "--rows-of-imports": rowsOfImports,
          "--rows-at-first": rowsAtFirst,
        } as CSSProperties
      }
    >
      <div className="pv-example__bar">
        <code className="ui-chrome">{fileName}</code>
        <CopyButton text={code} labelled />
      </div>
      <ScrollArea horizontal id={id} className="pv-example__lines">
        <pre ref={lines} translate="no">
          <code>{painted(code)}</code>
        </pre>
      </ScrollArea>
      {long && (
        <div className="pv-example__more">
          <Button
            tone="surface"
            size="compact"
            aria-expanded={open}
            aria-controls={id}
            onClick={toggle}
          >
            <StableText
              current={open ? t.foldCode : t.wholeCode(rows)}
              variants={[t.foldCode, t.wholeCode(rows)]}
              align="center"
            />
          </Button>
        </div>
      )}
    </div>
  );
}

interface NeedsProps {
  readonly parts: readonly string[];
  readonly packages: readonly string[];
}

// The parts and npm packages the install command of the page does not bring.
function Needs({ parts, packages }: NeedsProps) {
  const t = useTexts(frameTexts);
  const manager = usePackageManager();
  const commands = [
    ...(parts.length > 0 ? [installCommand(manager, ...parts)] : []),
    ...(packages.length > 0 ? [packageCommand(manager, ...packages)] : []),
  ];
  return (
    <div className="pv-example__needs">
      <span className="ui-chrome">{t.alsoNeeds}</span>
      <ul>
        {parts.map((part) => (
          <li key={part}>
            {demos.some(({ name }) => name === part) ? (
              <a href={`#/${part}`} className="ui-touch">
                <Code>{part}</Code>
              </a>
            ) : (
              <Code>{part}</Code>
            )}
          </li>
        ))}
        {packages.map((name) => (
          <li key={name}>
            <Code>{name}</Code>
          </li>
        ))}
      </ul>
      <CopyButton text={commands.join("\n")} label={t.copyInstall} />
    </div>
  );
}

interface SectionProps {
  readonly id: string;
  readonly title: string;
  // One sentence, only where the example does not say it itself.
  readonly note?: string;
  readonly children: ReactNode;
}

function Section({ id, title, note, children }: SectionProps) {
  const [part] = useRoute().split("/");
  return (
    <section className="pv-example" data-example={id}>
      <header className="pv-example__head">
        <h2 className="pv-example__title ui-chrome">
          <a href={`#/${part}/${id}`} className="ui-touch">
            {title}
            <Icon icon={Link} size={16} />
          </a>
        </h2>
        {note === undefined ? null : <p>{note}</p>}
      </header>
      {children}
    </section>
  );
}

interface ExampleProps {
  readonly title: string;
  readonly note?: string;
  // A function of the same file. The build takes its source for the code, so it has to stand on its own.
  readonly of: ComponentType;
  // The desk is for what is a white surface itself, such as a card.
  readonly ground?: "surface" | "desk";
  // Without room around it, for what fills a window.
  readonly flush?: boolean;
  // The build fills in these three.
  readonly id?: string;
  readonly code?: Texts<string>;
  readonly needs?: NeedsProps;
}

export function Example({
  title,
  note,
  of: Shown,
  ground = "surface",
  flush = false,
  id = "",
  code,
  needs,
}: ExampleProps) {
  const language = useLanguage();
  const stage = (
    <div
      className="pv-example__stage"
      data-ground={ground}
      data-flush={flush || undefined}
    >
      <Shown />
    </div>
  );
  if (use(Alone)) return stage;
  return (
    <Section id={id} title={title} note={note}>
      <div className="pv-example__frame ui-lined">
        {stage}
        {code && (
          <ExampleCode code={code[language]} fileName={`src/${id}.tsx`} />
        )}
        {needs && needs.parts.length + needs.packages.length > 0 && (
          <Needs {...needs} />
        )}
      </div>
    </Section>
  );
}

interface AdviceProps {
  readonly title: string;
  readonly note?: string;
  readonly id?: string;
  // Pairs of `DemoDo` and `DemoDont`.
  readonly children: ReactNode;
}

const adviceId = "advice";

// What to do and what not to do, at the end of a page.
export function Advice({ title, note, id = adviceId, children }: AdviceProps) {
  if (use(Alone)) return null;
  return (
    <Section id={id} title={title} note={note}>
      <DemoCompare>{children}</DemoCompare>
    </Section>
  );
}

interface VariantsProps {
  // The prop by which the samples differ; its value names each of them.
  readonly by: string;
  // For what is as wide as a field.
  readonly wide?: boolean;
  readonly children: ReactNode;
}

// Samples side by side, each with its name. In the code they stand in a plain row.
export function Variants({ by, wide = false, children }: VariantsProps) {
  return (
    <div className="pv-variants" data-wide={wide || undefined}>
      {Children.map(children, (child) => {
        const value = isValidElement<Readonly<Record<string, unknown>>>(child)
          ? child.props[by]
          : undefined;
        if (
          typeof value !== "string" &&
          typeof value !== "number" &&
          value !== null
        )
          throw new Error(`Every one of the variants needs its \`${by}\``);
        return (
          <div className="pv-variant">
            <div className="pv-variant__sample">{child}</div>
            <code className="ui-chrome">{String(value)}</code>
          </div>
        );
      })}
    </div>
  );
}

interface Place {
  readonly id: string;
  readonly title: string;
}

const placesOf = (children: ReactNode): readonly Place[] =>
  Children.toArray(children)
    .filter((child): child is ReactElement<ExampleProps | AdviceProps> =>
      isValidElement(child),
    )
    .map(({ props }) => ({ id: props.id ?? adviceId, title: props.title }));

// The example whose beginning has passed the upper third of the page last. The ones at the end never get that far:
// there it is the one that was asked for, or else the last.
function usePlaceRead(
  page: React.RefObject<HTMLElement | null>,
  asked: string | undefined,
) {
  const [passed, setPassed] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const sections = [
      ...(page.current?.querySelectorAll("[data-example]") ?? []),
    ];
    const above = new Set<Element>();
    const beginnings = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          if (isIntersecting) above.add(target);
          else above.delete(target);
        setPassed(
          Math.max(
            0,
            sections.findLastIndex((each) => above.has(each)),
          ),
        );
      },
      // All that begins above the line counts, however far up.
      { rootMargin: "1000000px 0px -66% 0px" },
    );
    for (const section of sections) beginnings.observe(section);
    const end = new IntersectionObserver(([entry]) =>
      setAtEnd(entry?.isIntersecting ?? false),
    );
    const last = page.current?.querySelector(".pv-examples__end");
    if (last) end.observe(last);
    return () => {
      beginnings.disconnect();
      end.disconnect();
    };
  }, [page]);
  return (places: readonly Place[]): string | undefined => {
    if (!atEnd) return places[passed]?.id;
    const wanted = places.findIndex(({ id }) => id === asked);
    return places[wanted > passed ? wanted : places.length - 1]?.id;
  };
}

function Places({ places, current }: PlacesProps) {
  const t = useTexts(frameTexts);
  const [part] = useRoute().split("/");
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>("[aria-current]");
    const lane = link?.closest(".ui-scroll-area__lane");
    if (!link || !lane) return;
    const { left, width } = link.getBoundingClientRect();
    const room = lane.getBoundingClientRect();
    lane.scrollBy({
      left: left + width / 2 - room.left - room.width / 2,
      behavior: reduced() ? "instant" : "smooth",
    });
  }, [current]);
  return (
    <nav className="pv-places ui-chrome" aria-label={t.onThisPage}>
      <span className="ui-label pv-places__label" aria-hidden>
        {t.onThisPage}
      </span>
      <ScrollArea horizontal className="pv-places__scroll">
        <ul ref={list}>
          {places.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#/${part}/${id}`}
                aria-current={id === current ? "location" : undefined}
                className="ui-hover-fade ui-touch"
              >
                <span className="ui-bold-room" data-text={title}>
                  {title}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </nav>
  );
}

interface PlacesProps {
  readonly places: readonly Place[];
  readonly current: string | undefined;
}

// The page of a part: its examples one under the other, and their names to jump to.
export function Examples({ children }: { readonly children: ReactNode }) {
  const alone = use(Alone);
  return alone ? children : <ExamplesPage>{children}</ExamplesPage>;
}

function ExamplesPage({ children }: { readonly children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  const arrived = useRef(false);
  const [, asked] = useRoute().split("/");
  const readIn = usePlaceRead(page, asked);
  const places = placesOf(children);

  const goTo = (id: string | undefined, glides: boolean) => {
    const section = [
      ...(page.current?.querySelectorAll<HTMLElement>("[data-example]") ?? []),
    ].find((each) => each.dataset["example"] === id);
    if (section !== undefined) scrollTo(section, glides);
  };
  useEffect(() => {
    goTo(asked, arrived.current);
    arrived.current = true;
  }, [asked]);

  return (
    <div
      ref={page}
      className="pv-examples"
      onClick={(event) => {
        const link =
          event.target instanceof Element
            ? event.target.closest("a[href^='#/']")
            : null;
        // The address does not change when its own link is pressed again.
        if (link?.getAttribute("href") === location.hash)
          goTo(location.hash.split("/")[2], true);
      }}
    >
      {places.length > 1 && <Places places={places} current={readIn(places)} />}
      <div className="pv-examples__list">
        {children}
        <div className="pv-examples__end" aria-hidden />
      </div>
    </div>
  );
}
