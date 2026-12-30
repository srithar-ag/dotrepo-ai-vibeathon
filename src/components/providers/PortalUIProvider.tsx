"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, Info, X } from "lucide-react";
import { eventConfig, type LinkKey } from "@/config/eventConfig";

interface ToastItem {
  id: number;
  message: string;
  tone: "success" | "info";
}

interface PendingLinkModal {
  title: string;
  hint: string;
}

interface PortalUIContextValue {
  showToast: (message: string, tone?: "success" | "info") => void;
  openUnconfiguredLink: (key: LinkKey) => void;
  openLinkModal: (title: string, hint: string) => void;
}

const PortalUIContext = createContext<PortalUIContextValue | null>(null);

export function PortalUIProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [modal, setModal] = useState<PendingLinkModal | null>(null);
  const idCounter = useRef(0);

  const showToast = useCallback(
    (message: string, tone: "success" | "info" = "success") => {
      const id = ++idCounter.current;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    },
    []
  );

  const openUnconfiguredLink = useCallback((key: LinkKey) => {
    const meta = eventConfig.linkMeta[key];
    setModal({
      title: meta.title,
      hint: meta.hint,
    });
  }, []);

  const openLinkModal = useCallback((title: string, hint: string) => {
    setModal({ title, hint });
  }, []);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modal]);

  return (
    <PortalUIContext.Provider
      value={{ showToast, openUnconfiguredLink, openLinkModal }}
    >
      {children}

      {/* Toast stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-20 left-1/2 z-[70] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col items-center gap-2 md:bottom-6"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] shadow-xl"
            >
              {toast.tone === "success" ? (
                <Check className="h-4 w-4 shrink-0 text-[var(--success)]" />
              ) : (
                <Info className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
              )}
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Unconfigured external link modal */}
      <AnimatePresence>
        {modal && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="link-pending-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
              onClick={() => setModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="surface-elevated relative w-full max-w-md rounded-2xl p-6"
            >
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Clock className="h-5 w-5" />
              </div>

              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
                Link will be available soon
              </p>
              <h3
                id="link-pending-title"
                className="mt-1.5 font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                {modal.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {modal.hint}
              </p>

              <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
                Official submission windows and cutoff times are enforced directly
                by the external submission platform, not solely by this portal&apos;s
                countdown timer.
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PortalUIContext.Provider>
  );
}

export function usePortalUI(): PortalUIContextValue {
  const ctx = useContext(PortalUIContext);
  if (!ctx) {
    throw new Error("usePortalUI must be used inside PortalUIProvider");
  }
  return ctx;
}
