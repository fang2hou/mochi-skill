import { startTransition, useEffect, useState } from "react";
import { afterPaint } from "./loading";

const routeOf = () => decodeURIComponent(location.hash.replace(/^#\/?/, ""));

function useHash(onChange: () => void) {
  useEffect(() => {
    addEventListener("hashchange", onChange);
    return () => removeEventListener("hashchange", onChange);
  }, [onChange]);
}

// Where the address points. For what is pressed to get there, which answers at once.
export function useRoute(): string {
  const [route, setRoute] = useState(routeOf);
  const [update] = useState(() => () => setRoute(routeOf()));
  useHash(update);
  return route;
}

// The page itself is large and follows once the pressed control is painted; another press interrupts it.
export function useShownRoute(): string {
  const [route, setRoute] = useState(routeOf);
  const [update] = useState(
    () => () => afterPaint(() => startTransition(() => setRoute(routeOf()))),
  );
  useHash(update);
  return route;
}
