import { Check, Star } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  ctaText: string;
  isRecommended: boolean;
}

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  ctaText,
  isRecommended,
}: PricingCardProps) {
  const handleScroll = () => {
    const target = document.querySelector("#contact");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`relative p-8 rounded-sm border transition-all duration-300 hover:-translate-y-1 ${
        isRecommended
          ? "bg-amber border-amber shadow-amber-glow scale-105"
          : "bg-charcoal border-white/10 hover:border-amber/30 hover:shadow-card-hover"
      }`}
    >
      {/* Recommended badge */}
      {isRecommended && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 bg-charcoal border border-amber/50 rounded-full text-amber text-xs font-bold whitespace-nowrap">
          <Star size={12} className="fill-amber" />
          Most Popular
        </div>
      )}

      {/* Plan name */}
      <div
        className={`text-sm font-bold uppercase tracking-widest mb-2 ${
          isRecommended ? "text-charcoal/70" : "text-amber"
        }`}
      >
        {name}
      </div>

      {/* Price */}
      <div className="flex items-end gap-1 mb-2">
        <span
          className={`text-5xl font-display font-black ${
            isRecommended ? "text-charcoal" : "text-white"
          }`}
        >
          {price}
        </span>
        {period && (
          <span
            className={`text-sm mb-2 ${isRecommended ? "text-charcoal/60" : "text-white/40"}`}
          >
            {period}
          </span>
        )}
      </div>

      {/* Description */}
      <p
        className={`text-sm mb-8 ${isRecommended ? "text-charcoal/70" : "text-white/50"}`}
      >
        {description}
      </p>

      {/* Features */}
      <ul className="space-y-3 mb-8">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <div
              className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${
                isRecommended ? "bg-charcoal/20" : "bg-amber/20"
              }`}
            >
              <Check
                size={10}
                className={`${isRecommended ? "text-charcoal" : "text-amber"} font-bold`}
                strokeWidth={3}
              />
            </div>
            <span
              className={`text-sm ${isRecommended ? "text-charcoal/80" : "text-white/60"}`}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <button
        type="button"
        onClick={handleScroll}
        className={`w-full py-3 rounded-sm font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 ${
          isRecommended
            ? "bg-charcoal text-amber hover:bg-charcoal-dark hover:shadow-lg"
            : "bg-amber/10 border border-amber/30 text-amber hover:bg-amber hover:text-charcoal hover:shadow-amber-glow"
        }`}
      >
        {ctaText}
      </button>
    </div>
  );
}
