import React from 'react';
import {
  FileText,
  Bot,
  Workflow,
  PenTool,
  BarChart3,
  Code2,
  CheckSquare,
  Sparkles,
  Zap,
  TrendingUp,
  Layers,
} from 'lucide-react';

interface ProjectVisualProps {
  slug: string;
  category: string;
  className?: string;
}

/**
 * Bespoke, crisp UI preview visuals for portfolio case studies & blog articles
 * so every card looks like a real production SaaS product instead of a repeated photo.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ slug, category, className = '' }) => {
  const configs: Record<
    string,
    {
      accent: string;
      glow: string;
      icon: React.ElementType;
      badge: string;
      bars: number[];
      metric: string;
      metricLabel: string;
      nodes: string[];
    }
  > = {
    'ai-resume-builder-pro': {
      accent: 'from-emerald-500/25 via-teal-500/10 to-slate-950',
      glow: 'bg-emerald-500/25',
      icon: FileText,
      badge: 'ATS Score · 94%',
      bars: [94, 82, 76, 88],
      metric: '3.5x',
      metricLabel: 'Pass Rate Boost',
      nodes: ['Resume PDF', 'GPT-4o', 'ATS Match'],
    },
    'ai-customer-support-agent': {
      accent: 'from-teal-500/25 via-emerald-500/10 to-slate-950',
      glow: 'bg-teal-400/25',
      icon: Bot,
      badge: 'Auto-Resolved · 78%',
      bars: [78, 92, 68, 85],
      metric: '4 sec',
      metricLabel: 'First Response',
      nodes: ['Customer', 'RAG Agent', 'CRM Tool'],
    },
    'business-workflow-automation-platform': {
      accent: 'from-emerald-600/30 via-emerald-500/10 to-slate-950',
      glow: 'bg-emerald-400/25',
      icon: Workflow,
      badge: 'n8n · 30+ Flows',
      bars: [99, 95, 89, 97],
      metric: '99.8%',
      metricLabel: 'OCR Accuracy',
      nodes: ['Gmail PDF', 'Vision AI', 'Slack + DB'],
    },
    'ai-content-management-system': {
      accent: 'from-emerald-500/25 via-cyan-500/10 to-slate-950',
      glow: 'bg-cyan-400/20',
      icon: PenTool,
      badge: 'Multi-Channel CMS',
      bars: [88, 94, 72, 91],
      metric: '500%',
      metricLabel: 'Output Velocity',
      nodes: ['Topic Idea', 'Claude AI', 'Auto Post'],
    },
    'ai-data-analysis-assistant': {
      accent: 'from-teal-500/25 via-emerald-600/15 to-slate-950',
      glow: 'bg-emerald-400/25',
      icon: BarChart3,
      badge: 'NL-to-SQL Engine',
      bars: [48, 72, 86, 95],
      metric: '500K',
      metricLabel: 'Rows Analyzed',
      nodes: ['CSV / SQL', 'Pandas AI', 'Live Chart'],
    },
    'ai-website-builder-vibe': {
      accent: 'from-emerald-400/25 via-teal-500/15 to-slate-950',
      glow: 'bg-emerald-400/30',
      icon: Code2,
      badge: 'Prompt → TSX',
      bars: [96, 90, 84, 92],
      metric: '10x',
      metricLabel: 'Prototype Speed',
      nodes: ['Prompt', 'React TSX', 'Live UI'],
    },
    'ai-task-productivity-assistant': {
      accent: 'from-emerald-500/25 via-red-500/10 to-slate-950',
      glow: 'bg-emerald-400/25',
      icon: CheckSquare,
      badge: 'Smart Orchestrator',
      bars: [98, 84, 91, 87],
      metric: '1.5 hrs',
      metricLabel: 'Saved Daily',
      nodes: ['Calendar', 'Priority AI', 'Slack Brief'],
    },
  };

  // Fallback smart config for blog slugs or other items
  const fallbackIcon =
    category === 'AI Agents'
      ? Bot
      : category === 'AI Automation'
      ? Zap
      : category === 'Vibe Coding'
      ? Code2
      : category === 'Productivity'
      ? TrendingUp
      : category === 'Software Engineering'
      ? Layers
      : Sparkles;

  const cfg = configs[slug] || {
    accent: 'from-emerald-500/25 via-teal-500/10 to-slate-950',
    glow: 'bg-emerald-500/25',
    icon: fallbackIcon,
    badge: category,
    bars: [64, 88, 72, 94],
    metric: 'AI',
    metricLabel: 'Engineering Guide',
    nodes: ['Input', 'AI Engine', 'Outcome'],
  };

  const Icon = cfg.icon;

  return (
    <div
      className={`relative w-full h-full bg-[#070E16] bg-gradient-to-br ${cfg.accent} overflow-hidden flex flex-col justify-between p-5 ${className}`}
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(16,185,129,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.12) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      {/* Glow orb */}
      <div
        className={`absolute -top-10 -right-10 w-40 h-40 rounded-full ${cfg.glow} blur-3xl pointer-events-none`}
      />

      {/* Top micro chrome */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-400/80" />
          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/90" />
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-emerald-400/25 text-[10px] font-semibold text-emerald-300 tracking-wide">
          {cfg.badge}
        </span>
      </div>

      {/* Center mock UI row */}
      <div className="relative z-10 flex items-end justify-between gap-4 my-auto pt-4">
        <div className="space-y-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shadow-lg">
            <Icon className="w-5 h-5" />
          </div>

          {/* Mini pipeline nodes */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {cfg.nodes.map((node, i) => (
              <React.Fragment key={node}>
                <span className="px-2 py-1 rounded-md bg-slate-900/80 border border-white/10 text-[9px] font-mono text-slate-200 whitespace-nowrap">
                  {node}
                </span>
                {i < cfg.nodes.length - 1 && (
                  <span className="text-emerald-400 text-[10px] font-bold">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Mini metric + spark bars */}
        <div className="shrink-0 p-2.5 rounded-xl bg-slate-900/80 border border-emerald-500/20 backdrop-blur-md min-w-[92px]">
          <div className="text-base font-black font-display text-emerald-300 leading-none">
            {cfg.metric}
          </div>
          <div className="text-[9px] text-slate-400 mt-1 mb-2 whitespace-nowrap">
            {cfg.metricLabel}
          </div>
          <div className="flex items-end gap-1 h-7">
            {cfg.bars.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-sm bg-gradient-to-t from-emerald-600 to-emerald-300 opacity-90"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
