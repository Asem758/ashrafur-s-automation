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
    <div className={`mb-12 ${centered ? 'text-center max-w-3xl mx-auto' : ''}`}>
      <div className={`${centered ? 'flex justify-center' : ''} mb-3`}>
        <Badge variant={badgeVariant}>{badgeText}</Badge>
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4 font-display">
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
