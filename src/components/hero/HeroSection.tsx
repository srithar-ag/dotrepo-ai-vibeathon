"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Calendar, Clock, Globe2, ShieldCheck, Trophy } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";
import { EventCountdown } from "@/components/hero/EventCountdown";

const NeuralSphereCanvas = dynamic(
  () =>
    import("@/components/hero/NeuralSphereCanvas").then(
      (mod) => mod.NeuralSphereCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="aspect-square w-full max-w-[460px] rounded-full border border-[var(--border-subtle)]/50 bg-[radial-gradient(circle,var(--accent-soft)_0%,transparent_70%)]"
      />
    ),
  }
);

const EVENT_PILLS = [
  { icon: Calendar, label: eventConfig.schedule.displayDateRange },
  { icon: Clock, label: eventConfig.schedule.startTimeDisplay },
  { icon: ShieldCheck, label: "24 HOURS" },
  { icon: Globe2, label: "FULLY ONLINE" },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-8 sm:pb-24 sm:pt-12 lg:pt-16"
    >
      {/* Subtle architectural background grid + soft radial lighting */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern bg-grid-mask pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,255,87,0.10)_0%,rgba(139,92,246,0.06)_45%,transparent_75%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                {eventConfig.identity.badge}
              </span>
            </div>

            {/* Editorial Title */}
            <h1 className="mt-5 font-[family-name:var(--font-heading)] text-[clamp(2.5rem,7.2vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[var(--text-primary)]">
              {eventConfig.identity.name}
            </h1>

            <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)] sm:text-sm">
              24-HOUR AI HACKATHON
            </p>

            {/* Tagline */}
            <p className="mt-6 max-w-xl font-[family-name:var(--font-heading)] text-[clamp(1.25rem,2.6vw,1.7rem)] font-medium leading-[1.25] tracking-[-0.02em] text-[var(--text-primary)]">
              24 Hours. One Idea.{" "}
              <span className="text-[var(--text-secondary)]">
                Build the Future.
              </span>
            </p>

            {/* Supporting copy */}
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {eventConfig.identity.heroDescription}
            </p>

            {/* Prominent prize highlight */}
            <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 shadow-sm">
              <Trophy className="h-4.5 w-4.5 shrink-0 text-[var(--accent-text)]" />
              <div className="flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                  {eventConfig.prizes.totalPoolFormatted}
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-text)]">
                  CASH PRIZE POOL
                </span>
              </div>
            </div>

            {/* Key event details */}
            <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
              {EVENT_PILLS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--text-secondary)]"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                  <span className="truncate">{label}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#event-flow"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] sm:w-auto"
              >
                <span>Explore Event Flow</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#rules"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-6 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)] sm:w-auto"
              >
                View Guidelines
              </a>
            </div>
          </motion.div>

          {/* Right Procedural 3D Neural Sphere (desktop only for clean above-fold mobile UX) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="hidden items-center justify-center lg:col-span-5 lg:flex"
          >
            <NeuralSphereCanvas />
          </motion.div>
        </div>

        {/* Real-time Event Countdown */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12 lg:mt-14"
        >
          <EventCountdown />
        </motion.div>
      </div>
    </section>
  );
}
