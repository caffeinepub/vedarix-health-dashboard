import { Heart } from "lucide-react";
import { SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

const socialLinks = [
  { icon: SiX, href: "#", label: "X (Twitter)" },
  { icon: SiLinkedin, href: "#", label: "LinkedIn" },
  { icon: SiGithub, href: "#", label: "GitHub" },
  { icon: SiInstagram, href: "#", label: "Instagram" },
];

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const appId = encodeURIComponent(
    typeof window !== "undefined"
      ? window.location.hostname
      : "launchpad-marketing",
  );

  return (
    <footer className="bg-charcoal-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl font-display font-black text-white">
                LaunchPad
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              The all-in-one platform for modern teams to build, ship, and scale
              products faster than ever before.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-white/40 hover:text-amber text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Follow Us
            </h4>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-amber hover:border-amber/30 hover:bg-amber/10 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
            <p className="mt-4 text-white/30 text-xs leading-relaxed">
              Stay updated with the latest features, tips, and product news.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} LaunchPad. All rights reserved.
          </p>
          <p className="text-white/25 text-xs flex items-center gap-1.5">
            Built with <Heart size={12} className="text-amber fill-amber" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
