"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  ChevronDown,
  Code2,
  FileCheck2,
  GitBranch,
  Layers,
  Lock,
  MoonStar,
  Rocket,
  Scale,
} from "lucide-react";
import { eventConfig, type EventStage } from "@/config/eventConfig";
import { useEventClock } from "@/components/providers/ClockProvider";
import { getStageStatus, type StageStatus } from "@/lib/eventTime";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/MotionPrimitives";

const ICON_MAP = {
  rocket: Rocket,
  "git-branch": GitBranch,
  code: Code2,
  layers: Layers,
  activity: Activity,
  moon: MoonStar,
  "file-check": FileCheck2,
  lock: Lock,
  scale: Scale,
} as const;

function StatusBadge({ status }: { status: StageStatus }) {
  const styles: Record<StageStatus, string> = {
    Upcoming:
      "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)]",
    Active:
      "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]",
    Closed:
      "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]",
    Evaluation:
      "border-[var(--border-strong)] bg-[var(--accent-secondary-soft)] text-[var(--text-primary)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${styles[status]}`}
    >
      {status === "Active" && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse-dot"
        />
      )}
      {status}
    </span>
  );
}

export function EventFlowSection() {
  const { nowMs, snapshot } = useEventClock();
  const [userSelectedId, setUserSelectedId] = useState<string | null>(null);

  const selectedId =
    userSelectedId !== null
      ? userSelectedId
      : (snapshot?.currentStage?.id ?? eventConfig.stages[0].id);

  const setSelectedId = (id: string) => setUserSelectedId(id);

  const activeStage: EventStage =
    eventConfig.stages.find((s) => s.id === selectedId) ?? eventConfig.stages[0];

  const getStatus = (stage: EventStage): StageStatus =>
    nowMs === null ? "Upcoming" : getStageStatus(stage, nowMs);

  const selectedStatus = getStatus(activeStage);
  const SelectedIcon = ICON_MAP[activeStage.iconKey];

  const activeIndex = eventConfig.stages.findIndex(
    (s) => s.id === (snapshot?.currentStage?.id ?? eventConfig.stages[0].id)
  );
  const progressRatio =
    snapshot?.phase === "before"
      ? 0
      : snapshot?.phase === "completed"
        ? 100
        : (activeIndex / (eventConfig.stages.length - 1)) * 100;

  return (
    <section
      id="event-flow"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Event Flow"
            title="From Idea to Impact"
            description="Follow all nine stages of the 24-hour build window. Select any stage to review its exact window, deliverables, and instructions."
          />
        </Reveal>

        {/* Desktop horizontal connected progression */}
        <Reveal delay={0.05} className="mt-12 hidden lg:block">
          <div className="relative px-4 pt-2 pb-6">
            {/* Base rail line */}
            <div
              aria-hidden="true"
              className="absolute left-8 right-8 top-[30px] h-[2px] bg-[var(--border-subtle)]"
            />
            {/* Active animated rail line */}
            <div
              aria-hidden="true"
              className="absolute left-8 top-[30px] h-[2px] bg-[var(--accent)] transition-all duration-700 ease-out"
              style={{
                width: `calc((100% - 4rem) * ${progressRatio / 100})`,
              }}
            />

            <div className="relative grid grid-cols-9 gap-2">
              {eventConfig.stages.map((stage) => {
                const status = getStatus(stage);
                const isSelected = stage.id === activeStage.id;
                const isCurrentLive = snapshot?.phase === "live" && status === "Active";
                const Icon = ICON_MAP[stage.iconKey];

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedId(stage.id)}
                    className="group flex flex-col items-center text-center focus-visible:rounded-xl"
                  >
                    <span
                      className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 ${
                        isSelected
                          ? "scale-110 border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_0_6px_var(--accent-soft)]"
                          : isCurrentLive
                            ? "border-[var(--accent-border)] bg-[var(--bg-card)] text-[var(--accent-text)]"
                            : status === "Closed"
                              ? "border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                      {isCurrentLive && !isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent)] animate-pulse-dot"
                        />
                      )}
                    </span>

                    <span
                      className={`mt-3 font-mono text-[10px] font-semibold tracking-[0.12em] ${
                        isSelected
                          ? "text-[var(--accent-text)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span
                      className={`mt-1 line-clamp-2 text-[11.5px] font-medium leading-snug transition-colors ${
                        isSelected
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Detail Inspector */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="surface-card mt-4 grid grid-cols-12 gap-8 rounded-2xl p-8"
            >
              <div className="col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                    STAGE {activeStage.number}
                  </span>
                  <StatusBadge status={selectedStatus} />
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {activeStage.timeLabel}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--accent-text)]">
                    <SelectedIcon className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                      {activeStage.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {activeStage.shortDescription}
                    </p>
                  </div>
                </div>

                {activeStage.deliverable && (
                  <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)]">
                    <span className="text-[var(--accent-text)]">Deliverable:</span>
                    <span className="text-[var(--text-primary)]">
                      {activeStage.deliverable}
                    </span>
                  </div>
                )}
              </div>

              <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Instructions
                  </p>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {activeStage.details.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {activeStage.isCheckpoint && !activeStage.linkKey
                      ? "Mentors will monitor progress at this time"
                      : activeStage.isCheckpoint
                        ? "Non-elimination checkpoint"
                        : "Official event milestone"}
                  </span>
                  {activeStage.linkKey && (
                    <ActionLink
                      linkKey={activeStage.linkKey}
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>{activeStage.linkLabel ?? "Open Form"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </ActionLink>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>

        {/* Mobile & Tablet vertical interactive timeline */}
        <div className="relative mt-10 flex flex-col gap-3 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[19px] top-4 w-px bg-[var(--border-subtle)]"
          />

          {eventConfig.stages.map((stage) => {
            const status = getStatus(stage);
            const isOpen = selectedId === stage.id;
            const Icon = ICON_MAP[stage.iconKey];

            return (
              <div key={stage.id} className="relative pl-12">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-3.5 flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                    status === "Active"
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : isOpen
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>

                <div
                  className={`surface-card overflow-hidden rounded-2xl transition-colors ${
                    isOpen ? "border-[var(--border-strong)]" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setSelectedId(isOpen ? "" : stage.id)}
                    className="flex min-h-[60px] w-full items-start justify-between gap-3 p-4 text-left"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--accent-text)]">
                          STAGE {stage.number}
                        </span>
                        <StatusBadge status={status} />
                      </div>
                      <h3 className="mt-1.5 font-[family-name:var(--font-heading)] text-base font-semibold text-[var(--text-primary)]">
                        {stage.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {stage.timeLabel}
                      </p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4.5 w-4.5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[var(--text-primary)]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[var(--border-subtle)] px-4 pb-4 pt-3">
                          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                            {stage.shortDescription}
                          </p>
                          <ul className="mt-3 flex flex-col gap-2">
                            {stage.details.map((line) => (
                              <li
                                key={line}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                                />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                          {stage.linkKey && (
                            <ActionLink
                              linkKey={stage.linkKey}
                              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-ink)]"
                            >
                              <span>{stage.linkLabel ?? "Open Form"}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </ActionLink>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
