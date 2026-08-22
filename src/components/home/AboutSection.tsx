import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { Zap, Bot, Code2, LineChart, Cpu, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      id: 'automation',
      icon: Zap,
      title: 'AI Automation',
      subtitle: 'Eliminating manual operations & building 24/7 business workflows',
      description:
        'I specialize in designing and deploying end-to-end automated workflows using n8n, Make, Zapier, Webhooks, and custom APIs. By integrating cognitive AI nodes into business pipelines, I replace tedious data entry, document processing, and triaging with zero-downtime automated workflows.',
      capabilities: [
        'Automated Invoice & Document Extraction (Vision AI)',
        'Multi-App Webhook & REST API Orchestration',
        'n8n & Make Complex Scenario Architecture',
        'Business Process Bottleneck Analysis & Optimization',
      ],
      color: 'emerald',
    },
    {
      id: 'agents',
      icon: Bot,
      title: 'AI Agents Development',
      subtitle: 'Building autonomous agents with tool calling & RAG context',
      description:
        'I build multi-step autonomous AI agents capable of reasoning, executing function calls (database queries, CRM updates, web searches), and resolving customer or operational inquiries. Using structured prompt engineering and RAG vector databases, my agents act as reliable digital team members.',
      capabilities: [
        'Tool & Function Calling Engine Design',
        'Retrieval-Augmented Generation (RAG) Context Portals',
        'Multi-Step Agent Workflow & Goal Planning',
        'LLM Integration (OpenAI GPT-4o, Claude 3.5, Gemini)',
      ],
      color: 'teal',
    },
    {
      id: 'vibe-coding',
      icon: Code2,
      title: 'Vibe Coding & Full-Stack Web',
      subtitle: 'Rapid AI-assisted software development & MVP creation',
      description:
        'I leverage Vibe Coding — a modern development paradigm combining human architecture design with prompt-driven AI code generation — to deliver production-ready React, Next.js, and TypeScript web applications in a fraction of traditional timelines.',
      capabilities: [
        'Prompt-Driven Modular Component Development',
        'Rapid Prototyping from Natural Language Requirements',
        'Full-Stack Web App Architecture (React, Node, Python)',
        'AI-Powered Code Refactoring & Optimization',
      ],
      color: 'emerald',
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900/40 dark:bg-brand-dark relative overflow-hidden">
      {/* Background Accent Grids */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badgeText="Professional Expertise"
          title="Bridging AI Automation, Autonomous Agents & Modern Development"
          subtitle="Delivering measurable business outcomes through intelligent automation, prompt-driven engineering, and scalable software systems."
        />

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="p-7 rounded-2xl bg-slate-900/70 dark:bg-slate-900/80 border border-emerald-500/20 backdrop-blur-xl hover:border-emerald-500/50 transition-all hover:-translate-y-1 shadow-lg hover:shadow-emerald-glow group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 font-display">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-500 dark:text-emerald-400 mb-4">
                    {pillar.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {pillar.description}
                  </p>

                  <div className="space-y-2 border-t border-slate-800/80 pt-4">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Key Capabilities
                    </div>
                    {pillar.capabilities.map((cap, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="text-emerald-400 shrink-0">✓</span>
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Career Direction Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/60 border border-emerald-500/30 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <LineChart className="w-3.5 h-3.5" />
              <span>Long-Term Career Vision</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              Data Analytics, Intelligent AI Systems & Enterprise Automation
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              My core direction centers on advancing at the intersection of data-driven intelligence, autonomous multi-agent orchestration, and production software architecture — empowering organizations with intelligent decision systems.
            </p>
          </div>

          <Link
            to="/about"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm shadow-emerald-glow transition-all hover:scale-105"
          >
            <span>Read Detailed Bio</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
