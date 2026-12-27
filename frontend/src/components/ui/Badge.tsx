import * as React from 'react';
import { cn } from '@/lib/utils';

export function GradeBadge({ grade, className }: { grade: string; className?: string }) {
  const g = (grade || 'B').toUpperCase();
  const styles =
    g === 'A'
      ? 'bg-[var(--grade-emerald-bg)] text-[var(--grade-emerald)]'
      : g === 'B'
      ? 'bg-[var(--grade-blue-bg)] text-[var(--grade-blue)]'
      : g === 'C'
      ? 'bg-[var(--grade-amber-bg)] text-[var(--grade-amber)]'
      : 'bg-crimson-light text-crimson';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold',
        styles,
        className
      )}
    >
      Grade {g}
    </span>
  );
}

export function StatusPill({
  status,
  className,
  children,
}: {
  status: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const s = (status || '').toUpperCase();
  const tone =
    s.includes('APPROVED') || s.includes('SETTLED') || s.includes('ACTIVE') || s.includes('AVAILABLE')
      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
      : s.includes('REJECT') || s.includes('SUSPENDED') || s.includes('BLOCKED')
      ? 'bg-red-500/15 text-red-600 dark:text-red-400'
      : 'bg-amber-500/15 text-amber-600 dark:text-amber-400';

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        tone,
        className
      )}
    >
      {children ?? status}
    </span>
  );
}
