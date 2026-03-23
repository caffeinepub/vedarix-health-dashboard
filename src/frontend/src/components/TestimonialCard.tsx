import { Quote } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export default function TestimonialCard({
  quote,
  name,
  role,
  avatar,
}: TestimonialCardProps) {
  return (
    <div className="group p-8 bg-charcoal-dark border border-white/5 rounded-sm hover:border-amber/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover flex flex-col">
      {/* Quote icon */}
      <Quote size={24} className="text-amber/40 mb-4 flex-shrink-0" />

      {/* Quote text */}
      <p className="text-white/70 text-sm leading-relaxed flex-1 mb-6">
        "{quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-amber/20 border border-amber/30 flex items-center justify-center flex-shrink-0">
          <span className="text-amber text-xs font-bold">{avatar}</span>
        </div>
        <div>
          <div className="text-white font-semibold text-sm">{name}</div>
          <div className="text-white/40 text-xs">{role}</div>
        </div>
      </div>
    </div>
  );
}
