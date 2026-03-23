import { AlertCircle, CheckCircle, Send } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Simulate submission
    setStatus("success");
    setEmail("");
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-charcoal relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber/3 to-transparent pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center relative z-10">
        {/* Section Header */}
        <span className="text-amber text-sm font-bold uppercase tracking-widest">
          Get Started
        </span>
        <h2 className="mt-3 text-4xl md:text-5xl font-display font-black text-white leading-tight mb-4">
          Ready to launch
          <br />
          <span className="text-amber">your next big thing?</span>
        </h2>
        <p className="text-white/50 text-lg mb-12 max-w-xl mx-auto">
          Join thousands of teams already using LaunchPad. Get early access and
          exclusive updates delivered straight to your inbox.
        </p>

        {/* Form */}
        {status === "success" ? (
          <div className="flex flex-col items-center gap-4 py-8 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-amber/20 border border-amber/30 flex items-center justify-center">
              <CheckCircle size={32} className="text-amber" />
            </div>
            <h3 className="text-xl font-display font-bold text-white">
              You're on the list!
            </h3>
            <p className="text-white/50">
              We'll be in touch soon with your early access details.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-2 text-amber text-sm hover:underline"
            >
              Subscribe another email
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="Enter your work email"
                className={`w-full px-5 py-3.5 bg-charcoal-dark border rounded-sm text-white placeholder-white/30 text-sm focus:outline-none focus:border-amber transition-colors duration-200 ${
                  error
                    ? "border-red-500/60"
                    : "border-white/10 hover:border-white/20"
                }`}
              />
              {error && (
                <div className="flex items-center gap-1.5 mt-2 text-left">
                  <AlertCircle
                    size={13}
                    className="text-red-400 flex-shrink-0"
                  />
                  <span className="text-red-400 text-xs">{error}</span>
                </div>
              )}
            </div>
            <button
              type="submit"
              className="group flex items-center justify-center gap-2 px-6 py-3.5 bg-amber text-charcoal font-bold text-sm rounded-sm hover:bg-amber-light transition-all duration-200 hover:shadow-amber-glow hover:-translate-y-0.5 whitespace-nowrap"
            >
              Get Early Access
              <Send
                size={15}
                className="group-hover:translate-x-0.5 transition-transform duration-200"
              />
            </button>
          </form>
        )}

        {/* Trust indicators */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white/30 text-xs">
          <span>✓ No spam, ever</span>
          <span>✓ Unsubscribe anytime</span>
          <span>✓ 14-day free trial</span>
        </div>
      </div>
    </section>
  );
}
