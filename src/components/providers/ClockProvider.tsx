"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getEventSnapshot, type EventSnapshot } from "@/lib/eventTime";

interface ClockContextValue {
  nowMs: number | null;
  snapshot: EventSnapshot | null;
  mounted: boolean;
}

const ClockContext = createContext<ClockContextValue | null>(null);

export function ClockProvider({ children }: { children: ReactNode }) {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setNowMs(Date.now());
    sync();

    const interval = window.setInterval(sync, 1000);
    const onVisibility = () => {
      if (document.visibilityState === "visible") sync();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const value = useMemo<ClockContextValue>(() => {
    return {
      nowMs,
      snapshot: nowMs === null ? null : getEventSnapshot(nowMs),
      mounted: nowMs !== null,
    };
  }, [nowMs]);

  return (
    <ClockContext.Provider value={value}>{children}</ClockContext.Provider>
  );
}

export function useEventClock(): ClockContextValue {
  const ctx = useContext(ClockContext);
  if (!ctx) {
    throw new Error("useEventClock must be used inside ClockProvider");
  }
  return ctx;
}
