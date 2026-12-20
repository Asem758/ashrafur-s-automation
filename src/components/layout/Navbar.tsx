import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { assetUrl } from '../../utils/assetUrl';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    if (path === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 dark:bg-[#060B11]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-emerald-500/15 py-3 shadow-sm dark:shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => handleNavClick('/')}
          className="flex items-center gap-2.5 group text-xl sm:text-2xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white"
        >
          <div className="relative w-10 h-10 rounded-xl p-[2px] bg-gradient-to-br from-emerald-400 to-teal-600 shadow-emerald-glow group-hover:scale-105 transition-transform duration-300 shrink-0">
            <div className="w-full h-full rounded-[10px] overflow-hidden bg-slate-900">
              <img
                src={assetUrl('ashrafur-logo.jpg')}
                alt="Ashrafur Rahman"
                className="w-full h-full object-cover object-[50%_36%] scale-[1.18]"
              />
            </div>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-[#060B11]" />
          </div>
          <span>
            Ashrafur<span className="text-emerald-500">.</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-1 bg-white/75 dark:bg-[#0C141F]/75 p-1.5 rounded-full border border-slate-200/90 dark:border-emerald-500/20 backdrop-blur-xl shadow-sm"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => handleNavClick(link.path)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                isActive(link.path)
                  ? 'bg-emerald-500 text-white shadow-sm font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Action Controls */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 bg-white/80 dark:bg-[#0C141F]/80 border border-slate-200 dark:border-slate-700/80 transition-all duration-200 hover:scale-105 shadow-sm"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-sm shadow-emerald-glow hover:shadow-emerald-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Let's Work Together</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-[#0C141F] border border-slate-200 dark:border-slate-700"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open navigation menu"
            className="p-2 rounded-xl text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-[#0C141F] border border-slate-200 dark:border-slate-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-[#060B11]/95 backdrop-blur-xl border-b border-slate-200 dark:border-emerald-500/20 px-4 pt-4 pb-6 mt-2 space-y-2 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => handleNavClick(link.path)}
              className={`block px-4 py-3 text-base font-medium rounded-xl transition-colors ${
                isActive(link.path)
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/30'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-3">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold text-center shadow-emerald-glow"
            >
              <span>Let's Work Together</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
