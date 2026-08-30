import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

export const TrialForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Build Strength & Power');
  const [trainingType, setTrainingType] = useState('CrossFit & High Intensity');
  const [location, setLocation] = useState('Downtown Performance Center');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please provide a valid email address.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  return (
    <section id="trial" className="py-28 px-6 sm:px-8 max-w-5xl mx-auto border-t border-white/5">
      <div className="relative rounded-[2.5rem] bg-[#101015] border border-[#ccff00]/30 p-8 sm:p-14 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ccff00]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] text-xs font-mono uppercase tracking-widest">
            // Zero-Cost Onboarding
          </div>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            YOUR NEXT 7 DAYS <span className="text-[#ccff00]">START HERE.</span>
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm font-normal">
            Experience a smarter approach to training with our 7-day all-access trial pass. No commitments, no hidden fees.
          </p>
        </div>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 sm:p-12 bg-black/80 rounded-3xl border border-[#ccff00] text-center space-y-4 max-w-lg mx-auto"
          >
            <div className="w-16 h-16 rounded-full bg-[#ccff00]/20 text-[#ccff00] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-black text-white uppercase tracking-tight">You’re In! 🎉</h3>
            <p className="text-sm text-neutral-300 leading-relaxed font-light">
              Your 7-day free trial pass request has been confirmed. Our performance concierge team will reach out via WhatsApp/Phone shortly with your digital access pass.
            </p>
            <button
              onClick={() => {
                setSuccess(false);
                setFullName('');
                setEmail('');
                setPhone('');
                setMessage('');
              }}
              className="mt-4 px-6 py-3 bg-[#ccff00] text-black font-mono font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-lime-300 transition"
            >
              Submit Another Request
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl mx-auto font-mono text-xs">
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center font-sans">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-2 font-bold">
                  Full Name <span className="text-[#ccff00]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Alex Mercer"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-neutral-600 focus:border-[#ccff00] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-2 font-bold">
                  Email Address <span className="text-[#ccff00]">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="alex@fitness.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-neutral-600 focus:border-[#ccff00] outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-2 font-bold">
                  Phone Number <span className="text-[#ccff00]">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-neutral-600 focus:border-[#ccff00] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-2 font-bold">
                  Primary Fitness Goal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:border-[#ccff00] outline-none"
                >
                  <option>Build Strength & Functional Power</option>
                  <option>Sustainable Fat Loss & Shred</option>
                  <option>Improve Mobility & Recovery</option>
                  <option>Muscle Hypertrophy</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-2 font-bold">
                  Preferred Training Discipline
                </label>
                <select
                  value={trainingType}
                  onChange={(e) => setTrainingType(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:border-[#ccff00] outline-none"
                >
                  <option>CrossFit & High Intensity</option>
                  <option>Power Yoga & Mobility</option>
                  <option>Plate-Loaded Hypertrophy</option>
                  <option>1-on-1 Personal Training</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-2 font-bold">
                  Preferred Facility Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white focus:border-[#ccff00] outline-none"
                  >
                    <option>Downtown Performance Hub</option>
                    <option>West End Strength Lab</option>
                    <option>Sanctum Yoga & Wellness</option>
                    <option>Virtual Hybrid Coaching</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-2 font-bold">
                Additional Notes / Injuries (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Let us know if you have prior injuries or specific target milestones..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:border-[#ccff00] outline-none resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#ccff00] hover:bg-lime-300 text-black py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition duration-300 shadow-xl shadow-[#ccff00]/30 flex items-center justify-center gap-2 mt-4 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing VIP Pass...</span>
                </>
              ) : (
                <>
                  <span>Claim My 7-Day Free Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};