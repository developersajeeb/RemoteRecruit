export interface PricingFeature {
  label: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  tier: string;
  price: string;
  priceLabel: string;
  cta: string;
  highlighted: boolean;
  features: PricingFeature[];
}

const pricingData: PricingPlan[] = [
  {
    id: 'free',
    tier: 'Basic',
    price: 'Free',
    priceLabel: 'Basic',
    cta: 'Get Started',
    highlighted: false,
    features: [
      { label: '1 Active Job',                       included: true  },
      { label: 'Basic List Placement',                included: true  },
      { label: 'Unlimited Job Applicants',            included: false },
      { label: 'Invite Anyone to Apply to Your Jobs', included: false },
    ],
  },
  {
    id: 'premium',
    tier: 'Premium',
    price: '$79.99',
    priceLabel: 'Per Month',
    cta: 'Get Started',
    highlighted: true,
    features: [
      { label: 'Unlimited Job Posts',         included: true },
      { label: 'Instant Job Post Approval',   included: true },
      { label: 'Premium List Placement',      included: true },
      { label: 'Unlimited Job Applicants',    included: true },
    ],
  },
];

export default pricingData;
