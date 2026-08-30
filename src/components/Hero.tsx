import React, { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  AnimatePresence
} from 'framer-motion';
import {
  ArrowRight,
  Flame,
  Activity,
  Award,
  Zap,
  ShieldCheck,
  HeartPulse,
  Dumbbell,
  Play,
  RotateCw,
  Sparkles
} from 'lucide-react';

interface DisciplineData {
  id: string;
  tag: string;
  name: string;
  headline: string;
  subtext: string;
  image: string;
  metric1: { label: string; val: string };
  metric2: { label: string; val: string };
  wattage: string;
  accent: string;
}

const DISCIPLINES: DisciplineData[] = [
  {
    id: 'crossfit',
    tag: '01 // HIGH METABOLIC',
    name: 'CrossFit Box',
    headline: 'RAW POWER & ENDURANCE',
    subtext: 'High-volume barbell complexes, gymnastic ring dynamics, and threshold metabolic conditioning.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1400&auto=format&fit=crop',
    metric1: { label: 'Peak Aerobic Load', val: '880 kcal/hr' },
    metric2: { label: 'MetCon Velocity', val: '98.4%' },
    wattage: '420 W',
    accent: '#ccff00'
  },
  {
    id: 'strength',
    tag: '02 // KINEMATIC TENSION',
    name: 'Heavy Hypertrophy',
    headline: 'PROGRESSIVE OVERLOAD',
    subtext: 'Biomechanical precision, Olympic bar trajectories, and calibrated structural muscle hypertrophy.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1400&auto=format&fit=crop',
    metric1: { label: 'Axial Load Limit', val: '320 KG' },
    metric2: { label: 'Neural Activation', val: '96.2%' },
    wattage: '560 W',
    accent: '#ff5500'
  },
  {
    id: 'yoga',
    tag: '03 // DECOMPRESSION',
    name: 'Power Mobility',
    headline: 'FASCIAL RELEASE & FLOW',
    subtext: 'Joint capsule decompression, neuromotor recovery, deep hip mobility, and diaphragmatic breathwork.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1400&auto=format&fit=crop',
    metric1: { label: 'Joint Elasticity', val: '+42%' },
    metric2: { label: 'Heart Rate Balance', val: '64 BPM' },
    wattage: '180 W',
    accent: '#00f0ff'
  },
  {
    id: 'speed',
    tag: '04 // ATHLETIC SPEED',
    name: 'Speed & Agility',
    headline: 'NEURAL REACTIVITY',
    subtext: 'Multi-planar deceleration mechanics, plyometric acceleration, and VO2 max anaerobic intervals.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1400&auto=format&fit=crop',
    metric1: { label: 'Sprint Velocity', val: '31 km/h' },
    metric2: { label: 'Reaction Latency', val: '120 ms' },
    wattage: '610 W',
    accent: '#39ff14'
  }
];

export const Hero: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [interactiveReps, setInteractiveReps] = useState(12);
  const activeDiscipline = DISCIPLINES[activeIdx];

  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Parallax Hooks
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 800], [0, 180]);
  const scaleHero = useTransform(scrollY, [0, 600], [1, 0.93]);
  const opacityHero = useTransform(scrollY, [0, 550], [1, 0.15]);
  const textDriftX = useTransform(scrollY, [0, 800], [0, -140]);

  // 3D Card Tilt Mouse Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), { stiffness: 180, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const pumpRep = () => {
    setInteractiveReps((prev) => prev + 1);
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen pt-28 pb-20 flex flex-col justify-between overflow-hidden bg-[#070709]"
    >
      {/* 1. Ambient Background Laser Grid & Glow Orbs */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[750px] h-[750px] rounded-full blur-[160px] opacity-25 transition-colors duration-1000"
          style={{ backgroundColor: activeDiscipline.accent }}
        ></div>
        <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[140px]"></div>
        
        {/* Subtle SVG Grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.07]" 
          style={{ 
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)`,
            backgroundSize: '60px 60px' 
          }}
        ></div>
      </motion.div>

      {/* 2. Giant Watermark Typography (Counter-scrolling) */}
      <motion.div
        style={{ x: textDriftX }}
        className="absolute top-20 left-0 whitespace-nowrap z-0 pointer-events-none select-none opacity-[0.04] flex gap-12 font-black text-[12vw] tracking-tighter uppercase font-sans text-white leading-none"
      >
        <span>FITFORGE</span>
        <span>//</span>
        <span>KINETIC</span>
        <span>//</span>
        <span>ATHLETICS</span>
      </motion.div>

      {/* 3. Main Foreground Content */}
      <motion.div
        style={{ scale: scaleHero, opacity: opacityHero }}
        className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 w-full my-auto"
      >
        {/* Top Telemetry Ticker Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-5 mb-10 text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ccff00] animate-ping"></span>
            <span className="text-white font-bold uppercase tracking-widest">
              Biomechanical Architecture &bull; Studio Grid v2.6
            </span>
          </div>

          {/* Interactive Discipline Switcher Buttons */}
          <div className="flex flex-wrap gap-2">
            {DISCIPLINES.map((disc, index) => (
              <button
                key={disc.id}
                onClick={() => setActiveIdx(index)}
                className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeIdx === index
                    ? 'bg-white text-black shadow-lg shadow-white/20'
                    : 'bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {disc.name}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Kinetic Text Engine */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold text-neutral-300">
              <span className="text-[#ccff00]">{activeDiscipline.tag}</span>
              <span className="text-neutral-600">&bull;</span>
              <span>7-Day Zero Cost Pass</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDiscipline.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45 }}
                className="space-y-4"
              >
                <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tight text-white leading-[0.92]">
                  BUILD STRONGER. <br />
                  <span
                    className="text-transparent bg-clip-text bg-gradient-to-r"
                    style={{
                      backgroundImage: `linear-gradient(to right, ${activeDiscipline.accent}, #ffffff)`
                    }}
                  >
                    {activeDiscipline.headline}
                  </span>
                </h1>

                <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-normal max-w-lg">
                  {activeDiscipline.subtext}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CTAs with Dynamic Glow */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#trial"
                className="bg-[#ccff00] hover:bg-lime-300 text-black px-8 py-4 rounded-xl font-extrabold text-xs uppercase tracking-widest transition duration-300 shadow-[0_0_30px_rgba(204,255,0,0.35)] flex items-center justify-center gap-2 transform active:scale-95 cursor-pointer"
              >
                <span>Claim VIP 7-Day Pass</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#calculator"
                className="bg-white/5 hover:bg-white/10 border border-white/15 text-white px-7 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition duration-300 backdrop-blur-md flex items-center justify-center gap-2"
              >
                <Flame className="w-4 h-4 text-[#ccff00]" />
                <span>Calculate Daily BMR</span>
              </a>
            </div>

            {/* Live Interactive Workout Trigger HUD */}
            <div className="pt-6 border-t border-white/10 flex items-center gap-6">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase text-neutral-400 font-bold block">
                  Virtual Kinetic Output
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black font-mono text-white">{interactiveReps}</span>
                  <span className="text-xs font-mono text-[#ccff00]">COMPLETED REPS</span>
                </div>
              </div>

              <button
                onClick={pumpRep}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-[#ccff00] text-white hover:text-black font-mono font-bold text-xs uppercase tracking-wider transition flex items-center gap-2 border border-white/10 shadow-lg active:scale-95 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Pump Rep (+1)</span>
              </button>
            </div>
          </div>

          {/* Right Column: 3D Holographic Stage with Tilt Physics */}
          <div className="lg:col-span-6 flex items-center justify-center perspective-[1200px]">
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d'
              }}
              className="relative w-full max-w-lg aspect-[4/4.8] rounded-[2.5rem] bg-[#111116] border border-white/15 p-4 shadow-2xl group cursor-grab active:cursor-grabbing"
            >
              {/* Image Container with Dynamic Transition */}
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeDiscipline.image}
                    src={activeDiscipline.image}
                    alt={activeDiscipline.name}
                    initial={{ opacity: 0, scale: 1.15 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full object-cover filter contrast-125 brightness-90 group-hover:scale-105 transition duration-700"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-black/30 to-transparent"></div>

                {/* Floating HUD Widget 1: Top Left */}
                <div
                  style={{ transform: 'translateZ(40px)' }}
                  className="absolute top-5 left-5 bg-black/75 backdrop-blur-xl border border-white/15 px-3.5 py-2 rounded-2xl flex items-center gap-2.5 shadow-xl"
                >
                  <Activity className="w-4 h-4 text-[#ccff00]" />
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-white">
                    {activeDiscipline.name}
                  </span>
                </div>

                {/* Floating HUD Widget 2: Top Right (Watts) */}
                <div
                  style={{ transform: 'translateZ(50px)' }}
                  className="absolute top-5 right-5 bg-black/75 backdrop-blur-xl border border-[#ccff00]/40 px-3 py-1.5 rounded-xl font-mono text-[10px] font-bold text-[#ccff00] shadow-lg"
                >
                  ⚡ {activeDiscipline.wattage} OUTPUT
                </div>

                {/* Floating HUD Card 3: Bottom Full Telemetry Matrix */}
                <div
                  style={{ transform: 'translateZ(60px)' }}
                  className="absolute bottom-5 left-5 right-5 p-5 rounded-2xl bg-[#0e0e13]/90 backdrop-blur-2xl border border-white/15 shadow-2xl space-y-3"
                >
                  <div className="flex justify-between items-center text-xs font-mono pb-2 border-b border-white/10">
                    <span className="text-neutral-400 uppercase">Live Performance Array</span>
                    <span className="text-[#ccff00] font-bold">CALIBRATED</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-neutral-400 block">
                        {activeDiscipline.metric1.label}
                      </span>
                      <span className="text-xl font-black font-mono text-white">
                        {activeDiscipline.metric1.val}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-neutral-400 block">
                        {activeDiscipline.metric2.label}
                      </span>
                      <span className="text-xl font-black font-mono text-[#ccff00]">
                        {activeDiscipline.metric2.val}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Outer Aura Glow */}
              <div
                className="absolute -inset-2 rounded-[2.8rem] blur-2xl opacity-40 transition-colors duration-700 pointer-events-none -z-10"
                style={{ backgroundColor: activeDiscipline.accent }}
              ></div>
            </motion.div>
          </div>

        </div>
      </motion.div>

      {/* 4. Bottom Hero Micro-Badges */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full pt-10 border-t border-white/5 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#ccff00]" />
            <span>Eleiko & Rogue Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#ccff00]" />
            <span>Mifflin-St Jeor Engine</span>
          </div>
          <div className="flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-[#ccff00]" />
            <span>NormaTec Recovery Suites</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#ccff00]" />
            <span>Master Coach Onboarding</span>
          </div>
        </div>
      </div>
    </section>
  );
};