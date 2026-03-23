import PricingCard from "./PricingCard";

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for small teams getting started",
    features: [
      "Up to 5 team members",
      "10GB storage",
      "Basic analytics dashboard",
      "99.5% uptime SLA",
      "Email support",
      "API access",
    ],
    ctaText: "Start Free Trial",
    isRecommended: false,
  },
  {
    name: "Pro",
    price: "$99",
    period: "/month",
    description: "For growing teams that need more power",
    features: [
      "Up to 25 team members",
      "100GB storage",
      "Advanced analytics & reports",
      "99.9% uptime SLA",
      "Priority 24/7 support",
      "Full API access",
      "Custom integrations",
      "SSO & advanced security",
    ],
    ctaText: "Get Pro Now",
    isRecommended: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored solutions for large organizations",
    features: [
      "Unlimited team members",
      "Unlimited storage",
      "Custom analytics & BI tools",
      "99.99% uptime SLA",
      "Dedicated account manager",
      "White-glove onboarding",
      "Custom contracts & SLAs",
      "On-premise deployment option",
    ],
    ctaText: "Contact Sales",
    isRecommended: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-charcoal-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber text-sm font-bold uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-display font-black text-white leading-tight">
            Simple, transparent
            <br />
            <span className="text-amber">pricing that scales</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto text-lg">
            No hidden fees. No surprises. Start free, upgrade when you're ready.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-white/30 text-sm mt-10">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
