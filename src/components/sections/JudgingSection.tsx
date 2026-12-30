"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { eventConfig } from "@/config/eventConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

const TOTAL_POINTS = eventConfig.judgingCriteria.reduce(
  (sum, c) => sum + c.points,
  0
);

const RADIUS = 92;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 3.2;

export function JudgingSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(
    eventConfig.judgingCriteria[0].id
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;
  const activeCriterion =
    eventConfig.judgingCriteria.find((c) => c.id === activeId) ??
    eventConfig.judgingCriteria[0];

  // Build SVG segment arc offsets
  const segments = eventConfig.judgingCriteria.reduce<
    Array<{
      criterion: (typeof eventConfig.judgingCriteria)[number];
      dashLength: number;
      dashOffset: number;
    }>
  >((acc, criterion) => {
    const usedFraction = acc.reduce(
      (sum, item) => sum + item.criterion.points / TOTAL_POINTS,
      0
    );
    const segmentArc = (criterion.points / TOTAL_POINTS) * CIRCUMFERENCE;
    const dashLength = Math.max(0, segmentArc - GAP);
    const dashOffset = -(usedFraction * CIRCUMFERENCE);

    acc.push({ criterion, dashLength, dashOffset });
    return acc;
  }, []);

  return (
    <section
      id="judging"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Judging Criteria"
            title="What Makes a Winning Project?"
            description="Every eligible submission will be evaluated using a structured 100-point judging framework focusing on innovation, functionality, technical quality and real-world impact."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Segmented Circular Chart + Active Focus Panel */}
          <Reveal className="lg:col-span-5">
            <div className="surface-card sticky top-24 rounded-2xl p-6 sm:p-8">
              <div className="relative mx-auto flex aspect-square w-full max-w-[270px] items-center justify-center sm:max-w-[300px]">
                <svg
                  viewBox="0 0 240 240"
                  className="h-full w-full -rotate-90"
                  role="img"
                  aria-label={`Segmented circular chart showing 100 total judging points across ${eventConfig.judgingCriteria.length} criteria`}
                >
                  {/* Subtle inner track */}
                  <circle
                    cx="120"
                    cy="120"
                    r={RADIUS}
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth="22"
                    opacity="0.35"
                  />

                  {segments.map(({ criterion, dashLength, dashOffset }) => {
                    const isFocused = criterion.id === activeCriterion.id;
                    return (
                      <motion.circle
                        key={criterion.id}
                        cx="120"
                        cy="120"
                        r={RADIUS}
                        fill="none"
                        stroke={criterion.color}
                        strokeWidth={isFocused ? 28 : 22}
                        strokeLinecap="butt"
                        strokeDasharray={`${dashLength} ${CIRCUMFERENCE}`}
                        strokeDashoffset={dashOffset}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0.2 }
                        }
                        whileInView={{ opacity: isFocused ? 1 : 0.42 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="cursor-pointer outline-none"
                        role="button"
                        tabIndex={0}
                        aria-label={`${criterion.title}: ${criterion.points} points`}
                        onMouseEnter={() => setHoveredId(criterion.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => setSelectedId(criterion.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedId(criterion.id);
                          }
                        }}
                      />
                    );
                  })}
                </svg>

                {/* Center readout */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
                  <span className="tabular-nums-strict font-[family-name:var(--font-heading)] text-5xl font-bold tracking-[-0.04em] text-[var(--text-primary)]">
                    {TOTAL_POINTS}
                  </span>
                  <span className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    TOTAL POINTS
                  </span>
                </div>
              </div>

              {/* Active Criterion Spotlight */}
              <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: activeCriterion.color }}
                    />
                    <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold text-[var(--text-primary)]">
                      {activeCriterion.title}
                    </h3>
                  </div>
                  <span className="tabular-nums-strict shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {activeCriterion.points} pts
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeCriterion.description}
                </p>

                <ul className="mt-3 flex flex-col gap-1.5 border-t border-[var(--border-subtle)] pt-3">
                  {activeCriterion.focus.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-[var(--text-muted)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: activeCriterion.color }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Interactive Criteria Bars */}
          <div className="flex flex-col gap-2.5 lg:col-span-7">
            {eventConfig.judgingCriteria.map((criterion, index) => {
              const isSelected = criterion.id === activeCriterion.id;
              const widthPct = (criterion.points / 20) * 100;

              return (
                <Reveal key={criterion.id} delay={index * 0.025}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onMouseEnter={() => setHoveredId(criterion.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setSelectedId(criterion.id)}
                    className={`group w-full rounded-xl border p-4 text-left transition-all duration-200 sm:px-5 sm:py-4 ${
                      isSelected
                        ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-sm"
                        : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform group-hover:scale-125"
                          style={{ backgroundColor: criterion.color }}
                        />
                        <span className="truncate text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
                          {criterion.title}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-baseline gap-1 font-mono">
                        <span className="tabular-nums-strict text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                          {criterion.points}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)]">
                          pts
                        </span>
                      </div>
                    </div>

                    {/* Horizontal bar */}
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                      <motion.div
                        initial={shouldReduceMotion ? false : { width: 0 }}
                        whileInView={{ width: `${widthPct}%` }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.65,
                          delay: index * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: criterion.color }}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden pt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
                        >
                          {criterion.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                </Reveal>
              );
            })}

            {/* Accessible table equivalent for screen readers */}
            <div className="sr-only">
              <table>
                <caption>AI Vibeathon 100-point judging criteria breakdown</caption>
                <thead>
                  <tr>
                    <th>Criterion</th>
                    <th>Points</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {eventConfig.judgingCriteria.map((c) => (
                    <tr key={c.id}>
                      <td>{c.title}</td>
                      <td>{c.points}</td>
                      <td>{c.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
