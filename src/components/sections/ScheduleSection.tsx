"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarPlus, Flag, Navigation } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";
import { useEventClock } from "@/components/providers/ClockProvider";
import { usePortalUI } from "@/components/providers/PortalUIProvider";
import { downloadHackathonIcs } from "@/lib/ics";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ScheduleSection() {
  const { snapshot } = useEventClock();
  const { showToast } = usePortalUI();
  const [userSelectedDay, setUserSelectedDay] = useState<1 | 2 | null>(null);

  const selectedDay: 1 | 2 =
    userSelectedDay ?? snapshot?.activeScheduleItem?.day ?? 1;
  const setSelectedDay = (day: 1 | 2) => setUserSelectedDay(day);

  const items = eventConfig.timeline.filter((item) => item.day === selectedDay);
  const activeId = snapshot?.activeScheduleItem?.id ?? null;

  const jumpToCurrent = () => {
    const active = snapshot?.activeScheduleItem;
    if (!active) return;
    setSelectedDay(active.day);
    window.setTimeout(() => {
      const el = document.getElementById(`sched-${active.id}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 120);
  };

  const handleDownloadIcs = () => {
    downloadHackathonIcs();
    showToast("Calendar file (.ics) downloaded");
  };

  return (
    <section
      id="schedule"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="24-Hour Schedule · IST"
            title="Every Hour Counts"
            description="All times are listed in Indian Standard Time (UTC+05:30). Checkpoint deadlines are highlighted so your team can plan sprints asynchronously."
            action={
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={jumpToCurrent}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                  <span>Jump to current activity</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span>Add to Calendar</span>
                </button>
              </div>
            }
          />
        </Reveal>

        {/* Segmented Day Switcher */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Schedule days"
            className="inline-grid w-full grid-cols-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 sm:w-auto"
          >
            {[
              { day: 1 as const, label: "DAY 01 — SATURDAY", sub: "2 January 2027" },
              { day: 2 as const, label: "DAY 02 — SUNDAY", sub: "3 January 2027" },
            ].map((tab) => {
              const isSelected = selectedDay === tab.day;
              return (
                <button
                  key={tab.day}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedDay(tab.day)}
                  className={`relative min-h-[48px] rounded-lg px-4 py-2 text-left transition-colors sm:px-6 ${
                    isSelected
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="schedule-day-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                    />
                  )}
                  <span className="relative block font-mono text-[11px] font-semibold tracking-[0.08em]">
                    {tab.label}
                  </span>
                  <span className="relative mt-0.5 block text-[11px] opacity-80">
                    {tab.sub}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              Checkpoint / Deadline
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]" />
              Sprint / Milestone
            </span>
          </div>
        </div>

        {/* Schedule List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDay}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="surface-card mt-6 overflow-hidden rounded-2xl divide-y divide-[var(--border-subtle)]"
          >
            {items.map((item) => {
              const isCurrent =
                snapshot !== null &&
                snapshot.phase !== "before" &&
                activeId === item.id;
              const isNextUp =
                snapshot?.phase === "before" && item.id === "d1-kickoff";
              const isCheckpoint =
                item.kind === "checkpoint" || item.kind === "deadline";

              return (
                <div
                  key={item.id}
                  id={`sched-${item.id}`}
                  className={`relative grid grid-cols-1 gap-3 px-5 py-4 transition-colors sm:grid-cols-12 sm:items-center sm:gap-5 sm:px-6 sm:py-5 ${
                    isCurrent
                      ? "bg-[var(--accent-soft)]/60"
                      : isCheckpoint
                        ? "bg-[var(--bg-elevated)]/45"
                        : "hover:bg-[var(--bg-elevated)]/25"
                  }`}
                >
                  {/* Active left bar indicator */}
                  {(isCurrent || isCheckpoint) && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] ${
                        isCurrent
                          ? "bg-[var(--accent)]"
                          : item.kind === "deadline"
                            ? "bg-[var(--warning)]"
                            : "bg-[var(--accent)]/60"
                      }`}
                    />
                  )}

                  {/* Time */}
                  <div className="sm:col-span-3">
                    <p
                      className={`tabular-nums-strict font-mono text-xs font-semibold tracking-[0.04em] sm:text-[13px] ${
                        isCheckpoint || isCurrent
                          ? "text-[var(--accent-text)]"
                          : "text-[var(--text-primary)]"
                      }`}
                    >
                      {item.timeLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      {item.kind === "deadline"
                        ? "Hard Freeze · IST"
                        : item.kind === "checkpoint"
                          ? "Checkpoint · IST"
                          : item.kind === "evaluation"
                            ? "Judging Phase"
                            : "IST"}
                    </p>
                  </div>

                  {/* Title & description */}
                  <div className="sm:col-span-6">
                    <div className="flex flex-wrap items-center gap-2">
                      {isCheckpoint && (
                        <Flag className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                      )}
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
                        {item.title}
                      </h3>
                      {isCurrent && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse-dot" />
                          You are here
                        </span>
                      )}
                      {isNextUp && (
                        <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                          Starts here
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>

                  {/* Action */}
                  <div className="flex sm:col-span-3 sm:justify-end">
                    {item.linkKey ? (
                      <ActionLink
                        linkKey={item.linkKey}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]"
                      >
                        <span>{item.linkLabel ?? "Open"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </ActionLink>
                    ) : (
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                        {item.kind === "checkpoint" ? "Mentor review" : item.kind}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
