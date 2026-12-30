"use client";

import { AlertTriangle, ArrowRight, CheckCircle2, Clock, Radio, Send } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";
import { useEventClock } from "@/components/providers/ClockProvider";
import { ActionLink } from "@/components/ui/ActionLink";
import {
  formatCountdownCompact,
  formatIstTimestamp,
  pad2,
} from "@/lib/eventTime";

interface TimeUnitProps {
  value: string;
  label: string;
  highlight?: boolean;
}

function TimeUnit({ value, label, highlight = false }: TimeUnitProps) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`tabular-nums-strict flex h-[56px] w-[62px] items-center justify-center rounded-xl border font-mono text-[26px] font-semibold tracking-[-0.04em] sm:h-[72px] sm:w-[86px] sm:text-[36px] md:h-[78px] md:w-[96px] md:text-[42px] ${
          highlight
            ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
            : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]"
        }`}
      >
        {value}
      </div>
      <span className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] sm:text-[11px]">
        {label}
      </span>
    </div>
  );
}

export function EventCountdown() {
  const { snapshot, nowMs } = useEventClock();

  const phase = snapshot?.phase ?? "before";
  const progress = snapshot?.progressPercent ?? 0;

  return (
    <div
      id="countdown"
      className="surface-card relative overflow-hidden rounded-2xl p-5 sm:p-7 lg:p-8"
    >
      {/* Top subtle accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/60 to-transparent"
      />

      {/* Alert strip when approaching a deadline or kickoff */}
      {snapshot?.alert && (
        <div
          role="status"
          className={`mb-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-left ${
            snapshot.alert.level === "urgent"
              ? "border-[var(--warning)]/50 bg-[var(--warning-soft)]"
              : "border-[var(--accent-border)] bg-[var(--accent-soft)]"
          }`}
        >
          <AlertTriangle
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              snapshot.alert.level === "urgent"
                ? "text-[var(--warning)]"
                : "text-[var(--accent-text)]"
            }`}
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-tight text-[var(--text-primary)] sm:text-[13px]">
              {snapshot.alert.title}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {snapshot.alert.subtitle}
            </p>
          </div>
        </div>
      )}

      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-2.5">
          {phase === "live" ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-text)]">
              <Radio className="h-3.5 w-3.5 animate-pulse-dot" />
              HACKATHON LIVE
            </span>
          ) : phase === "completed" ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-secondary-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-primary)]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
              HACKATHON COMPLETED
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--text-secondary)]">
              <Clock className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              THE BUILD BEGINS IN
            </span>
          )}
        </div>

        <p className="tabular-nums-strict font-mono text-[11px] text-[var(--text-muted)]">
          {nowMs ? `${formatIstTimestamp(nowMs)} IST` : "Indian Standard Time (UTC+05:30)"}
        </p>
      </div>

      {/* Main Countdown Display */}
      <div className="grid grid-cols-1 items-center gap-7 py-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          {phase === "completed" ? (
            <div className="flex flex-col items-start gap-2 py-2">
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Submissions Closed
              </p>
              <p className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[var(--accent-text)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
                Evaluation in Progress
              </p>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                The 24-hour development window ended on 3 January 2027 at 09:00 AM
                IST. Submitted projects are now undergoing technical evaluation and
                originality verification.
              </p>
            </div>
          ) : (
            <div>
              {phase === "live" && (
                <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  TIME REMAINING
                </p>
              )}
              <div
                className="flex flex-wrap items-start justify-center gap-2 sm:justify-start sm:gap-3"
                aria-label="Event countdown timer"
                role="timer"
              >
                {phase === "before" && (
                  <>
                    <TimeUnit
                      value={snapshot ? pad2(snapshot.countdown.days) : "--"}
                      label="Days"
                      highlight
                    />
                    <span
                      aria-hidden="true"
                      className="mt-3 font-mono text-2xl text-[var(--text-muted)] sm:mt-4 sm:text-3xl"
                    >
                      :
                    </span>
                  </>
                )}
                <TimeUnit
                  value={
                    snapshot
                      ? pad2(
                          phase === "live"
                            ? snapshot.countdown.totalHours
                            : snapshot.countdown.hours
                        )
                      : "--"
                  }
                  label="Hours"
                  highlight={phase === "live"}
                />
                <span
                  aria-hidden="true"
                  className="mt-3 font-mono text-2xl text-[var(--text-muted)] sm:mt-4 sm:text-3xl"
                >
                  :
                </span>
                <TimeUnit
                  value={snapshot ? pad2(snapshot.countdown.minutes) : "--"}
                  label="Minutes"
                />
                <span
                  aria-hidden="true"
                  className="mt-3 font-mono text-2xl text-[var(--text-muted)] sm:mt-4 sm:text-3xl"
                >
                  :
                </span>
                <TimeUnit
                  value={snapshot ? pad2(snapshot.countdown.seconds) : "--"}
                  label="Seconds"
                />
              </div>
            </div>
          )}

          {/* Continuous 24-hour progress bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span>24-HOUR EVENT PROGRESS</span>
              <span className="tabular-nums-strict font-medium text-[var(--text-primary)]">
                {progress.toFixed(1)}% elapsed
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-all duration-700 ease-out"
                style={{ width: `${Math.max(phase === "live" ? 1 : 0, progress)}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
              <span>02 JAN · 09:00 AM</span>
              <span>03 JAN · 09:00 AM</span>
            </div>
          </div>
        </div>

        {/* Live telemetry column: current phase, next checkpoint, submission CTA */}
        <div className="flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Current Phase
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {snapshot
                  ? phase === "before"
                    ? "Pre-Hackathon Preparation"
                    : `Stage ${snapshot.currentStage.number} — ${snapshot.currentStage.title}`
                  : "Stage 01 — Official Kickoff"}
              </p>
            </div>
            <span className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
              {phase === "before"
                ? "READY"
                : phase === "live"
                  ? "ACTIVE"
                  : "CLOSED"}
            </span>
          </div>

          <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {phase === "completed" ? "Next Step" : "Next Checkpoint"}
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-[var(--text-primary)]">
                {phase === "completed"
                  ? "Results via Official Channels"
                  : snapshot?.nextCheckpoint?.title ?? "Repository Registration"}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                {phase === "completed"
                  ? "Evaluation in progress"
                  : snapshot?.nextCheckpoint?.timeLabel ?? "2 January 2027 | By 10:00 AM"}
              </p>
            </div>
            {snapshot?.nextCheckpointCountdown && phase !== "completed" && (
              <div className="shrink-0 text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  In
                </p>
                <p className="tabular-nums-strict mt-0.5 font-mono text-xs font-semibold text-[var(--accent-text)]">
                  {formatCountdownCompact(snapshot.nextCheckpointCountdown)}
                </p>
              </div>
            )}
          </div>

          {snapshot?.primaryAction.linkKey ? (
            <ActionLink
              linkKey={snapshot.primaryAction.linkKey}
              className="mt-1 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <Send className="h-4 w-4" />
              <span>{snapshot.primaryAction.label}</span>
            </ActionLink>
          ) : (
            <a
              href={snapshot?.primaryAction.href ?? "#schedule"}
              className="mt-1 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>{snapshot?.primaryAction.label ?? "Explore Schedule"}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          )}

          <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
            Official deadlines are enforced by {eventConfig.identity.platform} /
            configured submission forms.
          </p>
        </div>
      </div>
    </div>
  );
}
