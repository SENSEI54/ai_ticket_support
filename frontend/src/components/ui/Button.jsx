import React from 'react';
import { cn } from '../../utils/cn';

export const Button = React.forwardRef(({
  className,
  variant = 'default',
  size = 'default',
  disabled,
  children,
  ...props
}, ref) => {
  const variants = {
    default: 'bg-teal-600 text-white hover:bg-teal-700 active:bg-teal-800 shadow-sm',
    outline: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm',
    ghost: 'hover:bg-slate-100 text-slate-700 hover:text-slate-900',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    danger: 'bg-rose-600 text-white hover:bg-rose-700'
  };

  const sizes = {
    default: 'h-9 px-4 py-2 text-sm font-medium',
    sm: 'h-8 px-3 text-xs font-medium',
    lg: 'h-11 px-6 text-base font-medium',
    icon: 'h-9 w-9 p-0 flex items-center justify-center'
  };

  return (
    <button
      ref={ref}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';
