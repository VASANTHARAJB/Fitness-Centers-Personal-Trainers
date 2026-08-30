import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { COACHES } from '../../data/fitnessData';

export const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#ccff00] text-xs font-mono uppercase tracking-widest">
          // Master Instructors
        </div>
        <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
          COACHING THAT <span className="text-[#ccff00]">MOVES YOU FORWARD.</span>
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base font-normal">
          Learn under world-class coaches committed to your safety, biomechanics, and continuous personal records.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {COACHES.map((coach, idx) => (
          <motion.div
            key={coach.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="group rounded-3xl overflow-hidden bg-[#111116] border border-white/10 hover:border-[#ccff00]/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
          >
            <div className="h-80 relative overflow-hidden">
              <img
                src={coach.image}
                alt={coach.name}
                className="w-full h-full object-cover object-top filter grayscale contrast-125 group-hover:scale-105 group-hover:grayscale-0 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-transparent to-transparent"></div>
              <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase text-[#ccff00] border border-[#ccff00]/30">
                {coach.role}
              </span>
            </div>

            <div className="p-6 space-y-3">
              <h3 className="text-2xl font-black uppercase text-white tracking-tight">{coach.name}</h3>
              <p className="text-xs font-mono text-[#ccff00] font-bold uppercase">{coach.specialties}</p>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{coach.bio}</p>
              <div className="pt-3 border-t border-white/5 flex justify-between items-center text-neutral-400">
                <span className="text-[10px] font-mono uppercase">Book 1-on-1 Consult</span>
                <a href="#trial" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[#ccff00] hover:text-black transition">
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};