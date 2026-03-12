"use client";

import { motion } from "framer-motion";

const cases = [
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill="url(#g1)" opacity="0.15"/>
        <path d="M7 20V12l7-5 7 5v8" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 20v-4h6v4" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs><linearGradient id="g1" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#3b82f6"/><stop offset="1" stopColor="#14b8a6"/></linearGradient></defs>
      </svg>
    ),
    title: "Bars & Nightclubs",
    description:
      "Track every bottle, manage bar-specific par levels, and catch variance the same night it happens. Built for high-volume, fast-moving back bars.",
    features: ["Real-time variance alerts", "Bottle-level tracking", "Nightly close reports"],
    href: "#bars",
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill="url(#g2)" opacity="0.15"/>
        <circle cx="14" cy="12" r="4" stroke="#2dd4bf" strokeWidth="1.5"/>
        <path d="M6 22c0-4.418 3.582-6 8-6s8 1.582 8 6" stroke="#2dd4bf" strokeWidth="1.5" strokeLinecap="round"/>
        <defs><linearGradient id="g2" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#14b8a6"/><stop offset="1" stopColor="#3b82f6"/></linearGradient></defs>
      </svg>
    ),
    title: "Restaurants & Cafés",
    description:
      "Combine food and beverage inventory under one roof. Connect your POS for automatic COGS reconciliation and menu profitability tracking per dish and drink.",
    features: ["Menu costing by dish", "POS integration", "Supplier invoice capture"],
    href: "#restaurants",
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill="url(#g3)" opacity="0.15"/>
        <rect x="5" y="10" width="8" height="12" rx="1.5" stroke="#a78bfa" strokeWidth="1.5"/>
        <rect x="15" y="6" width="8" height="16" rx="1.5" stroke="#a78bfa" strokeWidth="1.5"/>
        <defs><linearGradient id="g3" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#8b5cf6"/><stop offset="1" stopColor="#3b82f6"/></linearGradient></defs>
      </svg>
    ),
    title: "Multi-Venue Groups",
    description:
      "Manage 2 or 200 venues from a single command center. Consolidated reporting, shared supplier contracts, and cross-venue benchmark data — for groups that think at scale.",
    features: ["Cross-venue benchmarking", "Centralized purchasing", "Group-level reporting"],
    href: "#groups",
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="py-28">
      <div className="max-container section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-text-primary mb-4 tracking-tight">
            Built for every type of operator
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            Whether you run a single cocktail bar or a portfolio of venues, OperatorOS scales with you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {cases.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group block p-6 rounded-xl bg-bg-surface border border-bg-border hover:border-white/15 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
            >
              <div className="mb-4">{c.icon}</div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">{c.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-5">{c.description}</p>
              <ul className="space-y-1.5 mb-5">
                {c.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-text-muted">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-teal flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <span className="text-xs font-medium text-accent-blue-light group-hover:gap-2 flex items-center gap-1 transition-all">
                Learn more <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
