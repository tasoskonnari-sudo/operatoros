"use client";

import Image from "next/image";

interface FeatureImageProps {
  src: string;
  alt: string;
  accentColor?: "blue" | "teal";
}

function FeatureImage({ src, alt, accentColor = "blue" }: FeatureImageProps) {
  const glow =
    accentColor === "teal"
      ? "bg-accent-teal/8"
      : "bg-accent-blue/8";

  return (
    <div className="relative">
      {/* Glow */}
      <div className={`absolute inset-0 -z-10 ${glow} blur-3xl rounded-full`} />
      {/* Image card */}
      <div className="rounded-xl border border-white/10 overflow-hidden shadow-2xl">
        <Image
          src={src}
          alt={alt}
          width={540}
          height={540}
          className="w-full h-auto object-cover"
          sizes="(max-width: 768px) 100vw, 540px"
        />
      </div>
    </div>
  );
}

export function InventoryVisual() {
  return (
    <FeatureImage
      src="/images/feature-inventory.png"
      alt="OperatorOS inventory management — scan, count, and track stock levels in real time"
      accentColor="blue"
    />
  );
}

export function OrderingVisual() {
  return (
    <FeatureImage
      src="/images/feature-ordering.png"
      alt="OperatorOS smart ordering — consolidate all supplier orders into one queue"
      accentColor="teal"
    />
  );
}

export function CostVisual() {
  return (
    <FeatureImage
      src="/images/feature-cost.png"
      alt="OperatorOS cost control — live pour cost, COGS, and margin tracking by category"
      accentColor="blue"
    />
  );
}

export function ReportingVisual() {
  return (
    <FeatureImage
      src="/images/feature-reporting.png"
      alt="OperatorOS automated reporting — weekly performance, variance analysis, delivered automatically"
      accentColor="teal"
    />
  );
}
