import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FITNESS_GOALS } from '../../data/fitnessData';

export const FitnessGoals: React.FC = () => {
  return (
    <section className="py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#ccff00] text-xs font-mono uppercase tracking-widest mb-3">
            // Targeted Outcomes
          </div>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            WHAT’S YOUR <span className="text-[#ccff00]">NEXT GOAL?</span>
          </h2>
        </div>
        <p className="text-neutral-400 text-sm max-w-md font-normal leading-relaxed">
          Select a targeted athletic pathway designed to transform your performance with measured progression.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FITNESS_GOALS.map((g, idx) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ y: -8 }}
            className={`group relative rounded-3xl overflow-hidden min-h-[380px] p-8 flex flex-col justify-between border border-white/10 hover:border-[#ccff00] transition-all duration-500 shadow-2xl ${
              idx === 0 ? 'lg:col-span-2' : ''
            }`}
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img
                src={g.image}
                alt={g.title}
                className="w-full h-full object-cover object-center filter grayscale contrast-125 group-hover:scale-110 group-hover:grayscale-0 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-[#08080c]/80 to-transparent"></div>
            </div>

            <div className="relative z-10">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-black/60 border border-white/15 text-[#ccff00] backdrop-blur-md">
                {g.tag}
              </span>
            </div>

            <div className="relative z-10 space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight group-hover:text-[#ccff00] transition">
                {g.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed max-w-lg">{g.description}</p>
              <div className="pt-2 flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#ccff00]">
                <span>Start Training</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};