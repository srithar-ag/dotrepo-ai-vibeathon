"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, ExternalLink, Mail } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";
import { usePortalUI } from "@/components/providers/PortalUIProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function SupportSection() {
  const { showToast, openLinkModal } = usePortalUI();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const supportEmail = eventConfig.contact.supportEmail.trim();

  const copyEmail = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedEmail(true);
      showToast("Support email copied to clipboard");
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      showToast("Could not access clipboard", "info");
    }
  };

  return (
    <section
      id="support"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Support & Community"
            title="Need Help During the Build?"
            description="Reach out through official channels for clarifications, technical questions, or submission issues throughout the 24-hour window."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {/* Contact Organisers */}
          <Reveal>
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--accent-text)]">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--text-primary)]">
                  Contact Organisers
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Report submission issues and request clarification.
                </p>
              </div>

              {supportEmail ? (
                <div className="mt-6 flex items-center gap-2">
                  <a
                    href={`mailto:${supportEmail}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center truncate rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                  >
                    {supportEmail}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyEmail(supportEmail)}
                    aria-label="Copy support email"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-text)]"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-[var(--success)]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openLinkModal(
                      "Official Support Email",
                      "The official organiser email address will be published here prior to kickoff. Configure it in eventConfig.ts to enable one-click copy and mailto actions."
                    )
                  }
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]"
                >
                  <span>Support Email Pending</span>
                  <Copy className="h-3.5 w-3.5 opacity-60" />
                </button>
              )}
            </div>
          </Reveal>

          {/* Visit Unstop */}
          <Reveal delay={0.1}>
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]">
                  <ExternalLink className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--text-primary)]">
                  Visit Unstop
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Access the official competition listing.
                </p>
              </div>
              <ActionLink
                linkKey="unstopUrl"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]"
              >
                <span>Open Unstop</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
