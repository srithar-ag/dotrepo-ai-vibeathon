"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useEventClock } from "@/components/providers/ClockProvider";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "event-flow", label: "Event Flow" },
  { id: "schedule", label: "Schedule" },
  { id: "rules", label: "Rules" },
  { id: "judging", label: "Judging" },
  { id: "prizes", label: "Prizes" },
] as const;

const DRAWER_EXTRA_ITEMS = [
  { id: "submission", label: "Submission Checklist" },
  { id: "faq", label: "FAQs" },
  { id: "support", label: "Support & Community" },
] as const;

export function Navbar() {
  const { theme, toggleTheme, mounted: themeMounted } = useTheme();
  const { snapshot } = useEventClock();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("overview");
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const statusMeta =
    snapshot?.phase === "live"
      ? {
          label: "LIVE",
          dotClass: "bg-[var(--accent)] animate-pulse-dot",
          pillClass:
            "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]",
        }
      : snapshot?.phase === "completed"
        ? {
            label: "ENDED",
            dotClass: "bg-[var(--accent-secondary)]",
            pillClass:
              "border-[var(--border-strong)] bg-[var(--accent-secondary-soft)] text-[var(--text-primary)]",
          }
        : {
            label: "UPCOMING",
            dotClass: "bg-[var(--success)]",
            pillClass:
              "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]",
          };

  return (
    <>
      <header
        className={`no-print sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand */}
          <a
            href="#top"
            aria-label="AI Vibeathon Home"
            className="inline-flex min-h-[44px] items-center rounded-lg focus-visible:outline-offset-4"
          >
            <span className="sm:hidden">
              <BrandMark compact />
            </span>
            <span className="hidden sm:inline-flex">
              <BrandMark />
            </span>
          </a>

          {/* Centre: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-1 backdrop-blur-md lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Status, Theme, Mobile Menu */}
          <div className="flex items-center gap-2">
            <a
              href="#countdown"
              className={`inline-flex h-8 items-center gap-2 rounded-full border px-2.5 font-mono text-[10px] font-semibold tracking-[0.1em] transition-colors sm:px-3 sm:text-[11px] ${statusMeta.pillClass}`}
              title="Jump to live event countdown"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`}
              />
              <span>{statusMeta.label}</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                themeMounted && theme === "light"
                  ? "Switch to dark theme"
                  : "Switch to light theme"
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {themeMounted && theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            <a
              href="#submission"
              className="hidden h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-[13px] font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] xl:inline-flex"
            >
              <span>Checklist</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in navigation drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="no-print fixed inset-0 z-[75] lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
              className="absolute inset-y-0 right-0 flex w-[min(320px,88vw)] flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-2xl"
            >
              <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-5">
                <BrandMark compact />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5">
                <p className="px-3 pb-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Portal Sections
                </p>
                <div className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => {
                          setActiveId(item.id);
                          setDrawerOpen(false);
                        }}
                        className={`flex min-h-[46px] items-center justify-between rounded-xl px-3.5 text-[15px] font-medium transition-colors ${
                          isActive
                            ? "border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]"
                            : "text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        )}
                      </a>
                    );
                  })}
                </div>

                <div className="my-5 border-t border-[var(--border-subtle)]" />

                <p className="px-3 pb-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Resources
                </p>
                <div className="flex flex-col gap-1">
                  {DRAWER_EXTRA_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setDrawerOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="pb-safe border-t border-[var(--border-subtle)] p-4">
                <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Event Status
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                      {snapshot?.phase === "live"
                        ? "Hackathon Live"
                        : snapshot?.phase === "completed"
                          ? "Evaluation in Progress"
                          : "02–03 Jan 2027 · IST"}
                    </p>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${statusMeta.dotClass}`}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
