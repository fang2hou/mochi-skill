import { RotateCw } from "lucide-react";
import { type ComponentType, useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { type LazyCode, lazyCode } from "../../registry/ui/lazy-code";
import { Notice } from "../../registry/ui/notice";
import { useTexts } from "./language";
import { frameTexts } from "./texts";

interface Module<Props> {
  readonly default: ComponentType<Props>;
}

const storageKey = "preview-loaded-anew";

// A publish replaces the files an open page still asks for. Each build loads the site anew once for a page, so a file
// that stays away makes no loop.
async function loadAnew(): Promise<boolean> {
  const place = `${import.meta.url} ${location.hash}`;
  try {
    if (sessionStorage.getItem(storageKey) === place) return false;
    const { ok } = await fetch(location.href, { cache: "reload" });
    if (!ok) return false;
    sessionStorage.setItem(storageKey, place);
  } catch {
    return false;
  }
  location.reload();
  return true;
}

function Unloaded() {
  const t = useTexts(frameTexts);
  const [stays, setStays] = useState(false);
  useEffect(() => {
    void loadAnew().then((leaves) => setStays(!leaves));
  }, []);
  return stays ? (
    <Notice
      tone="danger"
      title={t.unloaded}
      className="pv-unloaded"
      data-broken=""
      actions={
        <Button
          tone="ghost"
          size="compact"
          leading={<Icon icon={RotateCw} size={14} />}
          onClick={() => location.reload()}
        >
          {t.loadAnew}
        </Button>
      }
    >
      {t.unloadedNote}
    </Notice>
  ) : null;
}

export const pageCode = <Props = object,>(
  load: () => Promise<Module<Props>>,
): LazyCode<ComponentType<Props>> =>
  lazyCode(() =>
    load().then(
      (module) => module.default,
      (error: unknown) => {
        console.error(error);
        return Unloaded;
      },
    ),
  );
