import React from 'react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="relative rounded-[3rem] overflow-hidden bg-black border border-white/15 p-10 sm:p-20 text-center shadow-2xl">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1400&auto=format&fit=crop"
            alt="Gym Studio"
            className="w-full h-full object-cover filter contrast-125 opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-black/80 to-[#08080c]"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#ccff00] font-bold">
            // Begin Your Evolution
          </span>

          <h2 className="text-5xl sm:text-7xl font-black uppercase tracking-tight text-white leading-none">
            READY TO GET <span className="text-[#ccff00]">STRONGER?</span>
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light max-w-xl mx-auto">
            Start your fitness journey today and take the first step toward better performance, sustainable habits, and a stronger you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="#trial"
              className="w-full sm:w-auto bg-[#ccff00] hover:bg-lime-300 text-black px-8 py-4 rounded-xl font-extrabold text-xs uppercase tracking-widest transition duration-300 shadow-[0_0_35px_rgba(204,255,0,0.35)]"
            >
              Claim 7-Day Free Trial
            </a>
            <a
              href="#calculator"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition duration-300"
            >
              Calculate Calories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};