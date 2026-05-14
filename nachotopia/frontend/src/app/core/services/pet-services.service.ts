import { Injectable, signal, computed } from '@angular/core';
import {
  PetService,
  PricingPlan,
  FaqCategory,
  FaqItem,
  Testimonial,
  ValueCard,
  SocialStat,
} from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class PetServicesService {
  readonly services = signal<PetService[]>([
    {
      id: 'grooming',
      name: 'Pet Grooming',
      description: 'Full styling, bathing, nail trimming & ear cleaning by certified groomers.',
      icon: 'scissors',
      price: 45,
      duration: '60–90 min',
      color: 'bg-pastel-purple border-brand-purple/20',
      badge: 'Most Popular',
    },
    {
      id: 'checkups',
      name: 'Vet Checkups',
      description: 'Annual wellness exams, vaccinations, and preventive health screenings.',
      icon: 'stethoscope',
      price: 60,
      duration: '30–45 min',
      color: 'bg-pastel-mint border-brand-mint/20',
    },
    {
      id: 'training',
      name: 'Pet Training',
      description: 'Obedience, agility, and behavioral training with positive reinforcement.',
      icon: 'award',
      price: 55,
      duration: '45 min',
      color: 'bg-pastel-orange border-brand-orange/20',
    },
    {
      id: 'boarding',
      name: 'Overnight Boarding',
      description: 'Safe, comfortable overnight stays with 24/7 supervision and play time.',
      icon: 'home',
      price: 35,
      duration: 'Per night',
      color: 'bg-pastel-pink border-brand-pink/20',
    },
    {
      id: 'daycare',
      name: 'Pet Daycare',
      description: 'Supervised group play and socialization in a safe, fun environment.',
      icon: 'sun',
      price: 25,
      duration: 'Full day',
      color: 'bg-pastel-purple border-brand-purple/20',
    },
    {
      id: 'nutrition',
      name: 'Nutrition Plans',
      description: 'Custom diet plans crafted by certified pet nutritionists for optimal health.',
      icon: 'leaf',
      price: 40,
      duration: 'Monthly',
      color: 'bg-pastel-mint border-brand-mint/20',
    },
  ]);

  readonly pricingPlans = signal<PricingPlan[]>([
    {
      id: 'basic',
      name: 'Basic',
      monthlyPrice: 29,
      annualPrice: 23,
      description: 'Perfect for pet owners just getting started.',
      features: [
        '1 pet included',
        '1 grooming session/month',
        'Vet consultation (2/year)',
        'Email support',
        'Health reminders',
      ],
      notIncluded: ['Boarding discounts', 'Priority booking', 'Nutrition plans'],
      isPopular: false,
      ctaLabel: 'Get Started',
      accentColor: 'border-gray-200',
    },
    {
      id: 'standard',
      name: 'Standard',
      monthlyPrice: 59,
      annualPrice: 47,
      description: 'Our most popular plan for active pet families.',
      features: [
        'Up to 3 pets',
        '3 grooming sessions/month',
        'Unlimited vet calls',
        'Priority booking',
        '20% boarding discount',
        'Nutrition consultation',
        'Chat & phone support',
      ],
      notIncluded: ['24/7 emergency vet'],
      isPopular: true,
      ctaLabel: 'Start Free Trial',
      accentColor: 'border-brand-purple',
    },
    {
      id: 'premium',
      name: 'Premium',
      monthlyPrice: 99,
      annualPrice: 79,
      description: 'All-inclusive care for serious pet parents.',
      features: [
        'Unlimited pets',
        'Weekly grooming included',
        '24/7 emergency vet access',
        'Dedicated pet care manager',
        '40% boarding discount',
        'Custom nutrition plans',
        'Priority everything',
        'Home visit option',
      ],
      notIncluded: [],
      isPopular: false,
      ctaLabel: 'Go Premium',
      accentColor: 'border-gray-200',
    },
  ]);

  readonly faqCategories = signal<FaqCategory[]>([
    { id: 'general', label: 'General', icon: 'help-circle' },
    { id: 'services', label: 'Services', icon: 'scissors' },
    { id: 'pricing', label: 'Pricing', icon: 'tag' },
    { id: 'policies', label: 'Policies', icon: 'shield' },
  ]);

  readonly faqItems = signal<FaqItem[]>([
    {
      id: 'f1',
      categoryId: 'general',
      question: 'What makes Nachotopia different from other pet services?',
      answer:
        'We are founded and operated by passionate pet owners. Every staff member goes through 200+ hours of pet care training, and we maintain a 1:4 staff-to-pet ratio to guarantee individual attention for every animal.',
    },
    {
      id: 'f2',
      categoryId: 'general',
      question: 'What pets do you accept?',
      answer:
        'We welcome dogs, cats, rabbits, guinea pigs, and birds. Some specialized services may vary by species — contact us for details about your specific pet.',
    },
    {
      id: 'f3',
      categoryId: 'services',
      question: 'How long does a grooming session take?',
      answer:
        "Most grooming sessions take 60–90 minutes depending on your pet's breed, size, and coat type. We'll give you a time estimate when you book.",
    },
    {
      id: 'f4',
      categoryId: 'services',
      question: 'Are your vets licensed?',
      answer:
        'All our veterinary staff are fully licensed, insured, and have a minimum of 5 years of clinical experience. We also partner with a 24/7 emergency animal hospital.',
    },
    {
      id: 'f5',
      categoryId: 'pricing',
      question: 'Can I cancel my subscription anytime?',
      answer:
        'Absolutely. There are no lock-in contracts. You can cancel, pause, or upgrade your plan at any time directly from your dashboard. Cancellations take effect at the end of the billing cycle.',
    },
    {
      id: 'f6',
      categoryId: 'pricing',
      question: 'Is there a free trial available?',
      answer:
        'Yes! New customers get a 14-day free trial on the Standard plan with full access to all features. No credit card required to start.',
    },
    {
      id: 'f7',
      categoryId: 'policies',
      question: 'What vaccinations are required for boarding?',
      answer:
        'For the safety of all pets, boarding requires up-to-date Rabies, Distemper (DHPP), and Bordetella vaccines for dogs; and Rabies plus FVRCP for cats.',
    },
    {
      id: 'f8',
      categoryId: 'policies',
      question: 'What is your cancellation policy for appointments?',
      answer:
        'We ask for at least 24 hours notice for cancellations. Late cancellations (under 4 hours) may incur a 50% service fee. Emergency situations are always handled with compassion.',
    },
  ]);

  readonly testimonials = signal<Testimonial[]>([
    {
      id: 't1',
      author: 'Sarah M.',
      petName: 'Max',
      petType: 'Golden Retriever',
      content:
        '"Nachotopia genuinely changed how we care for Max. The grooming team remembers all his quirks, and the vet calls have caught two issues early. Customers for life!"',
      rating: 5,
      avatarUrl: 'https://placehold.co/64x64/A580FF/ffffff?text=SM',
    },
    {
      id: 't2',
      author: 'James R.',
      petName: 'Luna',
      petType: 'French Bulldog',
      content:
        '"The boarding service is exceptional. Luna came back happy, healthy, and smelling amazing. The daily photo updates are the cherry on top."',
      rating: 5,
      avatarUrl: 'https://placehold.co/64x64/FFB347/ffffff?text=JR',
    },
  ]);

  readonly valueCards = signal<ValueCard[]>([
    {
      id: 'v1',
      title: 'Expert Groomers',
      description:
        'Certified professionals with breed-specific training who treat your pet like royalty.',
      icon: 'sparkles',
      bgColor: 'bg-brand-purple',
      iconBg: 'bg-white/20',
    },
    {
      id: 'v2',
      title: 'Premium Health Care',
      description:
        'Licensed vets, preventive care, and same-day consultations for your peace of mind.',
      icon: 'heart',
      bgColor: 'bg-brand-orange',
      iconBg: 'bg-white/20',
    },
    {
      id: 'v3',
      title: 'Loving Adoptions',
      description:
        'We partner with local shelters to help every pet find their forever, happy home.',
      icon: 'home-heart',
      bgColor: 'bg-brand-pink',
      iconBg: 'bg-white/20',
    },
  ]);

  readonly socialStats = signal<SocialStat[]>([
    { value: '10K+', label: 'Happy Pets', icon: 'paw' },
    { value: '4.9★', label: 'Average Rating', icon: 'star' },
    { value: '50+', label: 'Expert Staff', icon: 'users' },
    { value: '99%', label: 'Satisfaction', icon: 'smile' },
  ]);

  readonly activeCategory = signal<string>('general');

  readonly filteredFaqItems = computed(() =>
    this.faqItems().filter((item) => item.categoryId === this.activeCategory())
  );

  setActiveCategory(categoryId: string): void {
    this.activeCategory.set(categoryId);
  }
}
