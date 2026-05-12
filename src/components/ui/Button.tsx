import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'aurora';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em] transition-all duration-300',
          // Sizes
          size === 'sm' && 'h-9 px-4',
          size === 'md' && 'h-11 px-6',
          size === 'lg' && 'h-14 px-10 text-sm',
          // Variants
          variant === 'primary' &&
            'bg-electric text-white hover:bg-plasma hover:shadow-[0_0_30px_rgba(108,59,255,0.4)] active:scale-[0.97]',
          variant === 'ghost' &&
            'border border-electric/50 text-chrome hover:border-electric hover:bg-electric/10 active:scale-[0.97]',
          variant === 'aurora' &&
            'bg-grad-aurora text-white hover:shadow-[0_0_30px_rgba(255,0,110,0.3)] active:scale-[0.97]',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
