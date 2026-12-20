import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'emerald' | 'crimson' | 'dark' | 'outline';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'emerald',
  className = '',
  icon,
}) => {
  const baseStyle =
    'inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wide rounded-full transition-all duration-300';

  const variants = {
    emerald:
      'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 shadow-sm',
    crimson:
      'bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/25 shadow-sm',
    dark:
      'bg-slate-900 text-slate-100 border border-slate-700 shadow-sm',
    outline:
      'bg-transparent text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-emerald-500/50',
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {icon && <span className="w-3.5 h-3.5 flex items-center justify-center">{icon}</span>}
      {children}
    </span>
  );
};
