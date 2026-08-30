import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Programs', href: '#programs' },
    { name: 'Experience', href: '#experience' },
    { name: 'Calculator', href: '#calculator' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Free Trial', href: '#trial' },
    { name: 'FAQ', href: '#faq' }
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#08080c]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleScrollTo(e, '#home')}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-[#ccff00] flex items-center justify-center text-black shadow-[0_0_20px_rgba(204,255,0,0.4)] group-hover:scale-105 transition duration-300">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <span className="font-extrabold text-2xl tracking-tighter text-white font-sans">
            FIT<span className="text-[#ccff00]">FORGE</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.18em] text-neutral-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="hover:text-[#ccff00] transition duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#trial"
            onClick={(e) => handleScrollTo(e, '#trial')}
            className="relative group overflow-hidden rounded-xl p-[1px] font-bold text-xs uppercase tracking-widest"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#ccff00] to-emerald-400 group-hover:opacity-90 transition"></span>
            <span className="relative block px-6 py-3 rounded-[11px] bg-black text-white group-hover:bg-transparent group-hover:text-black transition duration-300">
              Get Started
            </span>
          </a>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:text-[#ccff00] transition"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0a0a0f] border-b border-white/10 px-6 py-6 shadow-2xl"
          >
            <div className="flex flex-col gap-4 font-mono text-sm font-semibold uppercase tracking-wider">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-neutral-300 hover:text-[#ccff00] py-2 transition"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#trial"
                onClick={(e) => handleScrollTo(e, '#trial')}
                className="mt-2 text-center bg-[#ccff00] text-black font-bold py-3.5 rounded-xl uppercase tracking-wider text-xs shadow-lg shadow-[#ccff00]/30"
              >
                Get Started &bull; Free Pass
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};