"use client";

const footerLinks = {
  Product: [
    { label: "Inventory Management", href: "#" },
    { label: "Smart Ordering", href: "#" },
    { label: "Cost Control", href: "#" },
    { label: "Reporting & Analytics", href: "#" },
    { label: "POS Integrations", href: "#" },
    { label: "Supplier Management", href: "#" },
  ],
  Solutions: [
    { label: "Bars & Nightclubs", href: "#" },
    { label: "Restaurants & Cafés", href: "#" },
    { label: "Hotel F&B", href: "#" },
    { label: "Multi-Venue Groups", href: "#" },
    { label: "Private Members Clubs", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Case Studies", href: "#" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Security", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-bg-border bg-bg-surface/30">
      <div className="max-container section-padding py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="1" width="6" height="6" rx="1.5" fill="white" opacity="0.9" />
                  <rect x="9" y="1" width="6" height="6" rx="1.5" fill="white" opacity="0.6" />
                  <rect x="1" y="9" width="6" height="6" rx="1.5" fill="white" opacity="0.6" />
                  <rect x="9" y="9" width="6" height="6" rx="1.5" fill="white" opacity="0.9" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-text-primary">OperatorOS</span>
            </a>
            <p className="text-xs text-text-muted leading-relaxed mb-4 max-w-[180px]">
              The AI-powered operations platform for modern hospitality.
            </p>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-[10px] text-text-muted">All systems operational</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-xs font-semibold text-text-primary uppercase tracking-widest mb-4">{title}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-text-muted hover:text-text-secondary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-bg-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            © 2025 OperatorOS. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
              <a key={link} href="#" className="text-xs text-text-muted hover:text-text-secondary transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
