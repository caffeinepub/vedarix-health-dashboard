import { ArrowRight, Zap } from "lucide-react";

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1440x720.png')",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Animated background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber/5 rounded-full blur-3xl animate-pulse-slow delay-1000" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center pt-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber/30 bg-amber/10 text-amber text-sm font-medium mb-8 animate-fade-in">
          <Zap size={14} className="fill-amber" />
          <span>Trusted by 10,000+ businesses worldwide</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-white leading-none tracking-tight mb-6 animate-fade-in-up">
          Build Faster.
          <br />
          <span className="text-amber">Grow Smarter.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-100">
          LaunchPad gives your team the tools to ship products faster, scale
          with confidence, and outpace the competition — all in one powerful
          platform.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-200">
          <button
            type="button"
            onClick={() => handleScroll("#contact")}
            className="group flex items-center gap-2 px-8 py-4 bg-amber text-charcoal font-bold text-base rounded-sm hover:bg-amber-light transition-all duration-200 hover:shadow-amber-glow hover:-translate-y-0.5"
          >
            Start Free Trial
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>
          <button
            type="button"
            onClick={() => handleScroll("#features")}
            className="flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-medium text-base rounded-sm hover:border-amber/50 hover:text-amber transition-all duration-200 hover:-translate-y-0.5"
          >
            See How It Works
          </button>
        </div>

        {/* Social proof numbers */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-up delay-300">
          {[
            { value: "10K+", label: "Active Users" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "4.9★", label: "Avg. Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-display font-black text-amber">
                {stat.value}
              </div>
              <div className="text-xs text-white/40 mt-1 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-8 bg-gradient-to-b from-amber/60 to-transparent" />
        <div className="w-1.5 h-1.5 rounded-full bg-amber/60" />
      </div>
    </section>
  );
}
