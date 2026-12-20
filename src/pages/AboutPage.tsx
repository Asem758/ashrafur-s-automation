import React, { useEffect } from 'react';
import { AboutSection } from '../components/home/AboutSection';
import { personalDetails } from '../data/portfolioData';
import { Award, ArrowRight, MapPin, Mail, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-12 bg-brand-lightBg dark:bg-brand-dark min-h-screen text-slate-900 dark:text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
              <Award className="w-4 h-4" />
              <span>About {personalDetails.name}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-[1.1]">
              Architecting Intelligent{' '}
              <span className="gradient-text-emerald">AI Solutions</span> &amp; Vibe-Coded Web
              Systems
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {personalDetails.bio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Business-first automation architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Production-ready AI agent workflows</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <span>{personalDetails.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{personalDetails.email}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-sm shadow-emerald-glow inline-flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="px-6 py-3 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm hover:border-emerald-500/40 transition-all"
              >
                <span>Explore Projects</span>
              </Link>
            </div>
          </div>

          {/* Studio Portrait Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px]">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-500/25 via-teal-400/15 to-red-500/15 blur-2xl pointer-events-none" />
              <div className="relative rounded-[1.75rem] p-2.5 bg-gradient-to-br from-emerald-400/60 via-emerald-500/20 to-teal-600/60 shadow-emerald-lg">
                <div className="rounded-[1.35rem] portrait-stage overflow-hidden aspect-[4/5] relative">
                  <img
                    src={assetUrl('ashrafur-hero.png')}
                    alt={personalDetails.name}
                    className="w-full h-full object-cover object-top scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent text-white">
                    <div className="text-lg font-extrabold font-display leading-tight">
                      {personalDetails.name}
                    </div>
                    <div className="text-xs font-medium text-emerald-300 mt-0.5">
                      {personalDetails.title}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Pillars Section */}
      <AboutSection />
    </div>
  );
};
