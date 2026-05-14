export interface PetService {
  id: string;
  name: string;
  description: string;
  icon: string;
  price: number;
  duration: string;
  color: string;
  badge?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  features: string[];
  notIncluded: string[];
  isPopular: boolean;
  ctaLabel: string;
  accentColor: string;
}

export interface FaqCategory {
  id: string;
  label: string;
  icon: string;
}

export interface FaqItem {
  id: string;
  categoryId: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  author: string;
  petName: string;
  petType: string;
  content: string;
  rating: number;
  avatarUrl: string;
}

export interface NavLink {
  label: string;
  route: string;
  fragment?: string;
}

export interface ValueCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  bgColor: string;
  iconBg: string;
}

export interface SocialStat {
  value: string;
  label: string;
  icon: string;
}
