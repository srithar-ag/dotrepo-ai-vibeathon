"use client";

import { ArrowRight, Calendar, Clock, Send, Scale } from "lucide-react";
import { useEventClock } from "@/components/providers/ClockProvider";
import { ActionLink } from "@/components/ui/ActionLink";
import { formatCountdownCompact } from "@/lib/eventTime";

export function MobileBottomBar() {
  const { snapshot } = useEventClock();

  const phase = snapshot?.phase ?? "before";
  const label = snapshot?.primaryAction.mobileLabel ?? "View Schedule";
  const linkKey = snapshot?.primaryAction.linkKey;
  const href = snapshot?.primaryAction.href ?? "#schedule";

  const Icon =
    phase === "completed"
      ? Scale
      : snapshot?.isNearFinalDeadline
        ? Send
        : phase === "live"
          ? Clock
          : Calendar;

  const metaLabel =
    phase === "completed"
      ? "Evaluation"
      : phase === "live" && snapshot?.nextCheckpointCountdown
        ? formatCountdownCompact(snapshot.nextCheckpointCountdown)
        : snapshot
          ? formatCountdownCompact(snapshot.countdown)
          : "02 Jan · 09:00 IST";

  const subText =
    phase === "completed"
      ? "Submissions closed"
      : phase === "live" && snapshot?.nextCheckpoint
        ? snapshot.nextCheckpoint.title
        : "Starts in";

  return (
    <div className="no-print pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-strong)] bg-[var(--bg-glass)] px-4 pt-2.5 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
            {subText}
          </p>
          <p className="tabular-nums-strict truncate font-mono text-[13px] font-semibold text-[var(--text-primary)]">
            {metaLabel}
          </p>
        </div>

        {linkKey ? (
          <ActionLink
            linkKey={linkKey}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-[13px] font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </ActionLink>
        ) : (
          <a
            href={href}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-[13px] font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
