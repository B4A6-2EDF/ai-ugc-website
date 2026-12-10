"use client";

import React, { useState } from "react";
import {
  Check,
  FileText,
  Mic,
  Play,
  Sparkles,
  UserCheck,
  Video,
} from "lucide-react";

interface ProductPreset {
  id: string;
  label: string;
  url: string;
  creator: string;
  role: string;
  language: string;
  duration: string;
  hook: string;
  script: string[];
  metrics: string;
}

const PRESETS: ProductPreset[] = [
  {
    id: "serum",
    label: "Glow Serum",
    url: "https://lumaskin.co/products/barrier-glow-serum",
    creator: "Maya — Skincare Creator",
    role: "Natural daylight · Handheld 9:16",
    language: "English (US) · Warm & Conversational",
    duration: "0:28",
    hook: "Wait—why did nobody tell me my moisturizer was blocking my vitamin C?",
    script: [
      "[0:00–0:04] Hook: Hold bottle close to lens, subtle smile, rapid cut.",
      "[0:04–0:15] Problem/Proof: Show texture swatch on wrist in window light.",
      "[0:15–0:28] CTA: Overlay dynamic TikTok captions + 20% off code.",
    ],
    metrics: "3.4x ROAS · 44% 3s Hold Rate",
  },
  {
    id: "earbuds",
    label: "ANC Earbuds",
    url: "https://soundcore.example/products/pulse-pro",
    creator: "Liam — Tech Reviewer",
    role: "Desk studio · Crisp 60fps",
    language: "English (UK) · Energetic",
    duration: "0:32",
    hook: "I wore these on a 6-hour flight and forgot the cabin noise existed.",
    script: [
      "[0:00–0:05] Hook: Unbox case one-handed while walking through airport.",
      "[0:05–0:19] Demo: Cut to decibel waveform overlay & transparency mode.",
      "[0:19–0:32] CTA: Link in bio comparison vs $249 flagships.",
    ],
    metrics: "2.9x ROAS · 51% 3s Hold Rate",
  },
  {
    id: "matcha",
    label: "Ceremonial Matcha",
    url: "https://kyotoleaf.example/products/first-harvest",
    creator: "Sora — Lifestyle Creator",
    role: "Morning kitchen · Aesthetic pour",
    language: "Spanish / English · Bilingual",
    duration: "0:24",
    hook: "POV: You quit the 2 PM coffee crash in three days flat.",
    script: [
      "[0:00–0:04] Hook: Ice cubes dropping into glass, vibrant emerald pour.",
      "[0:04–0:14] Voiceover: Smooth L-theanine focus without jitters.",
      "[0:14–0:24] CTA: First-order starter whisk bundle callout.",
    ],
    metrics: "4.1x ROAS · 48% 3s Hold Rate",
  },
];

const PIPELINE_TABS = [
  { id: "script", label: "01. Script", icon: FileText },
  { id: "avatar", label: "02. Avatar", icon: UserCheck },
  { id: "voice", label: "03. Voice", icon: Mic },
  { id: "video", label: "04. Video", icon: Video },
] as const;

type PipelineTab = (typeof PIPELINE_TABS)[number]["id"];

export default function StudioPreview({
  onStartFree,
}: {
  onStartFree: () => void;
}) {
  const [selectedPreset, setSelectedPreset] = useState<ProductPreset>(
    PRESETS[0]
  );
  const [activeTab, setActiveTab] = useState<PipelineTab>("script");

  return (
    <section
      id="pipeline"
      className="relative border-t border-white/[0.06] bg-[#050505] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-studio-gradient">
              Interactive Studio
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white/90 sm:text-4xl">
              Inspect every layer of the AI pipeline.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
              Select a product link below to preview how script, avatar, neural
              voice, and pacing assemble into a conversion-ready ad.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => {
              const active = preset.id === selectedPreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedPreset(preset)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? "bg-studio-gradient text-white shadow-[0_0_20px_rgba(124,58,237,0.35)]"
                      : "border border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20 hover:text-white/90"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Layer Controls & Generated Output */}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.015] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#050505] px-4 py-3">
              <span className="truncate text-xs text-white/50">
                {selectedPreset.url}
              </span>
              <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/75">
                Parsed
              </span>
            </div>

            {/* 4 Layer Tabs */}
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PIPELINE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all ${
                      isActive
                        ? "border-[#7C3AED]/60 bg-[#7C3AED]/10 text-white"
                        : "border-white/[0.07] bg-white/[0.02] text-white/55 hover:border-white/15 hover:text-white/85"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Layer Detail */}
            <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#050505] p-6">
              {activeTab === "script" && (
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
                    Generated Hook & Beat Sheet
                  </p>
                  <p className="mt-3 text-base font-medium leading-relaxed text-white/90">
                    “{selectedPreset.hook}”
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-white/60">
                    {selectedPreset.script.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "avatar" && (
                <div className="space-y-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
                    AI Creator Casting
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-base font-medium text-white/90">
                        {selectedPreset.creator}
                      </p>
                      <p className="mt-1 text-xs text-white/60">
                        {selectedPreset.role}
                      </p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-white/75">
                      4K Lip-Sync
                    </span>
                  </div>
                  <p className="border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-white/60">
                    Calibrated natural eye contact, subtle camera micro-shake,
                    and product-in-hand framing matched to native TikTok and
                    Reels feeds.
                  </p>
                </div>
              )}

              {activeTab === "voice" && (
                <div className="space-y-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
                    Neural Voice Synthesis
                  </p>
                  <p className="text-base font-medium text-white/90">
                    {selectedPreset.language}
                  </p>
                  <div className="flex h-12 items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4">
                    {[35, 65, 90, 50, 80, 95, 45, 70, 85, 40, 60, 75, 50, 90, 55, 65, 35, 80].map(
                      (height, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${height}%` }}
                          className="bg-studio-gradient w-1.5 flex-1 rounded-full opacity-80"
                        />
                      )
                    )}
                  </div>
                  <p className="text-xs text-white/60">
                    Breath pauses, cadence emphasis, and instant localization
                    across 30+ languages without re-shooting.
                  </p>
                </div>
              )}

              {activeTab === "video" && (
                <div className="space-y-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
                    Final Render & Auto-Edit
                  </p>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                      <p className="text-sm font-semibold text-white/90">
                        9:16
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/50">
                        Vertical HD
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                      <p className="text-sm font-semibold text-white/90">
                        {selectedPreset.duration}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/50">
                        Runtime
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                      <p className="text-sm font-semibold text-white/90">
                        MP4
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/50">
                        Clean + Captions
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-white/60">
                    Benchmark performance: {selectedPreset.metrics}. Export
                    hook variations in one batch.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-white/50">
                Average render time: ~90 seconds per batch
              </span>
              <button
                type="button"
                onClick={onStartFree}
                className="bg-studio-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-white shadow-[0_0_24px_rgba(124,58,237,0.35)] transition-transform hover:scale-[1.02]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Generate With This Pipeline
              </button>
            </div>
          </div>

          {/* Right: Minimal 9:16 Mobile Ad Output Card */}
          <div className="flex items-center justify-center rounded-3xl border border-white/[0.08] bg-white/[0.015] p-8 lg:col-span-5">
            <div className="relative flex aspect-[9/16] w-full max-w-[270px] flex-col justify-between overflow-hidden rounded-[2.2rem] border border-white/15 bg-[#08080B] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.85)]">
              <div className="mx-auto h-5 w-24 rounded-full bg-black/90 ring-1 ring-white/10" />

              <div className="my-auto flex flex-col items-center text-center">
                <div className="bg-studio-gradient flex h-14 w-14 items-center justify-center rounded-full shadow-[0_0_32px_rgba(124,58,237,0.45)]">
                  <Play className="h-5 w-5 fill-white text-white" />
                </div>
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-white/50">
                  {selectedPreset.label}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug text-white/90">
                  “{selectedPreset.hook}”
                </p>
              </div>

              <div className="space-y-2 rounded-2xl border border-white/10 bg-black/60 p-3.5 backdrop-blur-md">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-white/85">
                    {selectedPreset.creator}
                  </span>
                  <span className="text-white/50">
                    {selectedPreset.duration}
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="bg-studio-gradient h-full w-2/3 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
