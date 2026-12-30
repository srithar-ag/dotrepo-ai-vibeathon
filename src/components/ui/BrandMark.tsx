import React from "react";

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        aria-hidden="true"
        className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] transition-colors"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4.5 w-4.5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.5 18.5L12 5.5L18.5 18.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[var(--text-primary)]"
          />
          <circle cx="12" cy="14.6" r="2.2" fill="var(--accent)" />
        </svg>
      </span>
      <span className="flex items-baseline gap-1.5 font-[family-name:var(--font-heading)] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
        <span className={compact ? "text-[15px]" : "text-base sm:text-[17px]"}>
          AI
        </span>
        <span
          className={`${compact ? "text-[15px]" : "text-base sm:text-[17px]"} font-bold`}
        >
          VIBEATHON
        </span>
        {!compact && (
          <span className="hidden rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-[var(--text-muted)] xl:inline-block">
            2027
          </span>
        )}
      </span>
    </span>
  );
}
