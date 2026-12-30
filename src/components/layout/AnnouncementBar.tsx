"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";

export function AnnouncementBar() {
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  const active = eventConfig.announcements.find(
    (a) => a.active && !dismissedIds.includes(a.id)
  );

  if (!active) return null;

  return (
    <div className="no-print relative border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 text-xs text-[var(--text-secondary)] sm:text-[13px]">
          <span className="shrink-0 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--accent-text)]">
            {active.badge}
          </span>
          <p className="truncate sm:whitespace-normal">{active.message}</p>
        </div>
        <button
          type="button"
          onClick={() => setDismissedIds((prev) => [...prev, active.id])}
          aria-label="Dismiss announcement"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
