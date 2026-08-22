import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Sparkles,
  Zap,
  Bot,
  Code2,
  TrendingUp,
  Award,
  Github,
  Linkedin,
  Facebook,
  CheckCircle2,
} from 'lucide-react';
import { personalDetails, statsData } from '../../data/portfolioData';
import { Badge } from '../common/Badge';

export const HeroSection: React.FC = () => {
  const marqueeItems = [
    'AI Automation',
    'AI Agents Development',
    'Vibe Coding',
    'n8n & Make Workflows',
    'LLM API Integration',
    'Next.js & React Apps',
    'Python & Node.js',
    'AI SaaS Products',
    'Intelligent Productivity Systems',
    'Data Analytics',
  ];

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-grid-pattern dark:bg-grid-pattern">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Top Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm font-semibold shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for AI Automation & Web Development Projects</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white font-display leading-[1.1]">
              Hello, I'm <span className="text-emerald-500">{personalDetails.name}</span>
              <br />
              <span className="gradient-text-emerald font-extrabold">
                {personalDetails.title}
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl font-normal">
              I design and build <strong className="text-slate-900 dark:text-emerald-400 font-semibold">practical AI-powered solutions</strong>, autonomous agents, and zero-downtime automated workflows that eliminate repetitive work, maximize operational speed, and transform real business processes.
            </p>

            {/* Feature Bullets */}
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>AI Workflow Automation (n8n, Make)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Autonomous Tool-Calling AI Agents</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Vibe Coding & Rapid SaaS MVPs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>LLM & RAG API Integrations</span>
              </div>
            </div>

            {/* CTA Buttons & Social Links */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-base shadow-emerald-glow hover:shadow-emerald-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900/10 dark:bg-slate-800/80 hover:bg-slate-900/20 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-base transition-all duration-300"
              >
                <span>Let's Work Together</span>
              </Link>

              <a
                href={personalDetails.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-transparent hover:bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-medium text-sm transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-4 text-slate-500 dark:text-slate-400 text-xs font-medium">
              <span>Connect with me:</span>
              <div className="flex items-center gap-3">
                <a
                  href={personalDetails.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Profile"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:text-emerald-500 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-700 transition-all hover:scale-110"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={personalDetails.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:text-emerald-500 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-700 transition-all hover:scale-110"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={personalDetails.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:text-emerald-500 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-700 transition-all hover:scale-110"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Portrait & Interactive Floating Badges Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            {/* Glowing Backdrop Aura */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-emerald-500/30 to-teal-400/20 blur-3xl animate-pulse-glow" />

            {/* Circular Graphic Ring */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full p-2.5 bg-gradient-to-b from-emerald-500/40 via-emerald-500/10 to-transparent border border-emerald-500/30 shadow-emerald-lg flex items-center justify-center overflow-hidden group">
              <img
                src="/ashrafur-hero.png"
                alt={personalDetails.name}
                className="w-full h-full object-cover rounded-full filter contrast-105 group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Floating Pills (Inspired by Reference Design) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 left-0 sm:-left-6 px-4 py-2 rounded-full glass-panel dark:glass-panel border border-emerald-500/40 text-emerald-400 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-emerald-glow"
            >
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>AI Automation Expert</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-1/2 -right-4 sm:-right-8 -translate-y-1/2 px-4 py-2 rounded-full glass-panel dark:glass-panel border border-emerald-500/40 text-emerald-400 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-emerald-glow"
            >
              <Bot className="w-4 h-4 text-emerald-400" />
              <span>AI Agent Developer</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 left-4 px-4 py-2 rounded-full glass-panel dark:glass-panel border border-emerald-500/40 text-emerald-400 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-emerald-glow"
            >
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>Vibe Coding Developer</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Live Statistics Grid */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {statsData.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 dark:bg-slate-900/80 border border-emerald-500/20 backdrop-blur-xl hover:border-emerald-500/40 transition-all hover:shadow-emerald-glow group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-display text-emerald-400 mb-1 group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-800 dark:text-white mb-0.5">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {stat.sublabel}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee Ticker Banner */}
      <div className="mt-16 py-3.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white overflow-hidden shadow-lg transform -skew-y-1">
        <div className="flex whitespace-nowrap animate-marquee">
          {marqueeItems.concat(marqueeItems).map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-6 mx-6 text-sm font-bold tracking-wide uppercase">
              <span>{item}</span>
              <span className="text-emerald-200">★</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
