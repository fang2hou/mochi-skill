import { Suspense, useEffect, useRef, useState } from "react";
import { DemoBoundary } from "./demo-boundary";
import { groups, type Demo } from "./demos";

function Tile({ demo }: { readonly demo: Demo }) {
  const tile = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = tile.current;
    if (element === null) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "400px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={tile} className="pv-tile">
      <div className="pv-tile__stage" aria-hidden inert>
        <div className="pv-tile__zoom">
          {near ? (
            <DemoBoundary name={demo.name}>
              <Suspense fallback={null}>
                <demo.Component />
              </Suspense>
            </DemoBoundary>
          ) : null}
        </div>
      </div>
      <a className="pv-tile__link" href={`#/${demo.name}`}>
        <strong>{demo.title}</strong>
        <code>{demo.name}</code>
      </a>
    </div>
  );
}

export function Overview({ demos }: { readonly demos: readonly Demo[] }) {
  return (
    <div className="pv-overview">
      {groups.map((group) => {
        const members = demos.filter((demo) => demo.group === group);
        if (members.length === 0) return null;
        return (
          <section key={group} className="pv-overview__group">
            <h2 className="pv-overview__heading">
              {group}
              <span>{members.length}</span>
            </h2>
            <div className="pv-overview__grid">
              {members.map((demo) => (
                <Tile key={demo.name} demo={demo} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
