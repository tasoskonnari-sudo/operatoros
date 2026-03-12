"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "200+", label: "Operators onboarded" },
  { value: "12%", label: "Avg. COGS reduction" },
  { value: "3hrs", label: "Saved per stock count" },
  { value: "99.9%", label: "Uptime SLA" },
];

const brands = [
  "The Strand Group",
  "Provenance Hotels",
  "Noble House",
  "Kimpton Bars",
  "Nightjar Collective",
];

export default function LogoBar() {
  return (
    <section className="border-y border-bg-border bg-bg-surface/50">
      <div className="max-container section-padding py-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-text-muted uppercase tracking-widest mb-8 font-medium"
        >
          Trusted by operators who run tight ships
        </motion.p>

        {/* Brand names */}
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 mb-12">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-sm font-semibold text-text-muted/60 tracking-wide hover:text-text-muted/90 transition-colors"
            >
              {brand}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-bg-border mx-auto mb-10" />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-bg-border">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center px-6"
            >
              <p className="text-3xl font-bold text-text-primary mb-1 tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs text-text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
