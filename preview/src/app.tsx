import { LayoutGrid, Palette, Search, type LucideIcon } from "lucide-react";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { CopyCommand } from "./copy-command";
import { DemoBoundary } from "./demo-boundary";
import { demos, groups, itemCount, type Demo } from "./demos";
import { Overview } from "./overview";
import { ThemeSwitch } from "./theme-switch";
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

const matches = (demo: Demo, needle: string) =>
  demo.name.includes(needle) ||
  demo.title.toLowerCase().includes(needle) ||
  demo.group.includes(needle);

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
      className="pv-nav__item"
      href={href}
      aria-current={current ? "page" : undefined}
    >
      {icon === undefined ? null : <Icon icon={icon} size={16} />}
      <span className="pv-nav__title">{children}</span>
      {name === undefined ? null : <code>{name}</code>}
    </a>
  );
}

interface TopBarProps {
  readonly title: string;
  readonly note: string;
  readonly name?: string;
  readonly item: string;
}

function TopBar({ title, note, name, item }: TopBarProps) {
  return (
    <header className="pv-top">
      <div className="pv-top__text">
        <h1 className="pv-top__title">{title}</h1>
        {name === undefined ? null : (
          <code className="pv-top__name">{name}</code>
        )}
        <span className="pv-top__note">{note}</span>
      </div>
      <CopyCommand item={item} />
    </header>
  );
}

function DemoFacts({ demo }: { readonly demo: Demo }) {
  const item = demo.item;
  if (item === undefined) return null;
  const others = item.items.filter((each) => each !== "theme");
  return (
    <dl className="pv-facts">
      <div>
        <dt>文件</dt>
        <dd>
          {item.files.map((file) => (
            <code key={file}>{file}</code>
          ))}
        </dd>
      </div>
      {item.packages.length === 0 ? null : (
        <div>
          <dt>npm 依赖</dt>
          <dd>
            {item.packages.map((each) => (
              <code key={each}>{each}</code>
            ))}
          </dd>
        </div>
      )}
      {others.length === 0 ? null : (
        <div>
          <dt>一并安装</dt>
          <dd>
            {others.map((each) =>
              demos.some((other) => other.name === each) ? (
                <a key={each} href={`#/${each}`}>
                  <code>{each}</code>
                </a>
              ) : (
                <code key={each}>{each}</code>
              ),
            )}
          </dd>
        </div>
      )}
    </dl>
  );
}

export function App() {
  const route = useRoute();
  const [filter, setFilter] = useState("");
  const filterField = useRef<HTMLInputElement>(null);
  const needle = filter.trim().toLowerCase();
  const shown = demos.filter((demo) => matches(demo, needle));
  const current = demos.find((demo) => demo.name === route);
  const onTokens = route === "tokens";

  useEffect(() => {
    const focusFilter = (event: KeyboardEvent) => {
      const typing =
        event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, select, [contenteditable]") !==
          null;
      if (event.key !== "/" || typing || event.isComposing) return;
      event.preventDefault();
      filterField.current?.focus();
    };
    addEventListener("keydown", focusFilter);
    return () => removeEventListener("keydown", focusFilter);
  }, []);

  return (
    <div className="pv-frame">
      <nav className="pv-nav" aria-label="组件导航">
        <a className="pv-brand" href="#/">
          <span className="pv-brand__mark" aria-hidden />
          <span className="pv-brand__name">ui-kit</span>
          <span className="pv-brand__count">{demos.length} 个组件</span>
        </a>
        <label className="pv-filter">
          <Icon icon={Search} size={16} />
          <input
            ref={filterField}
            type="text"
            placeholder="筛选组件"
            aria-label="筛选组件"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return;
              if (event.key === "Escape") setFilter("");
              const first = shown[0];
              if (event.key === "Enter" && first !== undefined)
                location.hash = `#/${first.name}`;
            }}
          />
          <kbd aria-hidden>/</kbd>
        </label>
        <ScrollArea className="pv-nav__scroll">
          <div className="pv-nav__list">
            <div className="pv-nav__group">
              <NavLink
                href="#/"
                icon={LayoutGrid}
                current={current === undefined && !onTokens}
              >
                总览
              </NavLink>
              <NavLink href="#/tokens" icon={Palette} current={onTokens}>
                设计令牌
              </NavLink>
            </div>
            {groups.map((group) => {
              const members = shown.filter((demo) => demo.group === group);
              if (members.length === 0) return null;
              return (
                <section key={group} className="pv-nav__group">
                  <h2 className="pv-nav__heading">
                    {group}
                    <span>{members.length}</span>
                  </h2>
                  {members.map((demo) => (
                    <NavLink
                      key={demo.name}
                      href={`#/${demo.name}`}
                      current={demo === current}
                      name={demo.name}
                    >
                      {demo.title}
                    </NavLink>
                  ))}
                </section>
              );
            })}
            {shown.length === 0 ? (
              <p className="pv-nav__none">没有匹配“{filter.trim()}”的组件</p>
            ) : null}
          </div>
        </ScrollArea>
        <ThemeSwitch />
      </nav>
      {current !== undefined ? (
        <ScrollArea
          key={current.name}
          className="pv-main"
          header={
            <TopBar
              title={current.title}
              name={current.name}
              note={current.group}
              item={current.name}
            />
          }
        >
          <article className="pv-page">
            <DemoFacts demo={current} />
            <DemoBoundary name={current.name}>
              <Suspense fallback={null}>
                <current.Component />
              </Suspense>
            </DemoBoundary>
          </article>
        </ScrollArea>
      ) : onTokens ? (
        <ScrollArea
          key="tokens"
          className="pv-main"
          header={
            <TopBar
              title="设计令牌"
              note="颜色、字号、间距、圆角与动效，全部来自 tokens.css"
              item="theme"
            />
          }
        >
          <TokensPage />
        </ScrollArea>
      ) : (
        <ScrollArea
          key="overview"
          className="pv-main"
          header={
            <TopBar
              title="总览"
              note={`${demos.length} 个组件，${itemCount} 个可安装条目`}
              item="all"
            />
          }
        >
          <Overview demos={shown} />
        </ScrollArea>
      )}
    </div>
  );
}
