export interface Trainer {
  name: string;
  role: string;
  bio: string;
  image: string;
  specialties: string[];
}

export interface Plan {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface Transformation {
  name: string;
  duration: string;
  result: string;
  image: string;
  quote: string;
}

export const trainers: Trainer[] = [
  {
    name: 'Marcus Steel',
    role: 'Head Strength Coach',
    bio: 'Former Olympic lifter with 12 years of elite coaching experience.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&q=80',
    specialties: ['Powerlifting', 'Hypertrophy', 'Mobility'],
  },
  {
    name: 'Elena Vance',
    role: 'Performance Director',
    bio: 'Specializes in athletic conditioning and functional movement.',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80',
    specialties: ['HIIT', 'Sprint Training', 'Agility'],
  },
  {
    name: 'Dario Kane',
    role: 'Master Physique Coach',
    bio: 'Helped over 400 clients achieve competition-ready physiques.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80',
    specialties: ['Bodybuilding', 'Nutrition', 'Cutting'],
  },
  {
    name: 'Aria Bold',
    role: 'Recovery & Mindset',
    bio: 'Blends mobility science with mental resilience training.',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&q=80',
    specialties: ['Yoga', 'Breathwork', 'Recovery'],
  },
];

export const plans: Plan[] = [
  {
    name: 'Essential',
    price: '$39',
    period: '/month',
    features: ['Full gym access', '2 group classes/week', 'Locker & sauna', 'Basic app tracking'],
    cta: 'Get Started',
  },
  {
    name: 'Elite',
    price: '$79',
    period: '/month',
    features: [
      '24/7 gym access',
      'Unlimited group classes',
      '1 PT session/month',
      'Nutrition plan',
      'Recovery suite access',
    ],
    highlighted: true,
    cta: 'Join Elite',
  },
  {
    name: 'Champion',
    price: '$149',
    period: '/month',
    features: [
      'Everything in Elite',
      '4 PT sessions/month',
      'Custom training program',
      'Premium locker',
      'Guest passes (4/mo)',
    ],
    cta: 'Go Champion',
  },
];

export const transformations: Transformation[] = [
  {
    name: 'Jake T.',
    duration: '6 Months',
    result: '-28kg / +12kg muscle',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=80',
    quote: 'I walked in scared, I left unstoppable.',
  },
  {
    name: 'Sofia R.',
    duration: '4 Months',
    result: 'Marathon ready',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=80',
    quote: 'The energy here is addictive.',
  },
  {
    name: 'Leo M.',
    duration: '8 Months',
    result: '+15kg muscle',
    image: 'https://images.unsplash.com/photo-1581009146145-b5fc056bfb72?auto=format&fit=crop&w=700&q=80',
    quote: 'Best decision of my life.',
  },
];
