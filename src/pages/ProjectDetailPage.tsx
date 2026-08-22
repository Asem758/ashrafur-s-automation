import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projectsData } from '../data/portfolioData';
import { Badge } from '../components/common/Badge';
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
  const navigate = useNavigate();

  const project = projectsData.find((p) => p.slug === slug || p.id === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
        <p className="text-slate-400 mb-8">The requested portfolio project case study could not be found.</p>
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
    <div className="min-h-screen pt-28 pb-20 bg-slate-950 dark:bg-brand-dark text-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back link */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Projects</span>
        </Link>

        {/* Project Hero Header */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="emerald">{project.category}</Badge>
            {project.featured && (
              <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-bold border border-red-500/30">
                Featured Case Study
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg text-emerald-400 font-medium leading-relaxed max-w-3xl">
            {project.tagline}
          </p>

          {/* Action Links & Tools */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-b border-slate-800 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">Tools Used:</span>
              {project.toolsUsed.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900 border border-slate-800 text-slate-300"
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
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold transition-all"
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

        {/* Primary Banner Image */}
        <div className="rounded-3xl overflow-hidden border border-emerald-500/20 shadow-2xl mb-12 bg-slate-900">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-80 sm:h-[420px] object-cover"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Case Study Body */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Overview */}
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Project Overview
              </h2>
              <p className="text-slate-300 leading-relaxed text-base">
                {project.description}
              </p>
            </section>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20 space-y-2">
                <h3 className="text-base font-bold text-red-400 font-display flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Business Problem
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {project.businessProblem}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                <h3 className="text-base font-bold text-emerald-400 font-display flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Implemented Solution
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Workflow Steps */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white font-display flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                Execution & Workflow Flow
              </h2>
              <div className="space-y-3">
                {project.workflowSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-4"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-extrabold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-0.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Features */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white font-display flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-400" />
                Key Features & AI Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-900/60 border border-emerald-500/15 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-200 font-medium leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Measured Outcomes & Business Impact */}
            <section className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 space-y-4">
              <h2 className="text-2xl font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Measured Results & Outcomes
              </h2>
              <div className="space-y-2.5">
                {project.outcomes.map((out, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-emerald-300 font-semibold">
                    <span className="text-emerald-400 font-bold">★</span>
                    <span>{out}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Metadata */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Tech Architecture Box */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-emerald-500/20 space-y-4">
              <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                Technical Stack
              </h3>
              <div className="space-y-2 text-xs">
                {project.architecture.map((arch, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700">
                    {arch}
                  </div>
                ))}
              </div>
            </div>

            {/* AI Components */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-emerald-500/20 space-y-4">
              <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                AI Models & Tools
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.aiComponents.map((comp) => (
                  <span
                    key={comp}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Challenges */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                Engineering Challenges
              </h3>
              <ul className="space-y-2 text-xs text-slate-400">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-400">•</span>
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
