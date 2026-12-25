import {
  Blocks,
  Gauge,
  Palette,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SearchField } from "../../registry/ui/search-field";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { demos, findDemos, groupNames, groups, type Demo } from "./demos";
import {
  languageNames,
  languages,
  setLanguage,
  useLanguage,
  useTexts,
} from "./language";
import { Mark, Wordmark } from "./mark";
import { OpeningPage } from "./opening-page";
import { PartPage, type PartView } from "./part-page";
import { setSpeed, useSpeed } from "./speed";
import { frameTexts } from "./texts";
import { TokensPage } from "./tokens-page";

const routeOf = () => decodeURIComponent(location.hash.replace(/^#\/?/, ""));

function useRoute() {
  const [route, setRoute] = useState(routeOf);
  useEffect(() => {
    const update = () => setRoute(routeOf());
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  return route;
}

interface NavLinkProps {
  readonly href: string;
  readonly current: boolean;
  readonly icon?: LucideIcon;
  readonly name?: string;
  readonly children: ReactNode;
}

function NavLink({ href, current, icon, name, children }: NavLinkProps) {
  return (
    <a
      className="pv-nav__item ui-hover-fade"
      href={href}
      aria-current={current ? "page" : undefined}
    >
      {icon === undefined ? null : <Icon icon={icon} size={16} />}
      <span className="pv-nav__title">{children}</span>
      {name === undefined ? null : <code>{name}</code>}
    </a>
  );
}

// The ground of the current page slides along the list; it lies under every group, so it can cross from one to another.
function useNavThumb(route: string, shown: readonly Demo[]) {
  const thumb = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const ground = thumb.current;
    const list = ground?.parentElement;
    if (ground === null || list === null || list === undefined) return;
    const item = list.querySelector<HTMLElement>("[aria-current]");
    const wasHidden = ground.hidden;
    ground.hidden = item === null;
    if (item === null) return;
    ground.style.transitionDuration = wasHidden ? "0s" : "";
    ground.style.height = `${item.offsetHeight}px`;
    ground.style.translate = `0 ${item.offsetTop}px`;
    item.scrollIntoView({ block: "nearest" });
  }, [route, shown]);
  return thumb;
}

interface NavigationProps {
  readonly route: string;
  readonly current: Demo | undefined;
}

function Navigation({ route, current }: NavigationProps) {
  const t = useTexts(frameTexts);
  const language = useLanguage();
  const [word, setWord] = useState("");
  const field = useRef<HTMLDivElement>(null);
  const shown = findDemos(word);
  const searching = word.trim() !== "";
  const thumb = useNavThumb(route, shown);

  useEffect(() => {
    const focusField = (event: KeyboardEvent) => {
      const typing =
        event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, select, [contenteditable]") !==
          null;
      if (event.key !== "/" || typing || event.isComposing) return;
      event.preventDefault();
      field.current?.querySelector("input")?.focus();
    };
    addEventListener("keydown", focusField);
    return () => removeEventListener("keydown", focusField);
  }, []);

  const linkTo = (demo: Demo) => (
    <NavLink
      key={demo.name}
      href={`#/${demo.name}`}
      current={demo === current}
      name={demo.name}
    >
      {demo.title[language]}
    </NavLink>
  );

  return (
    <nav className="pv-nav" aria-label={t.navigation}>
      <div ref={field} className="pv-nav__search">
        <SearchField
          size="regular"
          label={t.search}
          value={word}
          onValueChange={setWord}
          onKeyDown={(event) => {
            const [first] = shown;
            if (
              event.key === "Enter" &&
              !event.nativeEvent.isComposing &&
              first !== undefined
            )
              location.hash = `#/${first.name}`;
          }}
        />
      </div>
      <ScrollArea className="pv-nav__scroll">
        <div className="pv-nav__list">
          <span ref={thumb} className="pv-nav__thumb" aria-hidden hidden />
          {searching ? (
            <div className="pv-nav__group">
              {shown.map(linkTo)}
              {shown.length === 0 ? (
                <p className="pv-nav__none">{t.nothingFound(word.trim())}</p>
              ) : null}
            </div>
          ) : (
            <>
              <div className="pv-nav__group">
                <NavLink
                  href="#/"
                  icon={Blocks}
                  current={current === undefined && route !== "tokens"}
                >
                  {t.overview}
                </NavLink>
                <NavLink
                  href="#/tokens"
                  icon={Palette}
                  current={route === "tokens"}
                >
                  {t.tokens}
                </NavLink>
              </div>
              {groups.map((group) => (
                <section key={group} className="pv-nav__group">
                  <h2 className="pv-nav__heading">
                    {groupNames[language][group]}
                  </h2>
                  {shown.filter((demo) => demo.group === group).map(linkTo)}
                </section>
              ))}
            </>
          )}
        </div>
      </ScrollArea>
    </nav>
  );
}

const speeds = [
  { value: "1", label: "1x" },
  { value: "0.25", label: "0.25x" },
] as const;

const languageOptions = languages.map((each) => ({
  value: each,
  label: languageNames[each],
}));

function Settings() {
  const t = useTexts(frameTexts);
  const language = useLanguage();
  const speed = useSpeed();
  return (
    <Popover>
      <PopoverTrigger
        render={
          <IconButton
            className="pv-head__settings"
            label={t.settings}
            tone="plain"
          >
            <Icon icon={SlidersHorizontal} size={20} />
          </IconButton>
        }
      />
      <PopoverContent padded align="end" className="pv-settings">
        <div className="pv-settings__row">
          <span className="ui-label">{t.language}</span>
          <SegmentedControl
            label={t.language}
            size="large"
            fill
            options={languageOptions}
            value={language}
            onValueChange={setLanguage}
          />
        </div>
        <div className="pv-settings__row">
          <span className="ui-label">{t.speed}</span>
          <SegmentedControl
            label={t.speed}
            size="large"
            fill
            options={speeds}
            value={speed}
            onValueChange={setSpeed}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

interface HeadProps {
  // The button that opens the navigation where the page is too narrow for it.
  readonly navigation?: ReactNode;
}

function Head({ navigation }: HeadProps) {
  const t = useTexts(frameTexts);
  const language = useLanguage();
  const speed = useSpeed();
  return (
    <header className="pv-head">
      <div className="pv-head__start">
        {navigation === undefined ? null : (
          <div className="pv-head__navigation">{navigation}</div>
        )}
        <a className="pv-brand" href="#/">
          <Mark size={28} />
          <Wordmark />
        </a>
      </div>
      <div className="pv-head__tools">
        <div className="pv-head__speed" title={t.speed}>
          <Icon icon={Gauge} size={16} />
          <SegmentedControl
            label={t.speed}
            size="compact"
            options={speeds}
            value={speed}
            onValueChange={setSpeed}
          />
        </div>
        <SegmentedControl
          label={t.language}
          size="compact"
          options={languageOptions}
          value={language}
          onValueChange={setLanguage}
        />
      </div>
      <Settings />
    </header>
  );
}

export function App() {
  const route = useRoute();
  const [name, view] = route.split("/");
  const current = demos.find((demo) => demo.name === name);
  const partView: PartView = view === "props" ? "props" : "samples";
  return (
    <div className="pv-frame">
      <Head />
      <Navigation route={name ?? ""} current={current} />
      <main className="pv-sheet">
        {current !== undefined ? (
          <PartPage key={current.name} demo={current} view={partView} />
        ) : name === "tokens" ? (
          <TokensPage />
        ) : (
          <OpeningPage />
        )}
      </main>
    </div>
  );
}
