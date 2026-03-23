import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <div className="group relative p-8 bg-charcoal border border-white/5 rounded-sm hover:border-amber/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      {/* Subtle gradient on hover */}
      <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-amber/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-amber/10 border border-amber/20 mb-5 group-hover:bg-amber/20 transition-colors duration-300">
          <Icon size={22} className="text-amber" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-display font-bold text-white mb-3 group-hover:text-amber transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-white/50 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
