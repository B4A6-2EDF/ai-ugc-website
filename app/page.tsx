"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  FileText,
  Globe,
  Play,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import PhoneScroll from "@/components/PhoneScroll";
import StudioPreview from "@/components/StudioPreview";
import PricingSection from "@/components/PricingSection";

const BRAND_NAME = "Aura";

const FEATURES = [
  {
    icon: FileText,
    label: "01 / Pipeline",
    title: "Script to Video",
    description:
      "Drop in any product URL or rough brief. Automatically generate hook-tested scripts, B-roll pacing, and captions ready for paid social.",
  },
  {
    icon: Users,
    label: "02 / Casting",
    title: "100+ AI Creators",
    description:
      "Diverse, photorealistic digital talent with natural micro-expressions, authentic lighting, and handheld smartphone framing.",
  },
  {
    icon: Globe,
    label: "03 / Localization",
    title: "Multi-language Voices",
    description:
      "Studio-grade neural voiceovers and lip-sync across 30+ languages so winning creatives scale globally in one click.",
  },
];

const FAQS = [
  {
    q: "How realistic are the AI creators and lip-sync?",
    a: "Every creator is trained on studio and smartphone lighting profiles with natural blinking, breathing cadence, and sub-frame lip synchronization tuned for mobile feeds.",
  },
  {
    q: "Can I generate videos directly from a Shopify or Amazon link?",
    a: "Yes. Paste any product URL and Aura extracts product benefits, reviews, and imagery to draft conversion hooks and assemble your video automatically.",
  },
  {
    q: "Do I own full commercial rights to exported ads?",
    a: "Yes. All paid plans include full perpetual commercial usage rights across TikTok, Meta Reels, YouTube Shorts, and paid acquisition channels.",
  },
  {
    q: "How fast can I test multiple hooks?",
    a: "You can spin up 5–10 hook variations of the same creator video in under two minutes without re-recording or shipping physical inventory.",
  },
];

export default function HomePage() {
  const [modalMode, setModalMode] = useState<"start" | "demo" | null>(null);
  const [productUrl, setProductUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productUrl.trim()) return;
    setSubmitted(true);
  };

  const closeModal = () => {
    setModalMode(null);
    setSubmitted(false);
    setProductUrl("");
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white/90">
      {/* Minimal Floating Top Navigation */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.05] bg-[#050505]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white/90"
          >
            <span className="bg-studio-gradient flex h-6 w-6 items-center justify-center rounded-md shadow-[0_0_16px_rgba(124,58,237,0.45)]">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </span>
            <span>{BRAND_NAME}</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-xs font-medium text-white/60 md:flex"
          >
            <a href="#features" className="transition-colors hover:text-white">
              Features
            </a>
            <a href="#pipeline" className="transition-colors hover:text-white">
              Pipeline
            </a>
            <a href="#pricing" className="transition-colors hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setModalMode("demo")}
              className="hidden rounded-full px-4 py-2 text-xs font-medium text-white/60 transition-colors hover:text-white/90 sm:inline-flex"
            >
              Watch Demo
            </button>
            <button
              type="button"
              onClick={() => setModalMode("start")}
              className="bg-studio-gradient rounded-full px-4 py-2 text-xs font-medium text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Start Free
            </button>
          </div>
        </div>
      </header>

      {/* Core Scrollytelling Canvas Sequence */}
      <PhoneScroll
        brandName={BRAND_NAME}
        onStartFree={() => setModalMode("start")}
        onWatchDemo={() => setModalMode("demo")}
      />

      {/* Below the Scroll Section: Minimal 3-Column Feature Row */}
      <section
        id="features"
        className="relative border-t border-white/[0.06] bg-[#050505] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-studio-gradient">
              Built for Performance Teams
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white/90 sm:text-4xl">
              Studio-grade UGC at software speed.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.015] p-8 transition-colors duration-300 hover:border-white/[0.16] hover:bg-white/[0.03]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/85">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">
                      {feature.label}
                    </span>
                  </div>

                  <h3 className="text-lg font-medium tracking-tight text-white/90">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 4-Layer Pipeline Preview */}
      <StudioPreview onStartFree={() => setModalMode("start")} />

      {/* Transparent 3-Tier Pricing */}
      <PricingSection onSelectPlan={() => setModalMode("start")} />

      {/* Minimal FAQ Section */}
      <section
        id="faq"
        className="border-t border-white/[0.06] bg-[#050505] px-6 py-24 sm:px-10 sm:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-studio-gradient">
              Questions
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white/90 sm:text-4xl">
              Frequently asked.
            </h2>
          </div>

          <div className="mt-12 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-white/[0.015]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="px-6 py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-medium text-white/90 sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion Strip */}
      <section className="border-t border-white/[0.06] bg-[#050505] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center rounded-3xl border border-white/[0.08] bg-white/[0.02] px-6 py-14 text-center sm:px-12">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-studio-gradient">
            {BRAND_NAME} AI Studio
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white/90 sm:text-5xl">
            Turn your next product link into a winning ad.
          </h2>
          <p className="mt-4 max-w-xl text-sm text-white/60 sm:text-base">
            Start free with 2 full AI UGC renders. No credit card required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setModalMode("start")}
              className="bg-studio-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white shadow-[0_0_32px_rgba(124,58,237,0.35)] transition-transform hover:scale-[1.02]"
            >
              Start Free
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setModalMode("demo")}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-white/90 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Minimal Dark Footer */}
      <footer className="border-t border-white/[0.06] bg-[#050505] px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-white/85">
              <span className="bg-studio-gradient h-2 w-2 rounded-full" />
              <span>{BRAND_NAME} AI Studio</span>
            </div>
            <p className="mt-1.5 text-xs text-white/45">
              AI-generated creators, voices, and edits for modern growth teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-white/50">
            <a href="#features" className="transition-colors hover:text-white/85">
              Features
            </a>
            <a href="#pipeline" className="transition-colors hover:text-white/85">
              Pipeline
            </a>
            <a href="#pricing" className="transition-colors hover:text-white/85">
              Pricing
            </a>
            <a href="#faq" className="transition-colors hover:text-white/85">
              FAQ
            </a>
            <button
              type="button"
              onClick={() => setModalMode("start")}
              className="transition-colors hover:text-white/85"
            >
              Get Started
            </button>
            <span className="text-white/35">
              © {new Date().getFullYear()} {BRAND_NAME}
            </span>
          </div>
        </div>
      </footer>

      {/* Interactive Start Free / Watch Demo Modal */}
      {modalMode && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#0A0A0C] p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={closeModal}
              className="absolute right-5 top-5 rounded-full p-1.5 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {modalMode === "start" ? (
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-studio-gradient">
                  {BRAND_NAME} Studio
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white/90">
                  Turn a product link into UGC
                </h3>
                <p className="mt-2 text-sm text-white/60">
                  Paste your store or product URL to preview how {BRAND_NAME}{" "}
                  generates scripts, avatars, and voiceovers.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-sm font-medium text-white/90">
                      Pipeline queued for preview
                    </p>
                    <p className="mt-1 truncate text-xs text-white/60">
                      {productUrl}
                    </p>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="bg-studio-gradient mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-white"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleGenerate} className="mt-6 space-y-4">
                    <input
                      type="url"
                      required
                      value={productUrl}
                      onChange={(e) => setProductUrl(e.target.value)}
                      placeholder="https://yourstore.com/products/serum"
                      className="w-full rounded-xl border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white/90 placeholder:text-white/35 focus:border-[#7C3AED] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-studio-gradient inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white shadow-[0_0_28px_rgba(124,58,237,0.35)]"
                    >
                      Generate UGC Preview
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-studio-gradient">
                  Studio Walkthrough
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white/90">
                  Script to TikTok-ready ad in 90s
                </h3>
                <div className="mt-5 flex aspect-video flex-col items-center justify-center rounded-xl border border-white/10 bg-[#050505] p-6 text-center">
                  <div className="bg-studio-gradient flex h-12 w-12 items-center justify-center rounded-full shadow-[0_0_28px_rgba(59,130,246,0.45)]">
                    <Play className="h-5 w-5 fill-white text-white" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-white/85">
                    AI Pipeline Preview
                  </p>
                  <p className="mt-1 text-xs text-white/50">
                    URL Ingestion → Hook Script → AI Avatar → Neural Voice →
                    Auto-Captions
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
