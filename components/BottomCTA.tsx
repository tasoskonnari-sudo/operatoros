"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BottomCTA() {
  return (
    <section id="demo" className="py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-accent-blue/10 blur-[80px] rounded-full" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-container section-padding relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Badge */}
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full border border-accent-blue/30 bg-accent-blue/10 text-accent-blue-light mb-8">
            Early access — limited spots
          </span>

          <h2 className="text-5xl font-bold text-text-primary leading-[1.1] tracking-tight mb-6">
            Ready to take control of your operation?
          </h2>

          <p className="text-lg text-text-secondary mb-10 leading-relaxed">
            Join 200+ operators already using OperatorOS to cut costs,
            save time, and run tighter — from single venues to multi-site groups.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#book-demo"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent-blue hover:bg-accent-blue/90 text-white font-semibold rounded-lg transition-all duration-200 shadow-glow-blue hover:-translate-y-px text-base"
            >
              Book a Demo
              <ArrowRight size={16} />
            </a>
            <a
              href="#early-access"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-text-primary font-semibold rounded-lg transition-all duration-200 text-base"
            >
              Get Early Access
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-text-muted">
            {[
              "No credit card required",
              "Setup in under 5 minutes",
              "Cancel anytime",
            ].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
