"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download, Search, X } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";
import { usePortalUI } from "@/components/providers/PortalUIProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function RulesSection() {
  const { showToast } = usePortalUI();
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<string[]>([eventConfig.rules[0].id]);

  const filteredRules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return eventConfig.rules;
    return eventConfig.rules.filter((cat) => {
      return (
        cat.title.toLowerCase().includes(q) ||
        cat.summary.toLowerCase().includes(q) ||
        cat.items.some((item) => item.toLowerCase().includes(q)) ||
        (cat.note?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query]);

  const toggleCategory = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDownloadRulebook = () => {
    const pdfUrl = eventConfig.links.rulebookPdfUrl.trim();
    if (pdfUrl) {
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
      return;
    }
    showToast("Opening print-friendly Rulebook PDF view", "info");
    window.setTimeout(() => window.print(), 180);
  };

  return (
    <section
      id="rules"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Rules & Guidelines"
            title="Play Fair. Build Bold."
            description="Review the official rules covering eligibility, fresh repository requirements, disclosed AI assistance, checkpoints, submissions, and fair play."
            action={
              <button
                type="button"
                onClick={handleDownloadRulebook}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]"
              >
                <Download className="h-4 w-4" />
                <span>Download Rulebook</span>
              </button>
            }
          />
        </Reveal>

        {/* Search & Quick Category Filter */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rules (e.g., GitHub, Copilot, SHA, plagiarism)..."
              aria-label="Search hackathon rules"
              className="min-h-[46px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-10 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-border)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOpenIds(eventConfig.rules.map((r) => r.id))}
              className="min-h-[38px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={() => setOpenIds([])}
              className="min-h-[38px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              Collapse all
            </button>
          </div>
        </div>

        {/* Category quick pills */}
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
          {eventConfig.rules.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setQuery("");
                if (!openIds.includes(cat.id)) {
                  setOpenIds((prev) => [...prev, cat.id]);
                }
                const el = document.getElementById(`rule-${cat.id}`);
                el?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <span className="text-[var(--accent-text)]">{cat.number}</span>
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Accordion list */}
        <div className="mt-6 flex flex-col gap-3">
          {filteredRules.length === 0 ? (
            <div className="surface-card rounded-2xl p-8 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                No rules matched &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-3 inline-flex min-h-[40px] items-center rounded-lg border border-[var(--border-strong)] px-4 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                Clear search filter
              </button>
            </div>
          ) : (
            filteredRules.map((category) => {
              const isOpen =
                query.trim().length > 0 || openIds.includes(category.id);

              return (
                <div
                  key={category.id}
                  id={`rule-${category.id}`}
                  className={`surface-card overflow-hidden rounded-2xl transition-colors ${
                    isOpen ? "border-[var(--border-strong)]" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleCategory(category.id)}
                    className="flex min-h-[72px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <span className="mt-0.5 shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-1 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                        {category.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                          {category.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[var(--text-secondary)] sm:text-[13px]">
                          {category.summary}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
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
                        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-5 py-5 sm:px-6 sm:pl-[4.75rem]">
                          <ul className="flex flex-col gap-3">
                            {category.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                    category.id === "fair-play"
                                      ? "bg-[var(--warning)]"
                                      : "bg-[var(--accent)]"
                                  }`}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {category.note && (
                            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
                              {category.note}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Clean print-only rulebook sheet generated directly from eventConfig.rules.
 * Rendered hidden on screen and exclusively visible when printing / saving PDF.
 */
export function PrintableRulebook() {
  return (
    <div className="print-rulebook-wrapper print-only-rulebook mx-auto max-w-3xl p-4">
      <div className="border-b-2 border-neutral-900 pb-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-600">
          {eventConfig.identity.badge}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-neutral-950">
          {eventConfig.identity.name} — Official Rulebook
        </h1>
        <p className="mt-1 text-sm text-neutral-700">
          {eventConfig.schedule.startDateDisplay} ({eventConfig.schedule.startTimeDisplay}) to{" "}
          {eventConfig.schedule.endDateDisplay} ({eventConfig.schedule.endTimeDisplay}) ·{" "}
          {eventConfig.identity.mode} · Platform: {eventConfig.identity.platform}
        </p>
      </div>

      <div className="mt-6 space-y-6">
        {eventConfig.rules.map((category) => (
          <div key={category.id} className="break-inside-avoid">
            <h2 className="text-lg font-bold text-neutral-950">
              {category.number}. {category.title}
            </h2>
            <p className="mt-0.5 text-xs text-neutral-600">{category.summary}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-800">
              {category.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {category.note && (
              <p className="mt-2 text-xs italic text-neutral-600">
                Note: {category.note}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-neutral-300 pt-3 text-xs text-neutral-600">
        {eventConfig.identity.name} · {eventConfig.identity.tagline} · Total Prize Pool:{" "}
        {eventConfig.prizes.totalPoolFormatted} Cash
      </div>
    </div>
  );
}
