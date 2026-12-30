"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";
import { BrandMark } from "@/components/ui/BrandMark";
import { ActionLink } from "@/components/ui/ActionLink";

const QUICK_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Event Schedule", href: "#schedule" },
  { label: "Checkpoints", href: "#event-flow" },
  { label: "Rulebook", href: "#rules" },
  { label: "Judging Criteria", href: "#judging" },
  { label: "Prizes", href: "#prizes" },
  { label: "FAQs", href: "#faq" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              {eventConfig.identity.tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1">
                {eventConfig.schedule.displayDateRange}
              </span>
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1">
                {eventConfig.schedule.startTimeDisplay}
              </span>
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1">
                {eventConfig.identity.mode}
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Resources
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <ActionLink
                  linkKey="mainSiteUrl"
                  className="inline-flex min-h-[32px] items-center gap-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span>Dotrepo Main Site</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </ActionLink>
              </li>
              <li>
                <ActionLink
                  linkKey="linkedinUrl"
                  className="inline-flex min-h-[32px] items-center gap-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span>LinkedIn (Dotrepo)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </ActionLink>
              </li>
              <li>
                <ActionLink
                  linkKey="unstopUrl"
                  className="inline-flex min-h-[32px] items-center gap-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span>Unstop</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </ActionLink>
              </li>
              <li>
                <ActionLink
                  linkKey="finalSubmissionUrl"
                  className="inline-flex min-h-[32px] items-center gap-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span>Unstop Portal (Submission)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </ActionLink>
              </li>
              <li>
                <a
                  href="#support"
                  className="inline-flex min-h-[32px] items-center text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  Contact Organisers
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text-muted)]">
            © 2027 AI Vibeathon. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
