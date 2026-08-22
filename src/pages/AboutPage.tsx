import React, { useEffect } from 'react';
import { AboutSection } from '../components/home/AboutSection';
import { personalDetails } from '../data/portfolioData';
import { CheckCircle2, Award, Zap, Bot, Code2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-20 bg-slate-950 dark:bg-brand-dark min-h-screen text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Award className="w-4 h-4" />
              <span>About Ashrafur Rahman</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-white font-display tracking-tight">
              Architecting Intelligent AI Solutions & Vibe-Coded Web Systems
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              {personalDetails.bio}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm shadow-emerald-glow flex items-center gap-2"
              >
                <span>Let's Work Together</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-200 font-semibold text-sm hover:bg-slate-800"
              >
                <span>Explore Projects</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl p-3 bg-slate-900 border border-emerald-500/30 shadow-emerald-glow overflow-hidden">
              <img
                src="/ashrafur-hero.png"
                alt={personalDetails.name}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Core Pillars Section */}
        <AboutSection />
      </div>
    </div>
  );
};
