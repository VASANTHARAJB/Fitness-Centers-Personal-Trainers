import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/fitnessData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#ccff00] text-xs font-mono uppercase tracking-widest">
          // Member Proof
        </div>
        <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
          REAL PEOPLE. <span className="text-[#ccff00]">REAL PROGRESS.</span>
        </h2>
        <p className="text-neutral-400 text-sm">
          Hear from athletes and members who transformed their baseline with our science-driven community.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((rev, idx) => (
          <motion.div
            key={rev.author}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="p-8 rounded-3xl bg-[#111116] border border-white/10 flex flex-col justify-between hover:border-white/25 transition duration-300 shadow-xl"
          >
            <div className="space-y-4">
              <div className="flex gap-1 text-[#ccff00]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed font-light italic">
                “{rev.quote}”
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/5 flex items-center gap-3.5">
              <img
                src={rev.avatar}
                alt={rev.author}
                className="w-11 h-11 rounded-full object-cover border border-white/20"
              />
              <div>
                <h4 className="text-white font-bold text-sm tracking-tight">{rev.author}</h4>
                <p className="text-[11px] font-mono text-neutral-400">{rev.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};