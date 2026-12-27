import * as React from 'react';
import { Dialog as RadixDialog } from '@animate-ui/react/primitives/radix-ui';
import { X } from 'lucide-react';
import { transition } from '@animate-ui/react/utils/motion';
import { cn } from '@/lib/utils';

export const Sheet = RadixDialog.Root;
export const SheetTrigger = RadixDialog.Trigger;
export const SheetClose = RadixDialog.Close;

export function SheetContent({
  side = 'end',
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixDialog.Content> & {
  side?: 'end' | 'start' | 'bottom';
}) {
  const sideClasses =
    side === 'bottom'
      ? 'inset-x-0 bottom-0 max-h-[88dvh] rounded-t-2xl border-t'
      : side === 'start'
      ? 'inset-y-0 start-0 w-full max-w-md border-e'
      : 'inset-y-0 end-0 w-full max-w-md border-s';

  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]" />
      <RadixDialog.Content
        transition={transition.sheet}
        exitTransition={transition.dismiss}
        className={cn(
          'fixed z-50 overflow-y-auto border-border-subtle bg-surface p-5 text-ink shadow-2xl focus:outline-none',
          sideClasses,
          className
        )}
        {...props}
      >
        {children}
        <RadixDialog.Close
          className="absolute top-4 end-4 rounded-lg p-1.5 text-muted hover:bg-subtle hover:text-ink transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}
