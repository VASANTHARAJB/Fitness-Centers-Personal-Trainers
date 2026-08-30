import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { EXPERIENCE_FEATURES } from '../../data/fitnessData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative rounded-[2.5rem] overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl aspect-[4/4.5]">
            <img
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop"
              alt="Elite Performance Environment"
              className="w-full h-full object-cover object-center filter contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>

            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-[#0e0e13]/85 backdrop-blur-xl border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#ccff00] font-bold block">Biomechanical Studio</span>
                <span className="text-lg font-black text-white uppercase tracking-tight">Structured Periodization</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#ccff00] flex items-center justify-center text-black">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] text-xs font-mono uppercase tracking-widest">
            // Train Smarter
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-tight">
            TURN EVERY WORKOUT INTO <span className="text-[#ccff00]">PROGRESS.</span>
          </h2>

          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Random workouts yield random results. Structured training, nutritional awareness, and continuous metric tracking give you the objective roadmap to break plateaus and sustain lifetime athletic performance.
          </p>

          <div className="space-y-3.5 pt-2">
            {EXPERIENCE_FEATURES.map((feature, i) => (
              <div key={i} className="flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-[#ccff00]/20 text-[#ccff00] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-xs sm:text-sm text-neutral-300 font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <a
              href="#trial"
              className="inline-flex items-center gap-3 bg-white hover:bg-[#ccff00] text-black px-8 py-4 rounded-xl font-extrabold text-xs uppercase tracking-widest transition duration-300 shadow-xl"
            >
              <span>Explore Fitness Track</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};