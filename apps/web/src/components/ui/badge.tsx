import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type BadgeProps = ComponentProps<'span'> & { tone?: 'neutral' | 'accent' | 'quiet' };

export function Badge({ className, tone = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none',
        tone === 'neutral' && 'border-border bg-secondary text-muted-foreground',
        tone === 'accent' && 'border-primary/20 bg-primary/10 text-primary-foreground',
        tone === 'quiet' && 'border-transparent bg-transparent text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}
