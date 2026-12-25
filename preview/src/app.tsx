import { useEffect, useState } from "react";
import { demos, groups } from "./demos";

const nameFromHash = () => decodeURIComponent(location.hash.slice(1));

function useHashName() {
  const [name, setName] = useState(nameFromHash);
  useEffect(() => {
    const update = () => setName(nameFromHash());
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  return name;
}

export function App() {
  const name = useHashName();
  const [filter, setFilter] = useState("");
  const current = demos.find((demo) => demo.name === name) ?? demos[0];
  const needle = filter.trim().toLowerCase();
  const shown = demos.filter(
    (demo) =>
      demo.name.includes(needle) || demo.title.toLowerCase().includes(needle),
  );

  return (
    <div className="pv-frame">
      <nav className="pv-nav" aria-label="组件">
        <strong className="pv-nav__brand">ui-kit</strong>
        <input
          className="pv-nav__filter"
          type="search"
          placeholder="筛选组件"
          aria-label="筛选组件"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        />
        <div className="pv-nav__list">
          {groups.map((group) => {
            const items = shown.filter((demo) => demo.group === group);
            if (items.length === 0) return null;
            return (
              <section key={group} className="pv-nav__group">
                <h2 className="pv-nav__heading">{group}</h2>
                {items.map((demo) => (
                  <a
                    key={demo.name}
                    className="pv-nav__item"
                    href={`#${demo.name}`}
                    aria-current={demo === current ? "page" : undefined}
                  >
                    <span>{demo.title}</span>
                    <code>{demo.name}</code>
                  </a>
                ))}
              </section>
            );
          })}
        </div>
      </nav>
      <main className="pv-main">
        {current === undefined ? (
          <p className="pv-empty">preview/demos 里还没有演示。</p>
        ) : (
          <article key={current.name} className="pv-page">
            <header className="pv-page__head">
              <h1 className="pv-page__title">{current.title}</h1>
              <code className="pv-page__name">{current.name}</code>
            </header>
            <current.Component />
          </article>
        )}
      </main>
    </div>
  );
}
