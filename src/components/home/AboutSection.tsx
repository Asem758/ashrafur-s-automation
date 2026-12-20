import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { Zap, Bot, Code2, LineChart, ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../../utils/assetUrl';
import { personalDetails } from '../../data/portfolioData';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      id: 'automation',
      icon: Zap,
      title: 'AI Automation',
      subtitle: 'Eliminating manual operations & building 24/7 workflows',
      description:
        'I design and deploy end-to-end automated workflows using n8n, Make, Zapier, Webhooks, and custom APIs — replacing tedious data entry, document processing, and triaging with reliable AI-powered pipelines.',
      capabilities: [
        'Automated Invoice & Document Extraction (Vision AI)',
        'Multi-App Webhook & REST API Orchestration',
        'n8n & Make Complex Scenario Architecture',
        'Business Process Bottleneck Analysis',
      ],
    },
    {
      id: 'agents',
      icon: Bot,
      title: 'AI Agents Development',
      subtitle: 'Autonomous agents with tool calling & RAG context',
      description:
        'I engineer multi-step autonomous AI agents capable of reasoning, executing function calls (database queries, CRM updates, web search), and resolving customer or operational inquiries reliably.',
      capabilities: [
        'Tool & Function Calling Engine Design',
        'Retrieval-Augmented Generation (RAG) Portals',
        'Multi-Step Agent Workflow & Planning',
        'OpenAI GPT-4o, Claude & Gemini Integration',
      ],
    },
    {
      id: 'vibe-coding',
      icon: Code2,
      title: 'Vibe Coding & Web Apps',
      subtitle: 'Rapid AI-assisted software development & MVPs',
      description:
        'I combine sound software architecture with prompt-driven AI development to deliver responsive, production-ready React, Next.js, and TypeScript applications in a fraction of traditional timelines.',
      capabilities: [
        'Prompt-Driven Modular Component Systems',
        'Rapid Prototyping from Natural Language Specs',
        'Full-Stack Architecture (React, Node, Python)',
        'AI-Powered Debugging & Code Optimization',
      ],
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-brand-surface/70 border-y border-slate-200/70 dark:border-emerald-500/10 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badgeText="Professional Expertise"
          title="Bridging AI Automation, Agents & Modern Development"
          subtitle="Delivering measurable business outcomes through intelligent automation, prompt-driven engineering, and scalable software systems."
        />

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-16">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="p-7 rounded-2xl bg-slate-50/80 dark:bg-brand-card border border-slate-200/90 dark:border-emerald-500/15 hover:border-emerald-500/45 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-emerald-glow group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1.5 font-display">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-4">
                    {pillar.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed mb-6">
                    {pillar.description}
                  </p>

                  <div className="space-y-2.5 border-t border-slate-200 dark:border-slate-800 pt-5">
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                      Key Capabilities
                    </div>
                    {pillar.capabilities.map((cap, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300"
                      >
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Who is Ashrafur + Career Direction Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-7 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-[#0B1520] to-emerald-950/90 border border-emerald-500/30 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center gap-8"
        >
          {/* Compact Portrait Thumbnail */}
          <div className="relative shrink-0">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-br from-emerald-400 to-teal-500 shadow-emerald-glow">
              <div className="w-full h-full rounded-full portrait-stage overflow-hidden">
                <img
                  src={assetUrl('ashrafur-hero.png')}
                  alt={personalDetails.name}
                  className="w-full h-full object-cover object-top scale-105"
                />
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-white">
              ✓
            </span>
          </div>

          <div className="space-y-2.5 flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <LineChart className="w-3.5 h-3.5" />
              <span>Long-Term Career Vision</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              Data Analytics, Intelligent AI Systems &amp; Enterprise Automation
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              My direction centers on advancing at the intersection of data-driven intelligence,
              autonomous multi-agent orchestration, and production software architecture — building
              intelligent decision systems that create lasting value.
            </p>
          </div>

          <Link
            to="/about"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-emerald-glow transition-all hover:-translate-y-0.5"
          >
            <span>Read Detailed Bio</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
