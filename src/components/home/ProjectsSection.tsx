import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { projectsData } from '../../data/portfolioData';
import { Badge } from '../common/Badge';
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
    <section id="projects" className="py-20 bg-slate-900/60 dark:bg-brand-dark relative overflow-hidden">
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
                  ? 'bg-emerald-500 text-white shadow-emerald-glow scale-105'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700 hover:border-emerald-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => {
            const CategoryIcon = getCategoryIcon(project.category);
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col justify-between rounded-2xl bg-slate-900/80 border border-emerald-500/20 backdrop-blur-xl overflow-hidden hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-emerald-glow"
              >
                <div>
                  {/* Thumbnail Image Container */}
                  <div className="relative h-48 overflow-hidden bg-slate-950">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />

                    <div className="absolute top-3 left-3">
                      <Badge variant="emerald" icon={<CategoryIcon className="w-3.5 h-3.5" />}>
                        {project.category}
                      </Badge>
                    </div>

                    {project.featured && (
                      <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-red-500/80 text-white text-[10px] font-extrabold uppercase tracking-wider">
                        Featured Case Study
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-display group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-emerald-500 dark:text-emerald-400 line-clamp-1">
                      {project.tagline}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tools Used Pills */}
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {project.toolsUsed.slice(0, 4).map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700"
                        >
                          {tool}
                        </span>
                      ))}
                      {project.toolsUsed.length > 4 && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-400">
                          +{project.toolsUsed.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="p-6 pt-0 border-t border-slate-800/60 mt-4 flex items-center justify-between">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>View Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Repository"
                        className="p-1.5 rounded-lg bg-slate-800 hover:text-emerald-400 text-slate-400 transition-colors"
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
                        className="p-1.5 rounded-lg bg-slate-800 hover:text-emerald-400 text-slate-400 transition-colors"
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

        {/* View All Projects Button */}
        <div className="mt-14 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-emerald-500/30 text-white font-semibold text-sm shadow-emerald-glow transition-all hover:scale-105"
          >
            <span>Explore All 7 Portfolio Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
