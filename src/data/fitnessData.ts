import { Flame, HeartPulse, Activity, Dumbbell, User, Award } from 'lucide-react';

export const MARQUEE_WORDS = [
  'CROSSFIT',
  'STRENGTH',
  'YOGA',
  'PERSONAL TRAINING',
  'FITNESS COACHING',
  'PERFORMANCE',
  'WELLNESS',
  'OLYMPIC LIFTING',
  'RECOVERY'
];

export const FITNESS_PILLARS = [
  {
    title: 'CrossFit Boxes',
    subtitle: 'COMMUNITY & INTENSITY',
    description: 'Build stronger communities and keep members engaged with high-intensity metabolic conditioning and Olympic lifting.',
    icon: Flame,
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Yoga Studios',
    subtitle: 'MINDFUL MOVEMENT',
    description: 'Create a calm, welcoming environment that supports axial decompression, joint mobility, flexibility, and recovery.',
    icon: HeartPulse,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Personal Trainers',
    subtitle: 'CUSTOMIZED PROGRAMMING',
    description: 'Manage every client’s individual progress with personalized periodization, macro nutrition targets, and continuous accountability.',
    icon: Activity,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Strength Coaches',
    subtitle: 'PEAK ATHLETIC OUTPUT',
    description: 'Help competitive athletes and lifting enthusiasts build maximum raw power, velocity, and injury-resilient biomechanics.',
    icon: Dumbbell,
    image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=800&auto=format&fit=crop'
  }
];

export const EXPERIENCE_FEATURES = [
  'Personalized training approach tailored to individual metabolic profiles',
  'Precision performance tracking with volume and load metrics',
  'Evidence-based nutrition awareness and macro partitioning',
  'Progressive overload and compound strength development',
  'Better workout consistency and neuromuscular recovery protocols'
];

export const FITNESS_GOALS = [
  {
    title: 'BUILD STRENGTH',
    description: 'Increase mechanical tension, improve bar trajectories, and develop peak functional strength.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    tag: 'Compound Lifting'
  },
  {
    title: 'LOSE BODY FAT',
    description: 'Build sustainable metabolic conditioning, optimize daily caloric burn, and preserve lean tissue.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop',
    tag: 'Metabolic Conditioning'
  },
  {
    title: 'IMPROVE FITNESS',
    description: 'Expand your anaerobic threshold, increase VO2 max, and build high-work-capacity endurance.',
    image: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?q=80&w=800&auto=format&fit=crop',
    tag: 'Aerobic Capacity'
  },
  {
    title: 'BUILD MUSCLE',
    description: 'Target structural hypertrophy with calibrated sets, proper rest intervals, and volume overload.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop',
    tag: 'Hypertrophy'
  },
  {
    title: 'IMPROVE MOBILITY',
    description: 'Decompress joints, optimize spinal mechanics, reduce injury vulnerability, and move without pain.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop',
    tag: 'Fascial Recovery'
  }
];

export const COACHES = [
  {
    name: 'Marcus Vance',
    role: 'STRENGTH COACH',
    specialties: 'Strength • Conditioning • Performance',
    bio: 'Former collegiate athlete specializing in explosive barbell biomechanics and powerlifting periodization.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop'
  },
  {
    name: 'Elena Rostova',
    role: 'PERSONAL TRAINER',
    specialties: 'Personalized Training • Nutrition • Accountability',
    bio: 'Certified strength and sports nutritionist dedicated to sustainable body recomposition and high-energy conditioning.',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop'
  },
  {
    name: 'David Thorne',
    role: 'YOGA COACH',
    specialties: 'Mobility • Mindfulness • Flexibility',
    bio: '500-hour master yogi focusing on joint mobility, athletic recovery, fascial release, and breath control.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop'
  }
];

export const STATISTICS_DATA = [
  { value: '10K+', label: 'Workouts Completed', icon: Dumbbell },
  { value: '2.5K+', label: 'Fitness Members', icon: User },
  { value: '500+', label: 'Training Programs', icon: Activity },
  { value: '98%', label: 'Client Satisfaction', icon: Award }
];

export const TESTIMONIALS = [
  {
    quote: 'The training experience completely changed the way I approach fitness. The structure, periodic testing, and coaches keep me motivated every week.',
    author: 'Alex Morgan',
    role: 'CrossFit Athlete & Member',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    quote: 'As someone with lower back history, the mobility and yoga programming relieved my chronic stiffness while allowing me to deadlift heavy again.',
    author: 'Jordan Sterling',
    role: 'Strength Enthusiast',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    quote: 'The personalized nutrition targets and progressive overload structure helped me drop 8% body fat while hitting PRs across all my lifts.',
    author: 'Samantha Hayes',
    role: 'Personal Training Client',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop'
  }
];

export const FAQS = [
  {
    q: 'What does the 7-day free trial include?',
    a: 'The 7-day trial grants unlimited access to our strength floor, all scheduled CrossFit metcon batches, power yoga recovery classes, locker amenities, and one complimentary 1-on-1 coach assessment.'
  },
  {
    q: 'Is the calorie calculator free?',
    a: 'Yes, our Mifflin-St Jeor metabolic calculator is 100% free and always accessible for planning your caloric intake and macronutrient splits.'
  },
  {
    q: 'Do you offer personal training?',
    a: 'Absolutely. We offer dedicated 1-on-1 personal training packages with customized programming, video form reviews, and nutritional accountability.'
  },
  {
    q: 'Do you work with beginners?',
    a: 'Yes. Over 40% of our members start with zero prior barbell or gym experience. Every beginner undergoes movement screening and technique scaling.'
  },
  {
    q: 'Can I join if I have never trained before?',
    a: 'Of course! Our coaching staff adapts every movement, load, and range of motion to your current baseline to ensure safe, progressive adaptation.'
  },
  {
    q: 'Do you offer CrossFit and strength training?',
    a: 'Yes, we provide fully equipped Eleiko and Rogue weightlifting bays, competition barbells, bumper plates, gymnastics rigs, and high-wattage air ergometers.'
  },
  {
    q: 'Do you offer yoga and mobility programs?',
    a: 'Yes, our dedicated Zenith Sanctum studio hosts heated and non-heated vinyasa yoga, active recovery, and deep myofascial decompression sessions.'
  }
];