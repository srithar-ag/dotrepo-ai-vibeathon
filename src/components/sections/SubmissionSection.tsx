"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { ArrowUpRight, Check, RotateCcw, ShieldAlert } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";
import { usePortalUI } from "@/components/providers/PortalUIProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/MotionPrimitives";

const STORAGE_KEY = "ai-vibeathon-personal-checklist-v1";
const CHECKLIST_EVENT = "ai-vibeathon-checklist-change";

function subscribeChecklist(callback: () => void): () => void {
  const onChange = () => callback();
  window.addEventListener(CHECKLIST_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHECKLIST_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getChecklistRawSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getChecklistServerSnapshot(): string {
  return "[]";
}

function persistChecklist(ids: string[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage write failures
  }
  window.dispatchEvent(new Event(CHECKLIST_EVENT));
}

export function SubmissionSection() {
  const { showToast } = usePortalUI();
  const raw = useSyncExternalStore(
    subscribeChecklist,
    getChecklistRawSnapshot,
    getChecklistServerSnapshot
  );

  const checkedIds = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  }, [raw]);

  const total = eventConfig.checklist.length;
  const completed = eventConfig.checklist.filter((item) =>
    checkedIds.includes(item.id)
  ).length;
  const percent = Math.round((completed / total) * 100);

  const toggleItem = useCallback(
    (id: string) => {
      const next = checkedIds.includes(id)
        ? checkedIds.filter((item) => item !== id)
        : [...checkedIds, id];
      persistChecklist(next);
    },
    [checkedIds]
  );

  const resetChecklist = useCallback(() => {
    persistChecklist([]);
    showToast("Personal checklist cleared", "info");
  }, [showToast]);

  return (
    <section
      id="submission"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Submission Guide"
            title="Your Final Submission Checklist"
            description="Use this interactive checklist to prepare your team's deliverables before the 09:00 AM IST code freeze on 3 January 2027."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Interactive checklist */}
          <Reveal className="lg:col-span-8">
            <div className="surface-card overflow-hidden rounded-2xl">
              {/* Header progress strip */}
              <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/45 px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      Personal Checklist
                    </span>
                    <span className="tabular-nums-strict font-mono text-xs font-medium text-[var(--text-primary)]">
                      {completed} of {total} tasks completed
                    </span>
                  </div>

                  {completed > 0 && (
                    <button
                      type="button"
                      onClick={resetChecklist}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ease-out ${
                      completed === total ? "bg-[var(--success)]" : "bg-[var(--accent)]"
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              {/* Checklist rows */}
              <ul className="divide-y divide-[var(--border-subtle)]">
                {eventConfig.checklist.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => toggleItem(item.id)}
                        className={`flex min-h-[58px] w-full items-start gap-3.5 px-5 py-3.5 text-left transition-colors sm:px-6 ${
                          isChecked
                            ? "bg-[var(--success-soft)]/35"
                            : "hover:bg-[var(--bg-elevated)]/30"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            isChecked
                              ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                              : "border-[var(--border-strong)] bg-[var(--bg-secondary)]"
                          }`}
                        >
                          {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span
                            className={`block text-sm font-medium transition-colors sm:text-[15px] ${
                              isChecked
                                ? "text-[var(--text-secondary)] line-through decoration-[var(--border-strong)]"
                                : "text-[var(--text-primary)]"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-xs text-[var(--text-muted)]">
                            {item.hint}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Right submission CTA card */}
          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="surface-card sticky top-24 flex flex-col gap-5 rounded-2xl p-6">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  Final Deadline · IST
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  3 January 2027
                </p>
                <p className="font-mono text-sm text-[var(--text-secondary)]">
                  Before 09:00 AM IST
                </p>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 text-xs leading-relaxed text-[var(--text-muted)]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]" />
                <p>
                  This checklist is a{" "}
                  <strong className="font-semibold text-[var(--text-primary)]">
                    personal preparation tracker
                  </strong>{" "}
                  saved locally in your browser. Checking items here does not verify
                  or submit your project officially.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 font-mono text-xs text-[var(--text-secondary)]">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
                  <span>Demo Video Max</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    3 Minutes
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
                  <span>Presentation Max</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    6 Slides
                  </span>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span>Completion</span>
                  <span className="tabular-nums-strict font-semibold text-[var(--accent-text)]">
                    {percent}%
                  </span>
                </div>
              </div>

              <ActionLink
                linkKey="finalSubmissionUrl"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>Submit on Unstop Portal</span>
                <ArrowUpRight className="h-4 w-4" />
              </ActionLink>

              <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                Final submission is on the Unstop Portal. All deadlines are
                enforced strictly by Unstop.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
