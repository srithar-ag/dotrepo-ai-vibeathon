"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Award, Briefcase, CheckCircle2 } from "lucide-react";
import { eventConfig, type PrizeTier } from "@/config/eventConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

function AnimatedPrizeCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    if (!inView || shouldReduceMotion) return;

    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease out
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimatedValue(Math.round(target * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, shouldReduceMotion]);

  const value = shouldReduceMotion ? target : animatedValue;

  return (
    <span ref={ref} className="tabular-nums-strict">
      ₹{value.toLocaleString("en-IN")}
    </span>
  );
}

function CustomTrophyGraphic() {
  return (
    <svg
      viewBox="0 0 96 96"
      className="h-16 w-16 sm:h-20 sm:w-20"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldCup" x1="20" y1="12" x2="76" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="48%" stopColor="#D4A64A" />
          <stop offset="100%" stopColor="#8F651D" />
        </linearGradient>
        <linearGradient id="goldBase" x1="28" y1="68" x2="68" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9C775" />
          <stop offset="100%" stopColor="#7C5619" />
        </linearGradient>
      </defs>
      {/* Subtle aura */}
      <circle cx="48" cy="36" r="30" fill="#D4A64A" opacity="0.1" />
      {/* Handles */}
      <path
        d="M27 24H17C17 37 22 44 31 46"
        stroke="url(#goldCup)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M69 24H79C79 37 74 44 65 46"
        stroke="url(#goldCup)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cup body */}
      <path
        d="M27 18H69V36C69 47.598 59.598 57 48 57C36.402 57 27 47.598 27 36V18Z"
        fill="url(#goldCup)"
        fillOpacity="0.16"
        stroke="url(#goldCup)"
        strokeWidth="3.2"
      />
      {/* Inner faceted mark */}
      <path
        d="M48 27L52.5 34.5L48 42L43.5 34.5L48 27Z"
        fill="#FDE68A"
        opacity="0.85"
      />
      {/* Stem & pedestal */}
      <path d="M48 57V70" stroke="url(#goldCup)" strokeWidth="4" strokeLinecap="round" />
      <rect x="33" y="70" width="30" height="6" rx="2" fill="url(#goldBase)" />
      <rect x="25" y="78" width="46" height="6" rx="3" fill="url(#goldBase)" opacity="0.85" />
    </svg>
  );
}

function PrizeCard({ tier }: { tier: PrizeTier }) {
  const isWinner = tier.accent === "gold";
  const isSilver = tier.accent === "silver";

  const borderStyle = isWinner
    ? "border-[#D4A64A]/50 bg-[linear-gradient(180deg,rgba(212,166,74,0.10)_0%,var(--bg-card)_46%)]"
    : isSilver
      ? "border-[#94A3B8]/40 bg-[linear-gradient(180deg,rgba(148,163,184,0.08)_0%,var(--bg-card)_42%)]"
      : "border-[#B47B52]/40 bg-[linear-gradient(180deg,rgba(180,123,82,0.08)_0%,var(--bg-card)_42%)]";

  const accentText = isWinner
    ? "text-[#D4A64A]"
    : isSilver
      ? "text-[#94A3B8]"
      : "text-[#B47B52]";

  // Mobile ordering: Winner FIRST, then 1st Runner-Up, then 2nd Runner-Up
  const orderClass = isWinner
    ? "order-1 md:order-2 md:-translate-y-4"
    : isSilver
      ? "order-2 md:order-1 md:translate-y-2"
      : "order-3 md:order-3 md:translate-y-4";

  return (
    <div
      className={`relative flex flex-col justify-between rounded-2xl border p-6 shadow-[var(--shadow-card)] transition-transform duration-300 sm:p-7 ${borderStyle} ${orderClass} ${
        isWinner ? "min-h-[340px] sm:p-8" : "min-h-[285px]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`font-mono text-xs font-semibold uppercase tracking-[0.16em] ${accentText}`}
        >
          {tier.title}
        </span>
        <span
          className={`rounded-full border border-current/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] ${accentText}`}
        >
          #{tier.rankLabel}
        </span>
      </div>

      <div className="my-7 flex flex-col items-start">
        {isWinner ? (
          <div className="mb-5">
            <CustomTrophyGraphic />
          </div>
        ) : (
          <div
            className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-current/25 bg-[var(--bg-secondary)] ${accentText}`}
          >
            <Award className="h-6 w-6" />
          </div>
        )}

        <p className="tabular-nums-strict font-[family-name:var(--font-heading)] text-[clamp(2.2rem,4.5vw,3.2rem)] font-bold leading-none tracking-[-0.04em] text-[var(--text-primary)]">
          {tier.formattedAmount}
        </p>
        <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          {tier.detail}
        </p>
      </div>

      <div className="h-px w-full bg-[var(--border-subtle)]" />
      <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
        {isWinner
          ? "Top overall project across innovation, AI implementation, prototype reliability, and engineering craft."
          : isSilver
            ? "Awarded to the second-highest evaluated team across the 100-point rubric."
            : "Awarded to the third-highest evaluated team across the 100-point rubric."}
      </p>
    </div>
  );
}

function CertificatePreview() {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 8 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      className="[perspective:1100px]"
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[linear-gradient(145deg,var(--bg-elevated)_0%,var(--bg-card)_55%,var(--bg-secondary)_100%)] p-6 shadow-[var(--shadow-elevated)] transition-transform duration-200 ease-out sm:p-8"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Subtle hairline inner border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-[var(--border-subtle)]"
        />

        {/* Subtle geometric sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(184,255,87,0.12)_0%,transparent_70%)]"
        />

        <div className="relative flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-text)]">
            {eventConfig.identity.name}
          </span>
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Preview Layout
          </span>
        </div>

        <div className="relative my-8 border-y border-[var(--border-subtle)] py-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Certificate of Participation
          </p>
          <p className="mt-3 font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            Participant Name
          </p>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
            For successfully completing the 24-hour online AI Vibeathon and
            submitting the required final project deliverables on 2–3 January 2027.
          </p>
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          <span>24-Hour AI Hackathon · 2027</span>
          <span>Eligible Finishers</span>
        </div>
      </div>
    </div>
  );
}

export function PrizesSection() {
  return (
    <section
      id="prizes"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[340px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,166,74,0.08)_0%,rgba(184,255,87,0.05)_45%,transparent_75%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Prizes & Rewards"
            title="Build Something Worth Winning."
            align="center"
          />
        </Reveal>

        {/* Big animated cash pool */}
        <Reveal delay={0.05} className="mt-10 flex flex-col items-center text-center">
          <div className="inline-flex flex-col items-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-8 py-6 shadow-[var(--shadow-card)] sm:px-12 sm:py-7">
            <p className="font-[family-name:var(--font-heading)] text-[clamp(3rem,8vw,5.2rem)] font-bold leading-none tracking-[-0.045em] text-[var(--text-primary)]">
              <AnimatedPrizeCounter target={eventConfig.prizes.totalPool} />
            </p>
            <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-text)]">
              {eventConfig.prizes.totalPoolLabel}
            </p>
          </div>
        </Reveal>

        {/* Podium Cards */}
        <Reveal delay={0.08} className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:items-end md:gap-6 md:pb-4">
          {eventConfig.prizes.tiers.map((tier) => (
            <PrizeCard key={tier.id} tier={tier} />
          ))}
        </Reveal>

        {/* Additional Opportunities + Digital Certificate Preview */}
        <div className="mt-16 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="flex flex-col gap-5 lg:col-span-6">
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Briefcase className="h-5 w-5" />
              </div>
              <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
                ADDITIONAL OPPORTUNITIES
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {eventConfig.prizes.internship.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {eventConfig.prizes.internship.description}
              </p>
            </div>

            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--success)]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--success)]">
                PARTICIPATION CERTIFICATE
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {eventConfig.prizes.certificate.description}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <CertificatePreview />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
