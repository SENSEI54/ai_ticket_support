import React from 'react';
import { cn } from '../../utils/cn';

export function Badge({ className, variant = 'default', children, ...props }) {
  const variants = {
    default: 'bg-slate-100 text-slate-800 border-slate-200',
    open: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-semibold',
    resolved: 'bg-slate-100 text-slate-600 border-slate-300 font-medium',
    technical: 'bg-teal-50 text-teal-700 border-teal-200 font-medium',
    billing: 'bg-purple-50 text-purple-700 border-purple-200 font-medium',
    account: 'bg-amber-50 text-amber-700 border-amber-200 font-medium',
    general: 'bg-blue-50 text-blue-700 border-blue-200 font-medium'
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        variants[variant] || variants.default,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
