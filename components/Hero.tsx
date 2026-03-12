"use client";

import { motion } from "framer-motion";
import DashboardMockup from "./DashboardMockup";
import { ArrowRight, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Blue glow spot */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent-blue/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-container section-padding w-full py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-blue/30 bg-accent-blue/10 text-accent-blue-light text-xs font-medium mb-8"
            >
              <Zap size={11} className="fill-current" />
              Now in early access — join 200+ operators
              <ArrowRight size={11} />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-6"
            >
              <span className="text-text-primary">The operating system</span>
              <br />
              <span className="gradient-text-blue">for modern hospitality</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-text-secondary leading-relaxed mb-10 max-w-lg"
            >
              OperatorOS gives bars, restaurants, and multi-venue groups a single
              intelligent platform to control inventory, costs, ordering, and margins
              — powered by AI that actually understands hospitality.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 mb-12"
            >
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent-blue hover:bg-accent-blue/90 text-white font-semibold rounded-lg transition-all duration-200 shadow-glow-blue hover:-translate-y-px text-sm"
              >
                Book a Demo
                <ArrowRight size={15} />
              </a>
              <a
                href="#early-access"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-text-primary font-medium rounded-lg transition-all duration-200 text-sm"
              >
                Get Early Access
              </a>
            </motion.div>

            {/* Social proof micro */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4 text-xs text-text-muted"
            >
              <div className="flex -space-x-2">
                {["JW", "MR", "SD", "AL"].map((initials, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 border-2 border-bg-base flex items-center justify-center text-[9px] font-semibold text-text-secondary"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <span>
                Trusted by <span className="text-text-secondary font-medium">200+ operators</span> across bars, restaurants &amp; hotel groups
              </span>
            </motion.div>
          </div>

          {/* Right: Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
