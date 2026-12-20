import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/portfolioData';
import { Badge } from '../components/common/Badge';
import { ProjectVisual } from '../components/common/ProjectVisual';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Layers,
  Sparkles,
  Zap,
} from 'lucide-react';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const project = projectsData.find((p) => p.slug === slug || p.id === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4 font-display">
          Project Not Found
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          The requested portfolio project case study could not be found.
        </p>
        <Link
          to="/projects"
          className="px-6 py-3 rounded-full bg-emerald-500 text-white font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-brand-lightBg dark:bg-brand-dark text-slate-800 dark:text-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Projects</span>
        </Link>

        <div className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="emerald">{project.category}</Badge>
            {project.featured && <Badge variant="crimson">Featured Case Study</Badge>}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg text-emerald-600 dark:text-emerald-400 font-medium leading-relaxed max-w-3xl">
            {project.tagline}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 dark:border-slate-800 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Tools Used:
              </span>
              {project.toolsUsed.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-brand-card border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-brand-card hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white text-xs font-bold transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-emerald-glow transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Primary Showcase Visual */}
        <div className="rounded-3xl overflow-hidden border border-emerald-500/25 shadow-2xl mb-12 h-72 sm:h-[360px]">
          <ProjectVisual slug={project.slug} category={project.category} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-500" />
                Project Overview
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                {project.description}
              </p>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20 space-y-2">
                <h3 className="text-base font-bold text-red-600 dark:text-red-400 font-display flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Business Problem
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.businessProblem}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                <h3 className="text-base font-bold text-emerald-600 dark:text-emerald-400 font-display flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Implemented Solution
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-500" />
                Execution &amp; Workflow Flow
              </h2>
              <div className="space-y-3">
                {project.workflowSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white dark:bg-brand-card border border-slate-200 dark:border-slate-800 flex items-start gap-4"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-extrabold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-0.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-500" />
                Key Features &amp; AI Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white dark:bg-brand-card border border-emerald-500/15 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border border-emerald-500/30 space-y-4">
              <h2 className="text-2xl font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Measured Results &amp; Outcomes
              </h2>
              <div className="space-y-2.5">
                {project.outcomes.map((out, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 text-sm text-emerald-300 font-semibold"
                  >
                    <span className="text-emerald-400 font-bold">★</span>
                    <span>{out}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-brand-card border border-slate-200 dark:border-emerald-500/20 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-500" />
                Technical Stack
              </h3>
              <div className="space-y-2 text-xs">
                {project.architecture.map((arch, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  >
                    {arch}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-brand-card border border-slate-200 dark:border-emerald-500/20 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                AI Models &amp; Tools
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.aiComponents.map((comp) => (
                  <span
                    key={comp}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-brand-card border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Engineering Challenges
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-500">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
