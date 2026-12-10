"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const TOTAL_FRAMES = 80;
const SEQUENCE_PATH = (index: number) =>
  `/sequence/frame_${index}_delay-0.04s.webp`;

interface PhoneScrollProps {
  brandName?: string;
  onStartFree?: () => void;
  onWatchDemo?: () => void;
}

export default function PhoneScroll({
  brandName = "Aura",
  onStartFree,
  onWatchDemo,
}: PhoneScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const currentFrameRef = useRef<number>(0);
  const targetFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring physics prevents any frame stepping or scroll jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.25,
    restDelta: 0.0005,
  });

  // Map scroll progress (0 -> 1) across the 80-frame disassembly & reassembly arc:
  // 0%   -> frame 0  (assembled UGC phone)
  // 30%  -> frame 36 (layers begin separating)
  // 60%  -> frame 79 (fully exploded internal layers)
  // 90%+ -> frame 0  (reassembled finished UGC video)
  const mappedFrame = useTransform(
    smoothProgress,
    [0, 0.3, 0.6, 0.72, 0.92, 1],
    [0, 36, TOTAL_FRAMES - 1, TOTAL_FRAMES - 1, 0, 0]
  );

  // Story Beat 1 (0% Scroll)
  const heroOpacity = useTransform(smoothProgress, [0, 0.14, 0.22], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.22], [0, -28]);
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0]);

  // Story Beat 2 (30% Scroll)
  const stepTwoOpacity = useTransform(
    smoothProgress,
    [0.18, 0.27, 0.37, 0.45],
    [0, 1, 1, 0]
  );
  const stepTwoX = useTransform(
    smoothProgress,
    [0.18, 0.27, 0.45],
    [-32, 0, -20]
  );

  // Story Beat 3 (60% Scroll)
  const stepThreeOpacity = useTransform(
    smoothProgress,
    [0.47, 0.56, 0.68, 0.76],
    [0, 1, 1, 0]
  );
  const stepThreeX = useTransform(
    smoothProgress,
    [0.47, 0.56, 0.76],
    [32, 0, 20]
  );

  // Story Beat 4 (90% Scroll)
  const ctaOpacity = useTransform(smoothProgress, [0.79, 0.88, 1], [0, 1, 1]);
  const ctaY = useTransform(smoothProgress, [0.79, 0.9, 1], [28, 0, 0]);
  const ctaPointerEvents = useTransform(smoothProgress, (v) =>
    v >= 0.82 ? "auto" : "none"
  );

  const drawFrame = useCallback((frameIndex: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const clamped = Math.max(
      0,
      Math.min(TOTAL_FRAMES - 1, Math.round(frameIndex))
    );

    if (!force && lastDrawnFrameRef.current === clamped) return;

    const img = imagesRef.current[clamped];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    if (width === 0 || height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, width, height);

    // Contain fit ensures complete visibility across desktop and mobile
    const scale = Math.min(
      width / img.naturalWidth,
      height / img.naturalHeight
    );
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const offsetX = (width - drawW) / 2;
    const offsetY = (height - drawH) / 2;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

    lastDrawnFrameRef.current = clamped;
  }, []);

  // Preload all 80 WebP frames on mount to prevent scroll flickering
  useEffect(() => {
    let isCancelled = false;
    let completed = 0;

    const loadImages = () => {
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const img = new Image();
        img.decoding = "async";
        img.src = SEQUENCE_PATH(i);

        const handleDone = () => {
          if (isCancelled) return;
          imagesRef.current[i] = img;
          completed += 1;
          setLoadedCount(completed);

          // Render initial frame immediately when ready
          if (i === 0 && !prefersReducedMotion) {
            drawFrame(0, true);
          }
          if (prefersReducedMotion && i === TOTAL_FRAMES - 1) {
            drawFrame(TOTAL_FRAMES - 1, true);
          }

          if (completed === TOTAL_FRAMES) {
            setIsReady(true);
          }
        };

        img.onload = handleDone;
        img.onerror = handleDone;
      }
    };

    loadImages();

    return () => {
      isCancelled = true;
    };
  }, [drawFrame, prefersReducedMotion]);

  // Update target frame from Framer Motion mapped value
  useEffect(() => {
    if (prefersReducedMotion) return;

    const unsubscribe = mappedFrame.on("change", (latest) => {
      targetFrameRef.current = latest;
    });

    return () => unsubscribe();
  }, [mappedFrame, prefersReducedMotion]);

  // Continuous requestAnimationFrame loop with lerp for silky-smooth frame transitions
  useEffect(() => {
    if (!isReady) return;

    if (prefersReducedMotion) {
      drawFrame(TOTAL_FRAMES - 1, true);
      return;
    }

    const renderTick = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.22;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      drawFrame(currentFrameRef.current);
      rafIdRef.current = window.requestAnimationFrame(renderTick);
    };

    drawFrame(currentFrameRef.current, true);
    rafIdRef.current = window.requestAnimationFrame(renderTick);

    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [drawFrame, isReady, prefersReducedMotion]);

  // Redraw crisp canvas on viewport resize or DPR change
  useEffect(() => {
    const handleResize = () => {
      const frameToDraw = prefersReducedMotion
        ? TOTAL_FRAMES - 1
        : currentFrameRef.current;
      drawFrame(frameToDraw, true);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame, prefersReducedMotion]);

  const loadPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  // Reduced-motion static fallback view
  if (prefersReducedMotion) {
    return (
      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 py-24">
        <div className="relative flex h-[60vh] w-full max-w-5xl items-center justify-center">
          <canvas
            ref={canvasRef}
            aria-label="Exploded view of AI UGC video studio pipeline inside smartphone"
            className="canvas-seamless-mask block h-full w-full"
          />
        </div>
        <div className="relative z-10 mt-8 max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-studio-gradient">
            {brandName} AI Studio
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white/90 sm:text-6xl">
            {brandName}: AI UGC Videos That Sell
          </h1>
          <p className="mt-4 text-base text-white/60 sm:text-lg">
            From product link to scroll-stopping creator video in minutes.
            Realistic creators, natural voices, and edits tuned for TikTok,
            Reels, and Shorts.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onStartFree}
              className="bg-studio-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white shadow-[0_0_32px_rgba(124,58,237,0.35)] transition-transform hover:scale-[1.02] active:scale-[0.99]"
            >
              Start Free
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onWatchDemo}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-white/90 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Watch Demo
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Interactive AI UGC Pipeline Showcase"
      className="relative h-[400vh] w-full bg-[#050505]"
    >
      {/* Preloader overlay while 80 frames buffer into memory */}
      {!isReady && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-500"
        >
          <div className="relative flex h-14 w-14 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <div className="h-14 w-14 animate-spin rounded-full border-2 border-transparent border-t-[#7C3AED] border-r-[#3B82F6]" />
            <span className="text-[11px] font-medium tabular-nums text-white/80">
              {loadPercent}%
            </span>
          </div>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.24em] text-white/50">
            Loading Studio Sequence
          </p>
        </div>
      )}

      {/* Sticky 100vh Viewport */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#050505]">
        {/* Centered HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          aria-label="3D smartphone exploding into script, avatar, voice, and video layers"
          className="canvas-seamless-mask block h-full w-full"
        />

        {/* Subtle ambient radial vignette so overlay typography stays crisp */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,5,5,0.1)_0%,rgba(5,5,5,0.55)_78%,rgba(5,5,5,0.92)_100%)]" />

        {/* Story Overlay Container */}
        <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-6 sm:px-10 lg:px-16">
          {/* 0% Scroll: Centered Hero Title */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY }}
            className="mx-auto flex max-w-3xl flex-col items-center text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#050505]/70 px-3.5 py-1 backdrop-blur-md">
              <span className="bg-studio-gradient h-1.5 w-1.5 rounded-full" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/75">
                AI UGC Video Studio
              </span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-white/90 drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
              {brandName}: AI UGC Videos That Sell
            </h1>

            <p className="mt-4 max-w-xl rounded-full bg-[#050505]/45 px-4 py-1.5 text-sm text-white/60 backdrop-blur-[2px] sm:text-lg">
              From product link to scroll-stopping creator video in minutes.
            </p>
          </motion.div>

          {/* 30% Scroll: Left Aligned — Phone Begins Exploding */}
          <motion.div
            style={{ opacity: stepTwoOpacity, x: stepTwoX }}
            className="absolute left-6 right-6 max-w-md sm:left-10 lg:left-16"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <span className="bg-studio-gradient h-[2px] w-7 rounded-full" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                01 — Pipeline
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white/90 drop-shadow-[0_2px_20px_rgba(0,0,0,0.95)] sm:text-5xl">
              Script. Avatar. Voice.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
              Paste a URL. Our engine writes high-converting hooks, casts a
              lifelike creator, and synthesizes natural studio delivery.
            </p>
          </motion.div>

          {/* 60% Scroll: Right Aligned — Phone Fully Exploded */}
          <motion.div
            style={{ opacity: stepThreeOpacity, x: stepThreeX }}
            className="absolute left-6 right-6 ml-auto max-w-md text-left sm:left-auto sm:right-10 sm:text-right lg:right-16"
          >
            <div className="mb-3 flex items-center gap-2.5 sm:justify-end">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                02 — Architecture
              </span>
              <span className="bg-studio-gradient h-[2px] w-7 rounded-full" />
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white/90 drop-shadow-[0_2px_20px_rgba(0,0,0,0.95)] sm:text-5xl">
              Every Layer, Generated by AI.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
              Realistic creators, natural voices, and edits tuned for TikTok,
              Reels, and Shorts.
            </p>
          </motion.div>

          {/* 90% Scroll: Centered Final CTA — Phone Reassembles */}
          <motion.div
            style={{
              opacity: ctaOpacity,
              y: ctaY,
              pointerEvents: ctaPointerEvents,
            }}
            className="mx-auto flex max-w-2xl flex-col items-center text-center"
          >
            <div className="rounded-3xl border border-white/[0.08] bg-[#050505]/75 px-6 py-8 backdrop-blur-xl sm:px-10 sm:py-10">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-studio-gradient">
                Ready to Scale Creative
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white/90 sm:text-5xl">
                Create Your First UGC Video.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-white/60 sm:text-base">
                Launch winning ad variations in minutes — zero studio shoots or
                shipping delays.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartFree}
                  className="bg-studio-gradient group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white shadow-[0_0_32px_rgba(124,58,237,0.4)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] active:scale-[0.98]"
                >
                  Start Free
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onWatchDemo}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-white/90 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.09]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch Demo
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle 0% Scroll Indicator */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/50">
            Scroll to explore
          </span>
          <div className="h-8 w-[1px] overflow-hidden bg-white/15">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{
                repeat: Infinity,
                duration: 1.6,
                ease: "easeInOut",
              }}
              className="bg-studio-gradient h-1/2 w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
