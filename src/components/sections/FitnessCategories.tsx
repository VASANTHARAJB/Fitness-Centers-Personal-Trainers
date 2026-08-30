import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FITNESS_PILLARS } from '../../data/fitnessData';

export const FitnessCategories: React.FC = () => {
  return (
    <section id="programs" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#ccff00] text-xs font-mono uppercase tracking-widest">
          // Disciplines & Ecosystem
        </div>
        <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
          YOUR FITNESS. YOUR PERFORMANCE. <span className="text-[#ccff00]">YOUR WAY.</span>
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
          Whether you run a high-performance CrossFit box, a boutique yoga studio, a personal training business, or a strength and conditioning facility, create an experience that keeps your clients motivated and moving forward.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {FITNESS_PILLARS.map((pillar, idx) => {
          const IconComp = pillar.icon;
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl overflow-hidden bg-[#111116] border border-white/10 p-6 flex flex-col justify-between hover:border-[#ccff00]/50 transition-all duration-300 shadow-xl"
            >
              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#ccff00] group-hover:bg-[#ccff00] group-hover:text-black transition duration-300">
                  <IconComp className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase">
                    {pillar.subtitle}
                  </span>
                  <h3 className="text-2xl font-black uppercase text-white tracking-tight">{pillar.title}</h3>
                </div>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">{pillar.description}</p>
              </div>

              <div className="relative z-10 pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                <a
                  href="#trial"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-white group-hover:text-[#ccff00] transition"
                >
                  <span>Explore Track</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </a>
              </div>

              <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition duration-500">
                <img src={pillar.image} alt={pillar.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-[#111116]/80 to-transparent"></div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};