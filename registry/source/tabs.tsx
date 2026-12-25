import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ReactElement, ReactNode } from "react";
import { SelectionThumb } from "./selection-thumb.tsx";

interface TabsProps<Value extends string> {
  readonly label: string;
  readonly tabs: readonly { readonly id: Value; readonly label: string }[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
  // The element that holds the tabs and the panel under them.
  readonly frame: ReactElement;
  readonly children: ReactNode;
}

export function Tabs<Value extends string>({
  label,
  tabs,
  value,
  onChange,
  frame,
  children,
}: TabsProps<Value>) {
  return (
    <BaseTabs.Root
      render={frame}
      value={value}
      onValueChange={(next: Value) => onChange(next)}
    >
      <BaseTabs.List className="segmented" aria-label={label} activateOnFocus>
        <SelectionThumb selected={value} />
        {tabs.map((tab) => (
          <BaseTabs.Tab
            key={tab.id}
            value={tab.id}
            data-selected={tab.id === value || undefined}
            className="segmented__item hover-fade"
          >
            {tab.label}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
      <BaseTabs.Panel key={value} value={value} className="tab-panel">
        {children}
      </BaseTabs.Panel>
    </BaseTabs.Root>
  );
}
