import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { projectsData } from '../../data/portfolioData';
import { Badge } from '../common/Badge';
import { ProjectVisual } from '../common/ProjectVisual';
import { ArrowRight, ExternalLink, Github, Zap, Bot, Code2, Sparkles } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'AI Automation', 'AI Agents', 'Vibe Coding', 'AI SaaS'];

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI Automation':
        return Zap;
      case 'AI Agents':
        return Bot;
      case 'Vibe Coding':
        return Code2;
      default:
        return Sparkles;
    }
  };

  return (
    <section id="projects" className="py-24 bg-brand-lightBg dark:bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badgeText="Featured Work"
          title="Production AI Apps & Automation Case Studies"
          subtitle="Real-world portfolio projects demonstrating practical AI agents, automated workflow architectures, and vibe-coded SaaS platforms."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-emerald-500 text-white shadow-emerald-glow'
                  : 'bg-white dark:bg-brand-card text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => {
            const CategoryIcon = getCategoryIcon(project.category);
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-brand-card border border-slate-200/90 dark:border-emerald-500/15 overflow-hidden hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-emerald-glow"
              >
                <div>
                  {/* Bespoke UI Visual Thumbnail */}
                  <div className="relative h-48 overflow-hidden border-b border-slate-200/70 dark:border-slate-800/80">
                    <ProjectVisual
                      slug={project.slug}
                      category={project.category}
                      className="group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 z-20">
                      <Badge
                        variant="dark"
                        icon={<CategoryIcon className="w-3.5 h-3.5 text-emerald-400" />}
                        className="bg-slate-950/80 backdrop-blur-md border-emerald-500/30 text-emerald-300"
                      >
                        {project.category}
                      </Badge>
                    </div>
                    {project.featured && (
                      <div className="absolute top-3 right-3 z-20 px-2.5 py-0.5 rounded-full bg-red-500/90 text-white text-[10px] font-bold uppercase tracking-wider shadow">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 line-clamp-1">
                      {project.tagline}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300/90 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tools Used Pills */}
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {project.toolsUsed.slice(0, 4).map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                        >
                          {tool}
                        </span>
                      ))}
                      {project.toolsUsed.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                          +{project.toolsUsed.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/50 dark:bg-white/[0.015]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Repository"
                        className="p-1.5 rounded-lg bg-white dark:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live Project Demo"
                        className="p-1.5 rounded-lg bg-white dark:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Projects CTA */}
        <div className="mt-14 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white dark:bg-brand-card hover:bg-emerald-50 dark:hover:bg-slate-800 border border-emerald-500/35 text-slate-900 dark:text-white font-semibold text-sm shadow-sm hover:shadow-emerald-glow transition-all hover:-translate-y-0.5"
          >
            <span>Explore All {projectsData.length} Portfolio Projects</span>
            <ArrowRight className="w-4 h-4 text-emerald-500" />
          </Link>
        </div>
      </div>
    </section>
  );
};
