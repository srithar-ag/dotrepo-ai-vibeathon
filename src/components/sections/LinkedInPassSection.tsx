"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, Download, Share2 } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";
import { usePortalUI } from "@/components/providers/PortalUIProvider";
import { Reveal } from "@/components/ui/MotionPrimitives";

const LINKEDIN_CAPTION = `Shortlisted for AI VIBEATHON — a 24-Hour AI Hackathon presented by @Dotrepo.

Starting 2 January 2027 at 09:00 AM IST, I will spend 24 hours turning a shortlisted idea into a working AI-powered prototype.

Follow @Dotrepo for updates and let's build something meaningful.

#AIVibeathon #Dotrepo #AIHackathon #BuildWithAI #24HourHackathon #Unstop`;

export function LinkedInPassSection() {
  const { showToast } = usePortalUI();
  const [copied, setCopied] = useState(false);

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(LINKEDIN_CAPTION);
      setCopied(true);
      showToast("LinkedIn caption copied — paste it and tag @Dotrepo");
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      showToast("Could not access clipboard — please copy manually", "info");
    }
  };

  return (
    <section
      id="participant-pass"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="surface-card relative overflow-hidden rounded-2xl p-5 sm:p-7 lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12)_0%,transparent_70%)]"
            />

            <div className="relative grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              {/* Left: Virtual Participant Pass Preview */}
              <div className="flex flex-col items-center gap-3 lg:col-span-4">
                <div className="group relative w-full max-w-[300px] overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-[var(--shadow-card)] lg:max-w-full">
                  <Image
                    src="/images/participant-pass.png"
                    alt="Dotrepo AI Vibeathon Virtual Participant Pass ID card"
                    width={1024}
                    height={1024}
                    className="aspect-square h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    priority={false}
                  />
                </div>

                <a
                  href="/images/participant-pass.png"
                  download="ai-vibeathon-participant-pass.png"
                  className="inline-flex min-h-[42px] w-full max-w-[300px] items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] lg:max-w-full"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download ID Card</span>
                </a>
              </div>

              {/* Right: Follow + Share + Copy Caption */}
              <div className="flex flex-col lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-text)]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                    Virtual Participant Pass
                  </p>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    LinkedIn
                  </span>
                </div>

                <h2 className="mt-2.5 font-[family-name:var(--font-heading)] text-[clamp(1.45rem,2.8vw,2rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
                  Follow Dotrepo &amp; Share Your ID Card
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  Follow Dotrepo on LinkedIn for official updates, download your
                  virtual participant pass, share it on your feed, and{" "}
                  <strong className="font-semibold text-[var(--text-primary)]">
                    tag us (@Dotrepo)
                  </strong>
                  .
                </p>

                {/* Compact 3-step row */}
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    { step: "01", text: "Follow Dotrepo on LinkedIn" },
                    { step: "02", text: "Download your ID card" },
                    { step: "03", text: "Post caption & tag @Dotrepo" },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2.5"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                        {item.step}
                      </span>
                      <span className="text-xs font-medium text-[var(--text-secondary)]">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Copyable LinkedIn post description */}
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      <Share2 className="h-3 w-3" />
                      Suggested Post Description
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCaption}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--success)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="whitespace-pre-line font-sans text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {LINKEDIN_CAPTION}
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <a
                    href={eventConfig.links.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] sm:w-auto"
                  >
                    <span>Follow Dotrepo on LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyCaption}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)] sm:w-auto"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--success)]" />
                        <span>Caption Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Post Caption</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
