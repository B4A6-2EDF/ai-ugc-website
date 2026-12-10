"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    monthly: 39,
    annual: 29,
    description: "For founders testing winning hooks and creative angles.",
    features: [
      "15 AI UGC videos / month",
      "40+ realistic AI creators",
      "Auto script & hook generator",
      "1080p vertical MP4 exports",
    ],
    featured: false,
  },
  {
    name: "Growth",
    monthly: 99,
    annual: 79,
    description: "For DTC brands scaling TikTok, Reels, and Meta ad sets.",
    features: [
      "60 AI UGC videos / month",
      "100+ AI creators + custom twin",
      "30+ multi-language voiceovers",
      "Batch hook & CTA variations",
    ],
    featured: true,
  },
  {
    name: "Agency",
    monthly: 249,
    annual: 199,
    description: "For creative teams managing multiple storefronts.",
    features: [
      "200 AI UGC videos / month",
      "Dedicated brand workspaces",
      "Priority GPU render queue",
      "Commercial rights & API access",
    ],
    featured: false,
  },
];

export default function PricingSection({
  onSelectPlan,
}: {
  onSelectPlan: () => void;
}) {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="pricing"
      className="relative border-t border-white/[0.06] bg-[#050505] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-studio-gradient">
              Simple Pricing
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white/90 sm:text-4xl">
              Replace studio shoots with predictable software.
            </h2>
          </div>

          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.02] p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                !annual ? "bg-white/10 text-white" : "text-white/55"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                annual ? "bg-white/10 text-white" : "text-white/55"
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between rounded-3xl border p-8 transition-colors ${
                plan.featured
                  ? "border-[#7C3AED]/45 bg-white/[0.03]"
                  : "border-white/[0.08] bg-white/[0.015]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium tracking-tight text-white/90">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/10 px-3 py-0.5 text-[11px] font-medium text-white/90">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-semibold tracking-tight text-white/95">
                    ${annual ? plan.annual : plan.monthly}
                  </span>
                  <span className="text-xs text-white/50">/ month</span>
                </div>

                <p className="mt-3 text-sm text-white/60">{plan.description}</p>

                <ul className="mt-7 space-y-3 border-t border-white/[0.06] pt-6 text-sm text-white/70">
                  {plan.features.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onSelectPlan}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all ${
                  plan.featured
                    ? "bg-studio-gradient text-white shadow-[0_0_28px_rgba(124,58,237,0.35)] hover:scale-[1.01]"
                    : "border border-white/15 bg-white/[0.03] text-white/90 hover:border-white/25 hover:bg-white/[0.07]"
                }`}
              >
                Start Free
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
