"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search, X } from "lucide-react";
import { eventConfig, type FaqItem } from "@/config/eventConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

const CATEGORIES: Array<"All" | FaqItem["category"]> = [
  "All",
  "Format",
  "Rules",
  "Submission",
  "Evaluation",
];

export function FaqSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | FaqItem["category"]>("All");
  const [openId, setOpenId] = useState<string | null>(eventConfig.faqs[0].id);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return eventConfig.faqs.filter((faq) => {
      const catMatch = category === "All" || faq.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        faq.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <section
      id="faq"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            description="Quick answers covering format, checkpoints, AI tooling, GitHub verification, deployment, and evaluation."
            align="center"
          />
        </Reveal>

        {/* Search & Category Filter */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search frequently asked questions"
              className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-11 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-border)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear FAQ search"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="no-scrollbar flex justify-start gap-2 overflow-x-auto pb-1 sm:justify-center">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] shrink-0 rounded-full border px-4 font-mono text-[11px] font-medium tracking-[0.06em] transition-colors ${
                    active
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="surface-card mt-6 overflow-hidden rounded-2xl divide-y divide-[var(--border-subtle)]">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                No matching questions found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="mt-3 inline-flex min-h-[40px] items-center rounded-lg border border-[var(--border-strong)] px-4 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                Show all questions
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = query.trim().length > 0 || openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-elevated)]/30 sm:px-6"
                  >
                    <span className="text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4.5 w-4.5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[var(--accent-text)]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-0.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:px-6">
                          {faq.answer}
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
