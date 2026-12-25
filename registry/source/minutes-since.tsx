import { formatMinutes } from "./time-format.ts";
import { useNow } from "./use-now.ts";

const minuteLabelRefreshMs = 15_000;

export function MinutesSince({ since }: { readonly since: number }) {
  const now = useNow(minuteLabelRefreshMs);
  return <>{formatMinutes(now - since)}</>;
}
