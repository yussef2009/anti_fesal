import * as React from 'react';
import {
  Tabs as AnimateTabs,
  TabsList as AnimateTabsList,
  TabsTrigger as AnimateTabsTrigger,
  TabsHighlight,
  TabsHighlightItem,
  TabsContents,
  TabsContent as AnimateTabsContent,
} from '@animate-ui/react/primitives/tabs';
import { cn } from '@/lib/utils';

export const Tabs = AnimateTabs;
export const TabsPanels = TabsContents;
export const TabsPanel = AnimateTabsContent;

export function TabsList({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AnimateTabsList>) {
  return (
    <TabsHighlight className="rounded-xl bg-surface shadow-sm border border-border-subtle">
      <AnimateTabsList
        className={cn(
          'inline-flex items-center gap-1 rounded-xl bg-subtle p-1 text-muted',
          className
        )}
        {...props}
      >
        {children}
      </AnimateTabsList>
    </TabsHighlight>
  );
}

export function TabsTrigger({
  className,
  value,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof AnimateTabsTrigger>) {
  return (
    <TabsHighlightItem value={value} className="rounded-lg">
      <AnimateTabsTrigger
        value={value}
        className={cn(
          'relative z-10 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer data-[state=active]:text-ink hover:text-ink',
          className
        )}
        {...props}
      >
        <span className="inline-flex items-center gap-1.5">{children}</span>
      </AnimateTabsTrigger>
    </TabsHighlightItem>
  );
}
