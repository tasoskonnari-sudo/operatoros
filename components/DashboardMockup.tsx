"use client";

import Image from "next/image";

export default function DashboardMockup() {
  return (
    <div className="relative w-full max-w-[580px] mx-auto">
      {/* Glow behind */}
      <div className="absolute inset-0 -z-10 bg-accent-blue/10 blur-3xl rounded-full scale-75" />

      {/* Browser chrome wrapper */}
      <div className="rounded-xl border border-white/10 shadow-2xl overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-bg-elevated">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
          </div>
          <div className="flex-1 mx-4 h-5 bg-bg-border rounded-md flex items-center px-2">
            <span className="text-[10px] text-text-muted font-mono">app.operatoros.io/dashboard</span>
          </div>
        </div>

        {/* AI-generated dashboard image */}
        <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
          <Image
            src="/images/hero-dashboard.png"
            alt="OperatorOS dashboard — inventory control, cost tracking, and AI insights in one place"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 580px"
          />
        </div>
      </div>

      {/* Floating badge — orders */}
      <div className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 flex items-center gap-2 shadow-card animate-float">
        <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
        <span className="text-[11px] font-medium text-text-primary">3 orders auto-generated</span>
      </div>

      {/* Floating badge — COGS */}
      <div
        className="absolute -top-4 -right-4 glass rounded-xl px-3 py-2 shadow-card animate-float"
        style={{ animationDelay: "1.5s" }}
      >
        <span className="text-[11px] font-medium text-text-primary">↓ 12% COGS this month</span>
      </div>
    </div>
  );
}
