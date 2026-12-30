import { Award, Briefcase, CheckCircle2, Clock, Globe2, Layers, Trophy } from "lucide-react";
import { eventConfig } from "@/config/eventConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function OverviewSection() {
  return (
    <section
      id="overview"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Event Overview"
            title="One Day. Endless Possibilities."
            description="AI Vibeathon is an intensive 24-hour online hackathon where shortlisted teams transform their ideas into functional AI-powered solutions. Participants will build their prototypes, demonstrate development progress through structured checkpoints and submit their completed projects for evaluation."
          />
        </Reveal>

        {/* Asymmetric editorial grid (not six identical cards) */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {/* Primary wide feature: 24 HOURS */}
          <Reveal className="md:col-span-7">
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent-text)]">
                  <Clock className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {eventConfig.schedule.displayDateRange}
                </span>
              </div>

              <div className="mt-8">
                <p className="font-[family-name:var(--font-heading)] text-[clamp(2.4rem,5vw,3.8rem)] font-bold leading-none tracking-[-0.04em] text-[var(--text-primary)]">
                  24 HOURS
                </p>
                <p className="mt-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  Continuous Development
                </p>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
                  The entire event is conducted online, allowing teams to collaborate
                  from anywhere with an asynchronous checkpoint-based workflow — no
                  mandatory live meetings.
                </p>
              </div>

              {/* Minimal visual time ruler */}
              <div className="mt-7 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                  <span>09:00</span>
                  <span>13:00</span>
                  <span>17:00</span>
                  <span>21:00</span>
                  <span>09:00</span>
                </div>
                <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                  <span className="h-full w-1/6 bg-[var(--accent)]/40" />
                  <span className="h-full w-1/6 bg-[var(--accent)]/60" />
                  <span className="h-full w-1/6 bg-[var(--accent)]/80" />
                  <span className="h-full w-1/2 bg-[var(--accent)]" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Highlight vertical card: ₹85,000 */}
          <Reveal delay={0.05} className="md:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(184,255,87,0.16)_0%,transparent_70%)]"
              />
              <div className="relative flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                  <Trophy className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  AWARDS
                </span>
              </div>

              <div className="relative mt-10">
                <p className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,5vw,3.9rem)] font-bold leading-none tracking-[-0.04em] text-[var(--text-primary)]">
                  {eventConfig.prizes.totalPoolFormatted}
                </p>
                <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  Cash Prize Pool
                </p>
                <div className="mt-6 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs">
                  <div className="flex items-center justify-between text-[var(--text-primary)]">
                    <span>Winner</span>
                    <span className="font-semibold">₹50,000</span>
                  </div>
                  <div className="flex items-center justify-between text-[var(--text-secondary)]">
                    <span>1st Runner-Up</span>
                    <span>₹25,000</span>
                  </div>
                  <div className="flex items-center justify-between text-[var(--text-secondary)]">
                    <span>2nd Runner-Up</span>
                    <span>₹10,000</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Compact triad row with asymmetric widths */}
          <Reveal delay={0.08} className="md:col-span-4">
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]">
                <Globe2 className="h-4.5 w-4.5" />
              </div>
              <div className="mt-8">
                <p className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
                  100%
                </p>
                <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  Online Experience
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  Participate remotely via {eventConfig.identity.platform} with zero
                  mandatory live calls.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-8">
            <div className="surface-card flex h-full flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-end">
              <div className="max-w-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-secondary)]">
                  <Layers className="h-4.5 w-4.5" />
                </div>
                <p className="mt-6 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
                  4 PROGRESS STAGES
                </p>
                <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  Structured Project Tracking
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  Non-elimination checkpoints designed to verify authentic progress
                  from initial repo setup through MVP and AI integration.
                </p>
              </div>

              <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:min-w-[260px]">
                {[
                  { code: "REG", label: "10:00 AM", name: "Repo Setup" },
                  { code: "CP1", label: "01:00 PM", name: "Dev Verify" },
                  { code: "CP2", label: "05:00 PM", name: "MVP Demo" },
                  { code: "CP3", label: "09:00 PM", name: "AI Review" },
                ].map((stage) => (
                  <div
                    key={stage.code}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold text-[var(--accent-text)]">
                        {stage.code}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {stage.label}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">
                      {stage.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Bottom split strip: Internships & Certificates */}
          <Reveal delay={0.12} className="md:col-span-6">
            <div className="surface-card flex h-full items-start gap-4 rounded-2xl p-6">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  6 MONTHS
                </p>
                <p className="mt-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--accent-text)]">
                  Internship Opportunities
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {eventConfig.prizes.internship.description}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="md:col-span-6">
            <div className="surface-card flex h-full items-start gap-4 rounded-2xl p-6">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--success)]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  CERTIFICATES
                </p>
                <p className="mt-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--success)]">
                  For Every Eligible Finisher
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 hidden h-4 w-4 shrink-0 text-[var(--success)] sm:block" />
                  <span>
                    Awarded to all eligible participants who complete the 24-hour
                    hackathon and required final submission.
                  </span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
