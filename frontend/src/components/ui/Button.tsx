import * as React from 'react';
import { Button as AnimateButton } from '@animate-ui/react/primitives/buttons/button';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-crimson text-white hover:bg-crimson-hover shadow-sm',
  secondary: 'bg-subtle text-ink hover:bg-border-subtle',
  outline: 'border border-border-strong bg-surface text-ink hover:bg-subtle',
  ghost: 'bg-transparent text-ink hover:bg-subtle',
  danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-11 px-5 text-base rounded-xl gap-2',
  icon: 'h-9 w-9 rounded-xl p-0 justify-center',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => {
    return (
      <AnimateButton
        ref={ref}
        type={type}
        tapScale={0.97}
        hoverScale={1}
        className={cn(
          'inline-flex items-center justify-center font-semibold transition-colors cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-crimson focus-visible:outline-offset-2',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...(props as Record<string, unknown>)}
      />
    );
  }
);
Button.displayName = 'Button';
