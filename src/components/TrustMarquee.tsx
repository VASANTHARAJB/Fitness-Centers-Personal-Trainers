import React from 'react';
import { MARQUEE_WORDS } from '../data/fitnessData';

export const TrustMarquee: React.FC = () => {
  return (
    <div className="relative py-6 bg-black border-y border-white/10 overflow-hidden select-none">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#08080c] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#08080c] to-transparent z-10 pointer-events-none"></div>

      <div className="flex w-max animate-marquee space-x-8">
        {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, index) => (
          <div key={index} className="flex items-center gap-8 text-neutral-400 font-mono text-sm sm:text-base font-bold uppercase tracking-[0.25em]">
            <span className="hover:text-[#ccff00] transition duration-200">{word}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]/60"></span>
          </div>
        ))}
      </div>
    </div>
  );
};