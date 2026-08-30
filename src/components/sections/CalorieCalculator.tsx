import React, { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';

export const CalorieCalculator: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  const [age, setAge] = useState<number>(25);

  const [heightCm, setHeightCm] = useState<number>(175);
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(9);

  const [weightKg, setWeightKg] = useState<number>(75);
  const [weightLbs, setWeightLbs] = useState<number>(165);

  const [activityMultiplier, setActivityMultiplier] = useState<number>(1.55);
  const [goal, setGoal] = useState<'cut' | 'maintain' | 'bulk'>('maintain');

  const [bmr, setBmr] = useState<number>(1720);
  const [tdee, setTdee] = useState<number>(2666);
  const [rangeMin, setRangeMin] = useState<number>(2400);
  const [rangeMax, setRangeMax] = useState<number>(2800);
  const [proteinGrams, setProteinGrams] = useState<number>(165);
  const [carbsGrams, setCarbsGrams] = useState<number>(300);
  const [fatsGrams, setFatsGrams] = useState<number>(74);

  const calculateAll = () => {
    const finalWeightKg = unitSystem === 'metric' ? weightKg : weightLbs * 0.453592;
    const finalHeightCm = unitSystem === 'metric' ? heightCm : heightFt * 30.48 + heightIn * 2.54;

    let computedBmr = 10 * finalWeightKg + 6.25 * finalHeightCm - 5 * age;
    computedBmr += gender === 'male' ? 5 : -161;

    let computedTdee = computedBmr * activityMultiplier;

    let targetCalories = computedTdee;
    if (goal === 'cut') targetCalories -= 500;
    if (goal === 'bulk') targetCalories += 400;

    const roundedBmr = Math.round(computedBmr);
    const roundedTdee = Math.round(targetCalories);

    setBmr(roundedBmr);
    setTdee(roundedTdee);
    setRangeMin(Math.round(roundedTdee - 150));
    setRangeMax(Math.round(roundedTdee + 150));

    const p = Math.round(finalWeightKg * 2.2);
    const f = Math.round((roundedTdee * 0.25) / 9);
    const c = Math.max(50, Math.round((roundedTdee - (p * 4 + f * 9)) / 4));

    setProteinGrams(p);
    setFatsGrams(f);
    setCarbsGrams(c);
  };

  useEffect(() => {
    calculateAll();
  }, [gender, unitSystem, age, heightCm, heightFt, heightIn, weightKg, weightLbs, activityMultiplier, goal]);

  return (
    <section id="calculator" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/5">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] text-xs font-mono uppercase tracking-widest">
          // Bio-Metabolic Telemetry
        </div>
        <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
          KNOW YOUR <span className="text-[#ccff00]">NUMBERS.</span>
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base">
          Understand your estimated daily energy needs and build a smarter, measurable fitness routine with scientific accuracy.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-[#101015]/90 border border-white/10 rounded-[2rem] p-6 sm:p-10 backdrop-blur-xl shadow-2xl flex flex-col justify-between">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                  Gender
                </label>
                <div className="grid grid-cols-2 gap-2 bg-black/60 p-1 rounded-xl border border-white/10">
                  <button
                    type="button"
                    onClick={() => setGender('male')}
                    className={`py-2 text-xs font-mono font-bold uppercase rounded-lg transition ${
                      gender === 'male' ? 'bg-[#ccff00] text-black shadow' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Male
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('female')}
                    className={`py-2 text-xs font-mono font-bold uppercase rounded-lg transition ${
                      gender === 'female' ? 'bg-[#ccff00] text-black shadow' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Female
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                  Unit System
                </label>
                <div className="grid grid-cols-2 gap-2 bg-black/60 p-1 rounded-xl border border-white/10">
                  <button
                    type="button"
                    onClick={() => setUnitSystem('metric')}
                    className={`py-2 text-xs font-mono font-bold uppercase rounded-lg transition ${
                      unitSystem === 'metric' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Metric (cm/kg)
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnitSystem('imperial')}
                    className={`py-2 text-xs font-mono font-bold uppercase rounded-lg transition ${
                      unitSystem === 'imperial' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Imperial (ft/lbs)
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                  Age (Years)
                </label>
                <input
                  type="number"
                  min="14"
                  max="90"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value) || 0)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm focus:border-[#ccff00] outline-none"
                />
              </div>

              {unitSystem === 'metric' ? (
                <div>
                  <label className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    min="100"
                    max="240"
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value) || 0)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm focus:border-[#ccff00] outline-none"
                  />
                </div>
              ) : (
                <div>
                  <label className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                    Height (ft & in)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="ft"
                      value={heightFt}
                      onChange={(e) => setHeightFt(Number(e.target.value) || 0)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-3 text-white font-mono text-sm focus:border-[#ccff00] outline-none"
                    />
                    <input
                      type="number"
                      placeholder="in"
                      value={heightIn}
                      onChange={(e) => setHeightIn(Number(e.target.value) || 0)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-3 text-white font-mono text-sm focus:border-[#ccff00] outline-none"
                    />
                  </div>
                </div>
              )}

              {unitSystem === 'metric' ? (
                <div>
                  <label className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    min="35"
                    max="220"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value) || 0)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm focus:border-[#ccff00] outline-none"
                  />
                </div>
              ) : (
                <div>
                  <label className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                    Weight (lbs)
                  </label>
                  <input
                    type="number"
                    min="70"
                    max="450"
                    value={weightLbs}
                    onChange={(e) => setWeightLbs(Number(e.target.value) || 0)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm focus:border-[#ccff00] outline-none"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                Activity Level
              </label>
              <select
                value={activityMultiplier}
                onChange={(e) => setActivityMultiplier(Number(e.target.value))}
                className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-xs sm:text-sm focus:border-[#ccff00] outline-none"
              >
                <option value={1.2}>Sedentary (Desk Job, little or no exercise)</option>
                <option value={1.375}>Lightly Active (1–3 training sessions/week)</option>
                <option value={1.55}>Moderately Active (3–5 heavy sessions/week)</option>
                <option value={1.725}>Very Active (6–7 intense workouts/week)</option>
                <option value={1.9}>Extremely Active (Athletic doubles / 2x daily)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-2">
                Strategic Fitness Goal
              </label>
              <div className="grid grid-cols-3 gap-2 bg-black/60 p-1.5 rounded-xl border border-white/10">
                <button
                  type="button"
                  onClick={() => setGoal('cut')}
                  className={`py-2.5 text-xs font-mono font-bold uppercase rounded-lg transition ${
                    goal === 'cut' ? 'bg-[#ccff00] text-black shadow' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Fat Loss
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('maintain')}
                  className={`py-2.5 text-xs font-mono font-bold uppercase rounded-lg transition ${
                    goal === 'maintain' ? 'bg-white text-black shadow' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Maintain
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('bulk')}
                  className={`py-2.5 text-xs font-mono font-bold uppercase rounded-lg transition ${
                    goal === 'bulk' ? 'bg-[#ccff00] text-black shadow' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Build Muscle
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={calculateAll}
            className="w-full mt-8 bg-[#ccff00] hover:bg-lime-300 text-black py-4 rounded-xl font-mono font-bold uppercase tracking-widest text-xs transition shadow-lg shadow-[#ccff00]/25"
          >
            Calculate My Results
          </button>
        </div>

        <div className="lg:col-span-5 bg-[#121218]/90 border border-[#ccff00]/30 rounded-[2rem] p-6 sm:p-10 backdrop-blur-xl shadow-2xl flex flex-col justify-between">
          <div className="space-y-6">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold block">
              // Personalized Metabolic Breakdown
            </span>

            <div className="bg-black/60 p-6 rounded-2xl border border-white/10">
              <span className="text-xs font-mono text-[#ccff00] uppercase font-bold block">Estimated Daily TDEE Target</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl font-black text-white font-mono tracking-tight">{tdee.toLocaleString()}</span>
                <span className="text-xs font-mono text-neutral-400">kcal/day</span>
              </div>
              <p className="text-[11px] text-neutral-400 font-mono mt-2">
                Suggested range: <span className="text-white font-bold">{rangeMin.toLocaleString()} – {rangeMax.toLocaleString()}</span> kcal/day
              </p>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-neutral-400 block">Basal Metabolic Rate (BMR)</span>
                <span className="text-xl font-bold text-white font-mono">{bmr.toLocaleString()} kcal/day</span>
              </div>
              <Flame className="w-6 h-6 text-[#ccff00]" />
            </div>

            <div className="space-y-3 font-mono">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 block">
                Target Macronutrient Partitioning
              </span>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-neutral-400">Protein (2.2g/kg)</span>
                  <span className="text-[#ccff00] font-bold">{proteinGrams}g</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#ccff00] h-full w-[35%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-neutral-400">Carbohydrates</span>
                  <span className="text-white font-bold">{carbsGrams}g</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-white h-full w-[45%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-neutral-400">Healthy Fats</span>
                  <span className="text-emerald-400 font-bold">{fatsGrams}g</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[20%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-[10px] text-neutral-500 font-mono leading-relaxed">
              *Disclaimer: This calculator provides estimates for general informational purposes and is not medical or nutritional advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};