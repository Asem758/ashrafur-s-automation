import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { skillCategories } from '../../data/portfolioData';
import { Zap, Bot, Code, Briefcase, CheckCircle2 } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const categoryIcons = [Zap, Bot, Code, Briefcase];

  return (
    <section
      id="skills"
      className="py-24 bg-white dark:bg-brand-surface/70 border-y border-slate-200/70 dark:border-emerald-500/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badgeText="Technical Proficiency"
          title="Tools & Technologies Powering AI Automation"
          subtitle="Categorized skillsets spanning workflow orchestration, autonomous agent development, vibe-coded web applications, and business operations."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12">
          {skillCategories.map((cat, idx) => {
            const Icon = categoryIcons[idx] || Zap;
            const isActive = activeCategory === idx;
            return (
              <button
                key={cat.title}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-emerald-glow'
                    : 'bg-slate-100 dark:bg-brand-card text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white border border-slate-200 dark:border-slate-800 hover:border-emerald-500/35'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Skill Category View */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-8"
        >
          {/* Category Header */}
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-brand-card border border-slate-200 dark:border-emerald-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-display mb-1">
                {skillCategories[activeCategory].title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {skillCategories[activeCategory].description}
              </p>
            </div>
            <div className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 shrink-0 self-start md:self-auto">
              {skillCategories[activeCategory].skills.length} Core Competencies
            </div>
          </div>

          {/* Skill Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories[activeCategory].skills.map((skill) => (
              <div
                key={skill.name}
                className="p-6 rounded-2xl bg-white dark:bg-brand-card border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/45 transition-all duration-300 hover:shadow-emerald-glow group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white font-display">
                      {skill.name}
                    </h4>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    {skill.level}%
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {skill.description}
                </p>

                {/* Progress Bar Indicator */}
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-3.5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                  />
                </div>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
