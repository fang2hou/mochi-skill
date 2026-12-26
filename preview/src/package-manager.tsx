import { useSyncExternalStore } from "react";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import type { SegmentedSize } from "../../registry/ui/segmented";
import {
  type PackageManager,
  packageManagers,
} from "../../tooling/package-managers";
import { useTexts } from "./language";
import { managerMarks } from "./package-marks";
import { frameTexts } from "./texts";

const storageKey = "preview-package-manager";

const known = (value: string | null): PackageManager =>
  packageManagers.find((manager) => manager === value) ?? "npm";

function remembered(): PackageManager {
  try {
    return known(localStorage.getItem(storageKey));
  } catch {
    return "npm";
  }
}

let current = remembered();
const listeners = new Set<() => void>();

function take(manager: PackageManager) {
  if (manager === current) return;
  current = manager;
  for (const listener of listeners) listener();
}

function choose(manager: PackageManager) {
  take(manager);
  try {
    localStorage.setItem(storageKey, manager);
  } catch {
    // Without storage the choice lasts as long as the page.
  }
}

// Another tab has chosen, or cleared the storage, which has no key.
addEventListener("storage", ({ key, newValue }) => {
  if (key === storageKey || key === null) take(known(newValue));
});

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const usePackageManager = (): PackageManager =>
  useSyncExternalStore(subscribe, () => current);

const options = packageManagers.map((manager) => ({
  value: manager,
  label: manager,
  icon: managerMarks[manager],
}));

export function PackageManagerControl({
  size,
}: {
  readonly size?: SegmentedSize;
}) {
  const t = useTexts(frameTexts);
  return (
    <SegmentedControl
      label={t.packageManager}
      options={options}
      value={usePackageManager()}
      onValueChange={choose}
      size={size}
    />
  );
}
