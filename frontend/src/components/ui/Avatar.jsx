import React from 'react';
import { cn } from '../../utils/cn';

export function Avatar({ name, isAi = false, isAdmin = false, className }) {
  const getInitials = (n) => {
    if (!n) return 'U';
    const parts = n.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return n.slice(0, 2).toUpperCase();
  };

  if (isAdmin) {
    return (
      <div className={cn('flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-white font-bold text-[10px] shadow-sm ring-2 ring-slate-200', className)}>
        ADMIN
      </div>
    );
  }

  if (isAi) {
    return (
      <div className={cn('flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-white font-bold text-xs shadow-sm ring-2 ring-teal-100', className)}>
        AI
      </div>
    );
  }

  return (
    <div className={cn('flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-300', className)}>
      {getInitials(name)}
    </div>
  );
}
