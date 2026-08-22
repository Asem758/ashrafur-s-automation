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
    'inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300';

  const variants = {
    emerald:
      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shadow-sm hover:border-emerald-500/40',
    crimson:
      'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 shadow-sm hover:border-red-500/40',
    dark:
      'bg-slate-800 text-slate-200 border border-slate-700 shadow-sm',
    outline:
      'bg-transparent text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-emerald-500/50',
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {icon && <span className="w-3.5 h-3.5">{icon}</span>}
      {children}
    </span>
  );
};
