"use client";

import { motion } from "framer-motion";

export default function Testimonial() {
  return (
    <section className="py-24 border-y border-bg-border bg-bg-surface/30">
      <div className="max-container section-padding">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Quote mark */}
          <div className="text-6xl text-accent-blue/30 font-serif leading-none mb-6 select-none">&ldquo;</div>

          <blockquote className="text-2xl lg:text-3xl font-medium text-text-primary leading-relaxed mb-10 text-balance">
            Before OperatorOS, reconciling inventory across five venues meant a full
            day of spreadsheets every week. Now I open the dashboard on Monday morning
            and everything is already done — costs, variances, supplier orders. It's
            the first time I've actually felt in control.
          </blockquote>

          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-blue/40 to-accent-teal/40 border border-white/10 flex items-center justify-center text-sm font-bold text-text-primary">
              JW
            </div>
            <div>
              <p className="text-sm font-semibold text-text-primary">James Whitfield</p>
              <p className="text-sm text-text-muted">F&amp;B Director, The Strand Group · 5 venues</p>
            </div>
            {/* Rating */}
            <div className="ml-auto hidden sm:flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
