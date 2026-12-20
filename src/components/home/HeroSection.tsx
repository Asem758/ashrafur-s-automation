import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Zap,
  Bot,
  Code2,
  TrendingUp,
  Award,
  Github,
  Linkedin,
  Facebook,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { personalDetails, statsData } from '../../data/portfolioData';
import { assetUrl } from '../../utils/assetUrl';

const statIcons: Record<string, React.ElementType> = {
  Zap,
  Bot,
  TrendingUp,
  Award,
};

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

  const heroPhoto = assetUrl('ashrafur-hero.png');

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-brand-lightBg dark:bg-brand-dark bg-grid-pattern">
      {/* Ambient studio lighting */}
      <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-emerald-500/12 dark:bg-emerald-500/14 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-teal-400/10 dark:bg-emerald-400/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-24 right-1/4 w-[240px] h-[240px] bg-red-500/5 dark:bg-red-500/8 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left order-2 lg:order-1"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 dark:bg-emerald-500/10 border border-emerald-500/25 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-semibold shadow-sm backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>Available for AI Automation & Web Projects</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400 font-display">
                Hello, I&apos;m{' '}
                <span className="text-slate-900 dark:text-white">{personalDetails.name}</span>
              </p>
              <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-black tracking-tight text-slate-900 dark:text-white font-display leading-[1.06]">
                <span className="gradient-text-emerald">AI Automation</span> Expert
                <br />
                <span className="text-slate-900 dark:text-white">&amp; Vibe Coding Developer</span>
              </h1>
            </div>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300/90 leading-relaxed max-w-2xl">
              I design and build{' '}
              <strong className="text-slate-900 dark:text-emerald-300 font-semibold">
                practical AI-powered solutions
              </strong>
              , autonomous agents, and resilient automated workflows that eliminate repetitive work,
              accelerate operations, and solve real business problems.
            </p>

            {/* Core Capabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-slate-700 dark:text-slate-300 pt-1">
              {[
                'AI Workflow Automation (n8n, Make)',
                'Autonomous Tool-Calling AI Agents',
                'Vibe Coding & Rapid SaaS MVPs',
                'LLM & RAG API Integrations',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.07]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-sm sm:text-base shadow-emerald-glow hover:shadow-emerald-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-700/80 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm sm:text-base transition-all duration-300 shadow-sm"
              >
                <span>Let&apos;s Work Together</span>
              </Link>

              <a
                href={personalDetails.resumeUrl}
                onClick={(e) => {
                  if (personalDetails.resumeUrl === '#') {
                    e.preventDefault();
                    window.location.hash = '';
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-transparent hover:bg-emerald-500/10 border border-emerald-500/35 text-emerald-700 dark:text-emerald-400 font-semibold text-sm transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-slate-500 dark:text-slate-400 text-xs font-medium">
              <span>Connect with me:</span>
              <div className="flex items-center gap-2.5">
                {[
                  { href: personalDetails.socials.facebook, icon: Facebook, label: 'Facebook Profile' },
                  { href: personalDetails.socials.linkedin, icon: Linkedin, label: 'LinkedIn Profile' },
                  { href: personalDetails.socials.github, icon: Github, label: 'GitHub Profile' },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2.5 rounded-xl bg-white dark:bg-[#0C141F] text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Studio Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative flex justify-center items-center order-1 lg:order-2 py-6"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] lg:w-[410px] lg:h-[410px] flex items-center justify-center">
              {/* Soft Studio Radial Halo */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-emerald-500/35 via-teal-400/20 to-emerald-300/25 blur-3xl animate-pulse-glow pointer-events-none" />

              {/* Outer Rotating Orbital Ring */}
              <div className="absolute -inset-4 sm:-inset-5 rounded-full border border-dashed border-emerald-500/30 dark:border-emerald-400/25 animate-spin-slow pointer-events-none">
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.9)]" />
                <span className="absolute bottom-6 right-5 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
              </div>

              {/* Inner Precision Double Bezel Ring */}
              <div className="relative w-full h-full rounded-full p-2 bg-gradient-to-br from-emerald-400 via-emerald-500/40 to-teal-600/80 shadow-emerald-lg">
                <div className="w-full h-full rounded-full p-1.5 bg-white dark:bg-[#060B11]">
                  {/* Studio Backdrop Stage for Clean White Cutout Portrait */}
                  <div className="relative w-full h-full rounded-full portrait-stage overflow-hidden ring-1 ring-inset ring-emerald-500/20 group">
                    <img
                      src={heroPhoto}
                      alt={personalDetails.name}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover object-[50%_46%] filter contrast-[1.04] saturate-[1.05] group-hover:scale-[1.03] transition-transform duration-700"
                    />
                    {/* Subtle bottom vignette to ground the suit shoulders seamlessly */}
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-emerald-950/30 via-emerald-900/10 to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Floating Role Pill — Top Left */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -left-2 sm:-left-8 px-3.5 py-2 rounded-full glass-panel text-slate-900 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 shadow-emerald-glow z-20"
              >
                <span className="w-6 h-6 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Zap className="w-3.5 h-3.5" />
                </span>
                <span className="whitespace-nowrap">AI Automation Expert</span>
              </motion.div>

              {/* Floating Role Pill — Middle Right (positioned clear of face) */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute top-[52%] -right-4 sm:-right-12 lg:-right-10 px-3.5 py-2 rounded-full glass-panel text-slate-900 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 shadow-emerald-glow z-20"
              >
                <span className="w-6 h-6 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Bot className="w-3.5 h-3.5" />
                </span>
                <span className="whitespace-nowrap">AI Agent Developer</span>
              </motion.div>

              {/* Floating Role Pill — Bottom Left */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute -bottom-3 -left-2 sm:left-0 px-3.5 py-2 rounded-full glass-panel text-slate-900 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 shadow-emerald-glow z-20"
              >
                <span className="w-6 h-6 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Code2 className="w-3.5 h-3.5" />
                </span>
                <span className="whitespace-nowrap">Vibe Coding Developer</span>
              </motion.div>

              {/* Location Micro-Badge */}
              <div className="hidden sm:flex absolute bottom-3 -right-6 px-3 py-1 rounded-full bg-slate-900/90 dark:bg-white/95 text-white dark:text-slate-900 text-[11px] font-semibold items-center gap-1.5 shadow-lg z-20">
                <MapPin className="w-3 h-3 text-red-400 dark:text-red-500" />
                <span>Dhaka, BD</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Live Statistics Grid */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {statsData.map((stat, idx) => {
            const Icon = statIcons[stat.icon] || Zap;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-5 sm:p-6 rounded-2xl glass-panel hover:border-emerald-500/45 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="text-3xl sm:text-4xl font-black font-display text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform origin-left">
                    {stat.value}
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{stat.sublabel}</div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Marquee Ticker Banner */}
      <div className="mt-16 py-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white overflow-hidden shadow-lg -skew-y-1 border-y border-emerald-400/30">
        <div className="marquee-mask">
          <div className="flex whitespace-nowrap animate-marquee w-max">
            {marqueeItems.concat(marqueeItems).map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-6 mx-6 text-xs sm:text-sm font-bold tracking-[0.14em] uppercase"
              >
                <span>{item}</span>
                <span className="text-emerald-200">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
