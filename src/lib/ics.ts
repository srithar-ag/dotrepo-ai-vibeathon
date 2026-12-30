import { eventConfig } from "@/config/eventConfig";

function toIcsUtc(iso: string): string {
  const date = new Date(iso);
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

export function buildHackathonIcs(): string {
  const dtStamp = toIcsUtc(new Date().toISOString());
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AI VIBEATHON//Official Event Portal//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeIcsText(eventConfig.identity.name)}`,
    `X-WR-TIMEZONE:${eventConfig.schedule.timezone}`,
  ];

  // Full 24-hour hackathon block
  lines.push(
    "BEGIN:VEVENT",
    `UID:ai-vibeathon-2027-main@vibeathon`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${toIcsUtc(eventConfig.schedule.startIso)}`,
    `DTEND:${toIcsUtc(eventConfig.schedule.endIso)}`,
    `SUMMARY:${escapeIcsText(`${eventConfig.identity.name} — ${eventConfig.identity.subtitle}`)}`,
    `DESCRIPTION:${escapeIcsText(`${eventConfig.identity.tagline}\n\n24-hour asynchronous online AI hackathon for shortlisted teams.\nPrize Pool: ${eventConfig.prizes.totalPoolFormatted} Cash.\nPlatform: ${eventConfig.identity.platform}`)}`,
    `LOCATION:${escapeIcsText(`Online (${eventConfig.identity.platform})`)}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-PT1H",
    "ACTION:DISPLAY",
    "DESCRIPTION:AI Vibeathon kickoff starts in 1 hour (09:00 AM IST).",
    "END:VALARM",
    "END:VEVENT"
  );

  // Checkpoint & critical deadline events
  const keyItems = eventConfig.timeline.filter(
    (item) => item.kind === "checkpoint" || item.kind === "deadline"
  );

  for (const item of keyItems) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:ai-vibeathon-2027-${item.id}@vibeathon`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${toIcsUtc(item.startIso)}`,
      `DTEND:${toIcsUtc(item.endIso)}`,
      `SUMMARY:${escapeIcsText(`AI Vibeathon: ${item.title}`)}`,
      `DESCRIPTION:${escapeIcsText(item.description)}`,
      "LOCATION:Online",
      "STATUS:CONFIRMED",
      "BEGIN:VALARM",
      "TRIGGER:-PT15M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeIcsText(`${item.title} is in 15 minutes.`)}`,
      "END:VALARM",
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function downloadHackathonIcs(): void {
  const icsContent = buildHackathonIcs();
  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "ai-vibeathon-2027.ics";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
