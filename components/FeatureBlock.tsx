"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FeatureBlockProps {
  eyebrow: string;
  headline: string;
  body: string;
  linkText?: string;
  linkHref?: string;
  align: "left" | "right"; // text position
  visual: React.ReactNode;
  accentColor?: "blue" | "teal";
}

export default function FeatureBlock({
  eyebrow,
  headline,
  body,
  linkText,
  linkHref = "#",
  align,
  visual,
  accentColor = "blue",
}: FeatureBlockProps) {
  const textFirst = align === "left";

  const accent =
    accentColor === "teal"
      ? "text-accent-teal-light border-accent-teal/30 bg-accent-teal/10"
      : "text-accent-blue-light border-accent-blue/30 bg-accent-blue/10";

  return (
    <div
      className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
        textFirst ? "" : "lg:[&>*:first-child]:order-2"
      }`}
    >
      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: textFirst ? -24 : 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <span
          className={`inline-block text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full border mb-4 ${accent}`}
        >
          {eyebrow}
        </span>
        <h3 className="text-3xl font-bold text-text-primary leading-tight mb-4">
          {headline}
        </h3>
        <p className="text-base text-text-secondary leading-relaxed mb-6">
          {body}
        </p>
        {linkText && (
          <a
            href={linkHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue-light hover:text-accent-blue transition-colors group"
          >
            {linkText}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        )}
      </motion.div>

      {/* Visual */}
      <motion.div
        initial={{ opacity: 0, x: textFirst ? 24 : -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {visual}
      </motion.div>
    </div>
  );
}
