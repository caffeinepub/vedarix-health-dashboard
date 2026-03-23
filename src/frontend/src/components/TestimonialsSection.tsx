import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    quote:
      "LaunchPad completely transformed how we ship products. We went from monthly releases to deploying multiple times a day. The ROI was visible within the first week.",
    name: "Sarah Chen",
    role: "CTO at Nexus Technologies",
    avatar: "SC",
  },
  {
    quote:
      "I've tried every platform out there. Nothing comes close to LaunchPad's combination of power and simplicity. Our team's productivity doubled in the first month.",
    name: "Marcus Williams",
    role: "VP Engineering at ScaleUp",
    avatar: "MW",
  },
  {
    quote:
      "The analytics alone are worth the price. We discovered three major bottlenecks we didn't even know existed. Fixed them in a day, revenue up 40% the next quarter.",
    name: "Priya Patel",
    role: "Head of Product at GrowthCo",
    avatar: "PP",
  },
  {
    quote:
      "Security was our biggest concern when migrating. LaunchPad's enterprise features gave us everything we needed. Our compliance team was genuinely impressed.",
    name: "James O'Brien",
    role: "CISO at FinanceForward",
    avatar: "JO",
  },
  {
    quote:
      "Support is unreal. I had a critical issue at 2am and had a senior engineer on a call within 5 minutes. That kind of service is why we renewed for 3 years.",
    name: "Aisha Okonkwo",
    role: "Founder at BuildFast",
    avatar: "AO",
  },
  {
    quote:
      "We scaled from 1,000 to 500,000 users without changing a single line of infrastructure code. LaunchPad just handled it. Absolutely incredible platform.",
    name: "David Kim",
    role: "CEO at RocketScale",
    avatar: "DK",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 bg-charcoal relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber text-sm font-bold uppercase tracking-widest">
            Social Proof
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-display font-black text-white leading-tight">
            Loved by teams
            <br />
            <span className="text-amber">around the world</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto text-lg">
            Don't take our word for it. Here's what industry leaders say about
            LaunchPad.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard
              key={t.name}
              quote={t.quote}
              name={t.name}
              role={t.role}
              avatar={t.avatar}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
