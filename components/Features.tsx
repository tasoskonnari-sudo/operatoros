"use client";

import { motion } from "framer-motion";
import FeatureBlock from "./FeatureBlock";
import { InventoryVisual, OrderingVisual, CostVisual, ReportingVisual } from "./FeatureVisuals";

const features = [
  {
    eyebrow: "Inventory",
    headline: "Inventory that counts itself",
    body:
      "Scan, count, and close out stock in minutes — not hours. OperatorOS learns your storage layout, auto-sorts shelf to sheet, and flags variances before they become losses. Works on any device, even offline.",
    linkText: "Explore inventory features",
    align: "left" as const,
    visual: <InventoryVisual />,
    accentColor: "blue" as const,
  },
  {
    eyebrow: "Ordering",
    headline: "Order from every supplier in one click",
    body:
      "Stop emailing distributors. OperatorOS consolidates your entire purchasing into a single queue, auto-generates orders against par levels, and tracks delivery status — all without leaving the platform.",
    linkText: "See how ordering works",
    align: "right" as const,
    visual: <OrderingVisual />,
    accentColor: "teal" as const,
  },
  {
    eyebrow: "Cost Control",
    headline: "Know your margins before service starts",
    body:
      "Live cost tracking against your recipes and actual sales means you always know your pour cost, COGS, and gross margin — updated in real time, not end of month. Catch over-pouring and waste the moment it happens.",
    linkText: "See cost control in action",
    align: "left" as const,
    visual: <CostVisual />,
    accentColor: "blue" as const,
  },
  {
    eyebrow: "Reporting",
    headline: "Reports that write themselves",
    body:
      "From weekly usage summaries to deep variance analysis, OperatorOS delivers every insight automatically — delivered to your inbox before your Monday morning meeting. No spreadsheets. No manual exports.",
    linkText: "Explore reporting",
    align: "right" as const,
    visual: <ReportingVisual />,
    accentColor: "teal" as const,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-1/3 h-1/2 bg-accent-teal/4 blur-[120px] rounded-full" />
        <div className="absolute top-1/4 right-0 w-1/3 h-1/2 bg-accent-blue/4 blur-[120px] rounded-full" />
      </div>

      <div className="max-container section-padding">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-text-primary mb-4 tracking-tight">
            Everything you need to run a tighter operation
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">
            Replace the spreadsheets, the manual counts, and the guesswork.
            OperatorOS handles it — and gets smarter every week.
          </p>
        </motion.div>

        {/* Feature blocks */}
        <div className="space-y-28">
          {features.map((feature) => (
            <FeatureBlock key={feature.eyebrow} {...feature} />
          ))}
        </div>

        {/* Mid CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-20"
        >
          <a
            href="#demo"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-bg-elevated hover:bg-bg-border border border-white/10 hover:border-white/20 text-text-primary font-semibold rounded-lg transition-all duration-200 text-sm"
          >
            See the full platform walkthrough →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
