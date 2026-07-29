import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Search, Menu, X, ArrowRight, BookOpen, Sparkles, ChevronDown, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenLogin: () => void;
  onOpenCorporateModal: () => void;
  onOpenCourseSearch: () => void;
  onReplayIntro?: () => void;
  activeSection: string;
  animateIn?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenLogin,
  onOpenCorporateModal,
  onOpenCourseSearch,
  onReplayIntro,
  activeSection,
  animateIn = true,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Courses', href: '#courses' },
    { label: 'Articles', href: '#articles' },
    { label: 'Corporate training', href: '#services', action: onOpenCorporateModal },
    { label: 'University partnerships', href: '#services' },
    { label: 'About', href: '#how-it-works' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: animateIn ? 0 : -100, opacity: animateIn ? 1 : 0 }}
      transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F3]/90 backdrop-blur-md shadow-sm border-b border-amber-900/5 py-3'
          : 'bg-[#FAF8F3] py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center focus:outline-none">
            <Logo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  if (link.action) {
                    e.preventDefault();
                    link.action();
                  }
                }}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-[#F08B34] ${
                  activeSection === link.label.toLowerCase()
                    ? 'text-[#F08B34] font-semibold bg-[#F08B34]/5'
                    : 'text-[#0F172A]/80'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Quick Search */}
            <button
              onClick={onOpenCourseSearch}
              className="p-2 rounded-lg text-slate-600 hover:text-[#F08B34] hover:bg-[#F08B34]/10 transition-colors flex items-center gap-1.5 text-xs font-medium"
              title="Search Courses"
            >
              <Search className="w-4 h-4 text-[#F08B34]" />
              <span className="hidden xl:inline text-slate-500">Search</span>
            </button>

            {/* Login */}
            <button
              onClick={onOpenLogin}
              className="px-4 py-2 text-sm font-semibold text-[#0F172A] hover:text-[#F08B34] transition-colors"
            >
              Login
            </button>

            {/* Primary CTA Button (Matching Screenshot orange CTA) */}
            <a
              href="#courses"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#F08B34] text-white font-semibold text-sm shadow-md hover:bg-[#D9741E] transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore courses</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center md:hidden gap-2">
            <button
              onClick={onOpenCourseSearch}
              className="p-2 text-slate-700 hover:text-[#F08B34]"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-800 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#FAF8F3] border-b border-amber-900/10 px-4 pt-2 pb-6 space-y-3 shadow-lg overflow-hidden"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (link.action) link.action();
                  }}
                  className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-[#F08B34]/10 hover:text-[#F08B34] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full text-center py-2.5 rounded-lg border border-slate-300 font-semibold text-slate-800 hover:border-[#F08B34]"
              >
                Login
              </button>
              <a
                href="#courses"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-lg bg-[#F08B34] font-semibold text-white shadow-md hover:bg-[#D9741E]"
              >
                Explore courses
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
