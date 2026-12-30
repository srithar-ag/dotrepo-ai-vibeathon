import { eventConfig, type EventStage, type LinkKey, type ScheduleItem } from "@/config/eventConfig";

export type EventPhase = "before" | "live" | "completed";
export type StageStatus = "Upcoming" | "Active" | "Closed" | "Evaluation";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalHours: number;
  totalMs: number;
}

export interface DeadlineAlert {
  level: "warning" | "urgent";
  title: string;
  subtitle: string;
  targetIso: string;
  remainingMs: number;
}

export interface EventSnapshot {
  nowMs: number;
  phase: EventPhase;
  isNearFinalDeadline: boolean;
  progressPercent: number;
  countdown: CountdownParts;
  currentStage: EventStage;
  nextCheckpoint: EventStage | null;
  nextCheckpointCountdown: CountdownParts | null;
  activeScheduleItem: ScheduleItem | null;
  primaryAction: {
    label: string;
    mobileLabel: string;
    href?: string;
    linkKey?: LinkKey;
  };
  alert: DeadlineAlert | null;
}

const START_MS = new Date(eventConfig.schedule.startIso).getTime();
const END_MS = new Date(eventConfig.schedule.endIso).getTime();
const TOTAL_DURATION_MS = END_MS - START_MS;
const NEAR_FINAL_MS = eventConfig.schedule.finalWindowWarningHours * 60 * 60 * 1000;

export function splitMs(diffMs: number): CountdownParts {
  const clamped = Math.max(0, diffMs);
  const totalSeconds = Math.floor(clamped / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const totalHours = Math.floor(totalSeconds / 3600);

  return { days, hours, minutes, seconds, totalHours, totalMs: clamped };
}

export function pad2(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

export function formatCountdownCompact(parts: CountdownParts): string {
  if (parts.days > 0) {
    return `${parts.days}d ${pad2(parts.hours)}h ${pad2(parts.minutes)}m ${pad2(parts.seconds)}s`;
  }
  return `${pad2(parts.totalHours)}:${pad2(parts.minutes)}:${pad2(parts.seconds)}`;
}

export function getStageStatus(stage: EventStage, nowMs: number): StageStatus {
  const stageStart = new Date(stage.startIso).getTime();
  const stageEnd = new Date(stage.endIso).getTime();

  if (stage.id === "evaluation") {
    return nowMs >= END_MS ? "Evaluation" : "Upcoming";
  }

  if (nowMs < stageStart) return "Upcoming";
  if (nowMs >= stageStart && nowMs < stageEnd) return "Active";
  return "Closed";
}

export function getEventSnapshot(nowMs: number): EventSnapshot {
  let phase: EventPhase = "before";
  if (nowMs >= END_MS) {
    phase = "completed";
  } else if (nowMs >= START_MS) {
    phase = "live";
  }

  const isNearFinalDeadline = phase === "live" && END_MS - nowMs <= NEAR_FINAL_MS;

  const progressPercent =
    phase === "before"
      ? 0
      : phase === "completed"
        ? 100
        : Math.min(100, Math.max(0, ((nowMs - START_MS) / TOTAL_DURATION_MS) * 100));

  const countdown =
    phase === "before"
      ? splitMs(START_MS - nowMs)
      : phase === "live"
        ? splitMs(END_MS - nowMs)
        : splitMs(0);

  // Determine active stage
  const stages = eventConfig.stages;
  let currentStage: EventStage = stages[0];
  if (phase === "before") {
    currentStage = stages[0];
  } else if (phase === "completed") {
    currentStage = stages[stages.length - 1];
  } else {
    const matched = stages.find((s) => {
      const sStart = new Date(s.startIso).getTime();
      const sEnd = new Date(s.endIso).getTime();
      return nowMs >= sStart && nowMs < sEnd;
    });
    currentStage = matched ?? stages[stages.length - 2];
  }

  // Find next upcoming checkpoint or final freeze
  const checkpointStages = stages.filter(
    (s) => s.isCheckpoint || s.id === "submission-freeze"
  );
  const nextCheckpoint =
    phase === "completed"
      ? null
      : checkpointStages.find((s) => new Date(s.endIso).getTime() > nowMs) ?? null;

  const nextCheckpointCountdown = nextCheckpoint
    ? splitMs(new Date(nextCheckpoint.endIso).getTime() - nowMs)
    : null;

  // Determine active schedule item
  let activeScheduleItem: ScheduleItem | null = null;
  if (phase === "before") {
    activeScheduleItem = eventConfig.timeline[0];
  } else if (phase === "completed") {
    activeScheduleItem = eventConfig.timeline[eventConfig.timeline.length - 1];
  } else {
    // Prefer checkpoint/deadline when within its window
    const activeItems = eventConfig.timeline.filter((item) => {
      const iStart = new Date(item.startIso).getTime();
      const iEnd = new Date(item.endIso).getTime();
      return nowMs >= iStart && nowMs < iEnd;
    });
    const priority = activeItems.find(
      (i) => i.kind === "checkpoint" || i.kind === "deadline" || i.kind === "milestone"
    );
    activeScheduleItem = priority ?? activeItems[0] ?? eventConfig.timeline[0];
  }

  // Time-based submission action & mobile sticky bottom bar
  let primaryAction: EventSnapshot["primaryAction"];
  if (phase === "before") {
    primaryAction = {
      label: "Explore Schedule",
      mobileLabel: "View Schedule",
      href: "#schedule",
    };
  } else if (phase === "completed") {
    primaryAction = {
      label: "View Evaluation Criteria",
      mobileLabel: "View Evaluation Criteria",
      href: "#judging",
    };
  } else if (isNearFinalDeadline) {
    primaryAction = {
      label: "Submit Final Project",
      mobileLabel: "Submit Final Project",
      linkKey: "finalSubmissionUrl",
    };
  } else if (nextCheckpoint?.linkKey) {
    primaryAction = {
      label: nextCheckpoint.linkLabel ?? `Open ${nextCheckpoint.title}`,
      mobileLabel: "Current Checkpoint",
      linkKey: nextCheckpoint.linkKey,
    };
  } else {
    primaryAction = {
      label: "View Submission Checklist",
      mobileLabel: "Current Checkpoint",
      href: "#submission",
    };
  }

  // Upcoming deadline alerts
  let alert: DeadlineAlert | null = null;
  if (phase === "live" && nextCheckpoint && nextCheckpointCountdown) {
    const minsLeft = nextCheckpointCountdown.totalMs / 60000;
    if (nextCheckpoint.id === "submission-freeze" && minsLeft <= 180) {
      alert = {
        level: minsLeft <= 60 ? "urgent" : "warning",
        title:
          minsLeft <= 60
            ? "Final Hour — Code Freeze Approaching"
            : "Final Submission Window Active",
        subtitle:
          "Finalise deployment, commit SHA, README, demo video (< 3 min), and slides (max 6) before 09:00 AM IST.",
        targetIso: nextCheckpoint.endIso,
        remainingMs: nextCheckpointCountdown.totalMs,
      };
    } else if (minsLeft <= 45) {
      alert = {
        level: minsLeft <= 15 ? "urgent" : "warning",
        title: `Upcoming: ${nextCheckpoint.title}`,
        subtitle: `Closes at ${nextCheckpoint.timeLabel.replace("2 January 2027 | ", "")} IST. Prepare your progress evidence early.`,
        targetIso: nextCheckpoint.endIso,
        remainingMs: nextCheckpointCountdown.totalMs,
      };
    }
  } else if (phase === "before") {
    const hoursLeft = (START_MS - nowMs) / 3600000;
    if (hoursLeft <= 24) {
      alert = {
        level: hoursLeft <= 1 ? "urgent" : "warning",
        title: "Kickoff Starts Within 24 Hours",
        subtitle:
          "Review GitHub rules, verify your shortlisted team roster, and keep your workspace ready for 09:00 AM IST.",
        targetIso: eventConfig.schedule.startIso,
        remainingMs: START_MS - nowMs,
      };
    }
  }

  return {
    nowMs,
    phase,
    isNearFinalDeadline,
    progressPercent,
    countdown,
    currentStage,
    nextCheckpoint,
    nextCheckpointCountdown,
    activeScheduleItem,
    primaryAction,
    alert,
  };
}

export function formatIstTimestamp(nowMs: number): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: eventConfig.schedule.timezone,
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date(nowMs));
  } catch {
    return new Date(nowMs).toUTCString();
  }
}
