import {
  BarChart3,
  Globe,
  Headphones,
  Layers,
  Shield,
  Zap,
} from "lucide-react";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Performance",
    description:
      "Deploy in seconds with our optimized infrastructure. Sub-100ms response times guaranteed across all global regions.",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description:
      "Bank-level encryption, SOC 2 Type II certified, and automatic threat detection keep your data safe 24/7.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "Gain deep insights with live dashboards, custom reports, and AI-powered recommendations to drive growth.",
  },
  {
    icon: Globe,
    title: "Global Scale Infrastructure",
    description:
      "Serve customers anywhere with our 50+ edge locations. Auto-scaling handles traffic spikes without a sweat.",
  },
  {
    icon: Layers,
    title: "Seamless Integrations",
    description:
      "Connect with 200+ tools you already use — Slack, Salesforce, HubSpot, and more — in just a few clicks.",
  },
  {
    icon: Headphones,
    title: "24/7 Expert Support",
    description:
      "Our dedicated team of engineers is always on standby. Average response time under 2 minutes, guaranteed.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-charcoal-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-amber text-sm font-bold uppercase tracking-widest">
            Why LaunchPad
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-display font-black text-white leading-tight">
            Everything you need to
            <br />
            <span className="text-amber">dominate your market</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto text-lg">
            A complete platform built for modern teams who refuse to compromise
            on speed, security, or scale.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
