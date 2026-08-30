import React from 'react';
import { Zap } from 'lucide-react';

const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/10 text-neutral-400 font-sans text-xs">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#ccff00] flex items-center justify-center text-black font-black">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <span className="font-extrabold text-xl tracking-tighter text-white">
              FIT<span className="text-[#ccff00]">FORGE</span>
            </span>
          </div>
          <p className="text-xs text-neutral-400 max-w-sm leading-relaxed font-light">
            Modern fitness experiences built for stronger bodies, smarter training, and healthier lifestyles across CrossFit, strength, yoga, and athletic conditioning.
          </p>
          <div className="flex gap-3 pt-2 text-white">
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#ccff00] hover:text-black flex items-center justify-center transition">
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#ccff00] hover:text-black flex items-center justify-center transition">
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#ccff00] hover:text-black flex items-center justify-center transition">
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#ccff00] hover:text-black flex items-center justify-center transition">
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="space-y-3 font-mono">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">Explore</h4>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-white transition">Home</a></li>
            <li><a href="#programs" className="hover:text-white transition">Programs</a></li>
            <li><a href="#trainers" className="hover:text-white transition">Trainers</a></li>
            <li><a href="#calculator" className="hover:text-white transition">Calculator</a></li>
          </ul>
        </div>

        <div className="space-y-3 font-mono">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">Fitness</h4>
          <ul className="space-y-2">
            <li><a href="#programs" className="hover:text-white transition">Strength Training</a></li>
            <li><a href="#programs" className="hover:text-white transition">Personal Training</a></li>
            <li><a href="#programs" className="hover:text-white transition">Mobility & Yoga</a></li>
            <li><a href="#programs" className="hover:text-white transition">CrossFit Box</a></li>
          </ul>
        </div>

        <div className="space-y-3 font-mono">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">Support</h4>
          <ul className="space-y-2">
            <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
            <li><a href="#trial" className="hover:text-white transition">Contact Us</a></li>
            <li><a href="#trial" className="hover:text-white transition">Free Trial Pass</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[11px] text-neutral-500">
        <span>&copy; 2026 FITFORGE PERFORMANCE. All rights reserved.</span>
        <span>ENGINEERED FOR PEAK HUMAN ATHLETICS.</span>
      </div>
    </footer>
  );
};