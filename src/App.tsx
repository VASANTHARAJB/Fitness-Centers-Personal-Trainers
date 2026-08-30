import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustMarquee } from './components/TrustMarquee';
import { FitnessCategories } from './components/sections/FitnessCategories';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { CalorieCalculator } from './components/sections/CalorieCalculator';
import { FitnessGoals } from './components/sections/FitnessGoals';
import { Trainers } from './components/sections/Trainers';
import { Statistics } from './components/sections/Statistics';
import { TrialForm } from './components/sections/TrialForm';
import { Testimonials } from './components/sections/Testimonials';
import { FAQ } from './components/sections/FAQ';
import { FinalCTA } from './components/sections/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#08080c] text-[#f5f5f7] selection:bg-[#ccff00] selection:text-black font-sans antialiased overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <TrustMarquee />
        <FitnessCategories />
        <ExperienceSection />
        <CalorieCalculator />
        <FitnessGoals />
        <Trainers />
        <Statistics />
        <TrialForm />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />

      <div className="lg:hidden fixed bottom-0 left-0 w-full p-4 bg-[#08080c]/95 backdrop-blur-xl border-t border-white/10 z-40">
        <a
          href="#trial"
          className="w-full block text-center bg-[#ccff00] text-black font-extrabold py-3.5 rounded-xl uppercase tracking-wider text-xs shadow-lg shadow-[#ccff00]/30"
        >
          Claim 7-Day Free Trial
        </a>
      </div>
    </div>
  );
}