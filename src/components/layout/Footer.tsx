import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Phone, Mail, MapPin, Github, Linkedin, Facebook } from 'lucide-react';
import { personalDetails } from '../../data/portfolioData';
import { assetUrl } from '../../utils/assetUrl';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 dark:bg-black text-slate-400 pt-16 pb-12 border-t border-emerald-500/15 relative overflow-hidden">
      {/* Background Accent Radial Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 text-2xl font-extrabold font-display text-white">
              <div className="relative w-10 h-10 rounded-xl p-[2px] bg-gradient-to-br from-emerald-400 to-teal-600 shadow-emerald-glow shrink-0">
                <div className="w-full h-full rounded-[10px] overflow-hidden bg-slate-900">
                  <img
                    src={assetUrl('ashrafur-logo.jpg')}
                    alt="Ashrafur Rahman"
                    className="w-full h-full object-cover object-[50%_36%] scale-[1.18]"
                  />
                </div>
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-slate-950" />
              </div>
              <span>
                Ashrafur<span className="text-emerald-500 font-black">.</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Building smarter workflows with AI, automation, and modern software development. Delivering high-impact digital productivity systems.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalDetails.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Profile"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-all hover:scale-110"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={personalDetails.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-all hover:scale-110"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalDetails.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-all hover:scale-110"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 font-display flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">About Me</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-emerald-400 transition-colors">Featured Projects</Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-emerald-400 transition-colors">Technical Skills</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-emerald-400 transition-colors">Engineering Blog</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-400 transition-colors">Get In Touch</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Specializations */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 font-display flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Specializations
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2 text-slate-300">
                <span className="text-emerald-400">✦</span> AI Workflow Automation
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <span className="text-emerald-400">✦</span> AI Agent Development
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <span className="text-emerald-400">✦</span> Vibe Coding & Web Apps
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <span className="text-emerald-400">✦</span> n8n & Make Orchestration
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <span className="text-emerald-400">✦</span> LLM & RAG Integration
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Details */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 font-display flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <a href={`tel:${personalDetails.phone}`} className="hover:text-emerald-400 transition-colors">
                  {personalDetails.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <a href={`mailto:${personalDetails.email}`} className="hover:text-emerald-400 transition-colors break-all">
                  {personalDetails.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span className="text-slate-400 leading-snug">{personalDetails.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Ashrafur Rahman. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-500">Crafted with React, Tailwind CSS & AI Automation</span>
            <button
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all hover:-translate-y-1"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
