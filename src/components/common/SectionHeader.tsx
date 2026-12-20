import React from 'react';
import { Badge } from './Badge';

interface SectionHeaderProps {
  badgeText: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  badgeVariant?: 'emerald' | 'crimson';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badgeText,
  title,
  subtitle,
  centered = true,
  badgeVariant = 'emerald',
}) => {
  return (
    <div className={`mb-14 ${centered ? 'text-center max-w-3xl mx-auto' : ''}`}>
      <div className={`${centered ? 'flex justify-center' : ''} mb-4`}>
        <Badge variant={badgeVariant}>
          <span className={`w-1.5 h-1.5 rounded-full ${badgeVariant === 'crimson' ? 'bg-red-500' : 'bg-emerald-500'}`} />
          {badgeText}
        </Badge>
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-tight text-slate-900 dark:text-white mb-4 font-display leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
};
