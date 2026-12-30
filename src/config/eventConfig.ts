/**
 * Central configuration for the AI VIBEATHON event portal.
 *
 * Organisers: edit values in this file only. All external URLs and contact
 * fields default to empty strings until officially published — the UI
 * gracefully renders a "Link will be available soon" state for any empty URL.
 */

export type LinkKey =
  | "mainSiteUrl"
  | "unstopUrl"
  | "linkedinUrl"
  | "repoRegistrationUrl"
  | "finalSubmissionUrl"
  | "rulebookPdfUrl";

export interface EventStage {
  id: string;
  number: string;
  title: string;
  timeLabel: string;
  startIso: string;
  endIso: string;
  shortDescription: string;
  details: string[];
  deliverable?: string;
  iconKey:
    | "rocket"
    | "git-branch"
    | "code"
    | "layers"
    | "activity"
    | "moon"
    | "file-check"
    | "lock"
    | "scale";
  linkKey?: LinkKey;
  linkLabel?: string;
  isCheckpoint?: boolean;
}

export interface ScheduleItem {
  id: string;
  day: 1 | 2;
  timeLabel: string;
  title: string;
  description: string;
  startIso: string;
  endIso: string;
  kind: "milestone" | "sprint" | "checkpoint" | "deadline" | "evaluation";
  linkKey?: LinkKey;
  linkLabel?: string;
}

export interface RuleCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
  note?: string;
}

export interface JudgingCriterion {
  id: string;
  title: string;
  points: number;
  description: string;
  focus: string[];
  color: string;
}

export interface PrizeTier {
  id: "winner" | "runner-up-1" | "runner-up-2";
  rankLabel: string;
  title: string;
  amount: number;
  currencySymbol: string;
  formattedAmount: string;
  detail: string;
  accent: "gold" | "silver" | "bronze";
}

export interface ChecklistItem {
  id: string;
  label: string;
  hint: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Format" | "Rules" | "Submission" | "Evaluation";
}

export interface AnnouncementItem {
  id: string;
  badge: string;
  message: string;
  active: boolean;
}

export const eventConfig = {
  identity: {
    name: "AI VIBEATHON",
    subtitle: "24-Hour AI Hackathon",
    badge: "OFFICIAL HACKATHON PORTAL",
    tagline: "24 Hours. One Idea. Build the Future.",
    heroDescription:
      "Turn your shortlisted idea into a working AI-powered prototype. Collaborate, experiment and build solutions that create real-world impact within 24 hours.",
    mode: "Completely Online",
    platform: "Unstop",
    participation: "Shortlisted Teams",
    formatNote: "Asynchronous checkpoint-based format. No mandatory live meetings.",
    siteUrl: "https://vibeathon.dotrepo.in",
  },

  schedule: {
    timezone: "Asia/Kolkata",
    timezoneLabel: "IST",
    utcOffset: "+05:30",
    displayDateRange: "02–03 JAN 2027",
    startDateDisplay: "Saturday, 2 January 2027",
    startTimeDisplay: "09:00 AM IST",
    endDateDisplay: "Sunday, 3 January 2027",
    endTimeDisplay: "09:00 AM IST",
    durationHours: 24,
    startIso: "2027-01-02T09:00:00+05:30",
    endIso: "2027-01-03T09:00:00+05:30",
    finalWindowWarningHours: 3,
  },

  prizes: {
    currencySymbol: "₹",
    totalPool: 85000,
    totalPoolFormatted: "₹85,000",
    totalPoolLabel: "TOTAL CASH PRIZE POOL",
    internship: {
      title: "6-Month Internship Opportunities",
      description:
        "Outstanding participants may be considered for internship opportunities based on performance and selection criteria.",
    },
    certificate: {
      title: "Participation Certificate",
      description:
        "Every eligible participant who successfully completes the 24-hour hackathon and submits the required final deliverables will receive a participation certificate.",
    },
    tiers: [
      {
        id: "runner-up-1",
        rankLabel: "02",
        title: "1ST RUNNER-UP",
        amount: 25000,
        currencySymbol: "₹",
        formattedAmount: "₹25,000",
        detail: "CASH PRIZE",
        accent: "silver",
      },
      {
        id: "winner",
        rankLabel: "01",
        title: "WINNER",
        amount: 50000,
        currencySymbol: "₹",
        formattedAmount: "₹50,000",
        detail: "CASH PRIZE",
        accent: "gold",
      },
      {
        id: "runner-up-2",
        rankLabel: "03",
        title: "2ND RUNNER-UP",
        amount: 10000,
        currencySymbol: "₹",
        formattedAmount: "₹10,000",
        detail: "CASH PRIZE",
        accent: "bronze",
      },
    ] as PrizeTier[],
  },

  /**
   * Editable external URLs. Leave as "" until officially confirmed.
   * Never hardcode submission URLs inside UI components.
   */
  links: {
    mainSiteUrl: "https://www.dotrepo.in",
    unstopUrl:
      "https://unstop.com/hackathons/ai-vibeathon-2026-24-hour-ai-hackathon-dotrepo-1789431",
    linkedinUrl: "https://www.linkedin.com/company/dotrepo/home/?viewAsMember=true",
    repoRegistrationUrl: "https://app.youform.com/forms/bpmzegpc",
    finalSubmissionUrl:
      "https://unstop.com/hackathons/ai-vibeathon-2026-24-hour-ai-hackathon-dotrepo-1789431",
    rulebookPdfUrl: "",
  } as Record<LinkKey, string>,

  contact: {
    supportEmail: "communications@dotrepo.in",
  },

  announcements: [
    {
      id: "pre-kickoff-reminder",
      badge: "PORTAL LIVE",
      message:
        "Shortlisted teams: review the GitHub guidelines and add the hackathon schedule to your calendar before kickoff on 2 Jan, 09:00 AM IST.",
      active: true,
    },
  ] as AnnouncementItem[],

  linkMeta: {
    mainSiteUrl: {
      title: "Dotrepo Main Website",
      hint: "Visit the main Dotrepo website at www.dotrepo.in.",
    },
    unstopUrl: {
      title: "Unstop Listing",
      hint: "Access the official AI Vibeathon competition listing on Unstop.",
    },
    linkedinUrl: {
      title: "Dotrepo on LinkedIn",
      hint: "Follow Dotrepo on LinkedIn and tag us when posting your Virtual Participant Pass.",
    },
    repoRegistrationUrl: {
      title: "Repository Registration Form",
      hint: "Create a fresh GitHub repository after kickoff and register the URL through the official form before 10:00 AM IST.",
    },
    finalSubmissionUrl: {
      title: "Final Submission — Unstop Portal",
      hint: "Final project submission takes place on the Unstop Portal before the code freeze on 3 January 2027, 09:00 AM IST. The direct link will be activated here once published.",
    },
    rulebookPdfUrl: {
      title: "Official Rulebook PDF",
      hint: "Use the print-friendly rulebook dialog now to save a PDF copy of all published rules.",
    },
  } as Record<LinkKey, { title: string; hint: string }>,

  stages: [
    {
      id: "kickoff",
      number: "01",
      title: "Official Kickoff",
      timeLabel: "2 January 2027 | 09:00 AM",
      startIso: "2027-01-02T09:00:00+05:30",
      endIso: "2027-01-02T09:15:00+05:30",
      shortDescription:
        "The hackathon officially begins. Teams receive the final guidelines, access submission resources and begin development.",
      details: [
        "All project-specific coding begins only after 09:00 AM IST.",
        "Confirm your team roster matches your shortlisted registration.",
        "Review all checkpoint times and bookmark this portal for real-time tracking.",
      ],
      iconKey: "rocket",
    },
    {
      id: "repo-registration",
      number: "02",
      title: "Repository Registration",
      timeLabel: "2 January 2027 | By 10:00 AM",
      startIso: "2027-01-02T09:15:00+05:30",
      endIso: "2027-01-02T10:00:00+05:30",
      shortDescription:
        "Create a fresh GitHub repository and register the repository through the official registration form.",
      details: [
        "Create a brand-new GitHub repository after official kickoff.",
        "Initialize with a clear README outline and project structure.",
        "Submit your repository URL via the official form before 10:00 AM IST.",
      ],
      deliverable: "GitHub Repository URL",
      iconKey: "git-branch",
      linkKey: "repoRegistrationUrl",
      linkLabel: "Register Repository",
      isCheckpoint: true,
    },
    {
      id: "initial-dev",
      number: "03",
      title: "Initial Development",
      timeLabel: "2 January 2027 | By 01:00 PM",
      startIso: "2027-01-02T10:00:00+05:30",
      endIso: "2027-01-02T13:00:00+05:30",
      shortDescription:
        "Begin implementing the shortlisted idea, establish the project structure and demonstrate initial development progress.",
      details: [
        "Set up your core architecture, folder structure, and environment configuration.",
        "Push meaningful, incremental commits — avoid committing secrets or API keys.",
        "Mentors will monitor progress at this checkpoint — no separate form submission button is needed.",
      ],
      deliverable: "Checkpoint 01 — Development Verification (Mentor Monitored)",
      iconKey: "code",
      isCheckpoint: true,
    },
    {
      id: "mvp-dev",
      number: "04",
      title: "MVP Development",
      timeLabel: "2 January 2027 | By 05:00 PM",
      startIso: "2027-01-02T13:00:00+05:30",
      endIso: "2027-01-02T17:00:00+05:30",
      shortDescription:
        "Develop a functional minimum viable product and demonstrate the core functionality through a short screen recording.",
      details: [
        "Connect core user flows end-to-end so the primary use case works live.",
        "Record a concise screen capture demonstrating the MVP functionality.",
        "Mentors will monitor MVP progress at 05:00 PM IST.",
      ],
      deliverable: "Checkpoint 02 — MVP Verification (Mentor Monitored)",
      iconKey: "layers",
      isCheckpoint: true,
    },
    {
      id: "progress-review",
      number: "05",
      title: "Progress Review",
      timeLabel: "2 January 2027 | By 09:00 PM",
      startIso: "2027-01-02T17:00:00+05:30",
      endIso: "2027-01-02T21:00:00+05:30",
      shortDescription:
        "Demonstrate the current prototype, AI integration, completed features and remaining development plans.",
      details: [
        "Showcase working AI model or API integration within your prototype.",
        "List completed milestones and clearly outline overnight polish goals.",
        "Mentors will monitor prototype progress at 09:00 PM IST.",
      ],
      deliverable: "Checkpoint 03 — Progress Review (Mentor Monitored)",
      iconKey: "activity",
      isCheckpoint: true,
    },
    {
      id: "overnight-dev",
      number: "06",
      title: "Overnight Development",
      timeLabel: "2 January 09:00 PM – 3 January 06:00 AM",
      startIso: "2027-01-02T21:00:00+05:30",
      endIso: "2027-01-03T06:00:00+05:30",
      shortDescription:
        "Continue development, resolve technical issues, improve AI integration, test features and refine the user experience.",
      details: [
        "Pace your team asynchronously — rotating rest schedules are encouraged.",
        "Prioritise reliability, edge-case handling, and clear UX over unfinished extras.",
        "Verify all repository commits reflect genuine team contributions.",
      ],
      iconKey: "moon",
    },
    {
      id: "final-prep",
      number: "07",
      title: "Final Preparation",
      timeLabel: "3 January 2027 | 06:00 AM – 09:00 AM",
      startIso: "2027-01-03T06:00:00+05:30",
      endIso: "2027-01-03T09:00:00+05:30",
      shortDescription:
        "Complete deployment, documentation, presentation and final demonstration video.",
      details: [
        "Keep the final demo video under 3 minutes and presentation deck to 6 slides max.",
        "Finalise README setup steps, AI tool disclosure, and team contribution notes.",
        "Record your final commit SHA and test every link in an incognito browser.",
      ],
      deliverable: "Repo + Commit SHA + Demo Video + Deck + Docs (via Unstop)",
      iconKey: "file-check",
      linkKey: "finalSubmissionUrl",
      linkLabel: "Submit on Unstop Portal",
    },
    {
      id: "submission-freeze",
      number: "08",
      title: "Submission Freeze",
      timeLabel: "3 January 2027 | 09:00 AM",
      startIso: "2027-01-03T09:00:00+05:30",
      endIso: "2027-01-03T09:15:00+05:30",
      shortDescription:
        "The development window officially closes. All final deliverables must be submitted on the Unstop Portal before the deadline.",
      details: [
        "Commits or edits made after 09:00 AM IST on 3 January 2027 will not be evaluated.",
        "Keep repositories, live deployments, videos, and slides accessible to evaluators.",
        "Official cutoff enforcement is handled directly by the Unstop Portal.",
      ],
      iconKey: "lock",
      linkKey: "finalSubmissionUrl",
      linkLabel: "Unstop Portal",
    },
    {
      id: "evaluation",
      number: "09",
      title: "Evaluation",
      timeLabel: "After the Hackathon",
      startIso: "2027-01-03T09:15:00+05:30",
      endIso: "2027-01-31T23:59:59+05:30",
      shortDescription:
        "Submitted projects will undergo technical evaluation, originality verification and judging.",
      details: [
        "Evaluators score eligible submissions against the published 100-point rubric.",
        "GitHub commit history and checkpoint evidence are reviewed for authenticity.",
        "Results will be shared via official event communication channels.",
      ],
      iconKey: "scale",
    },
  ] as EventStage[],

  timeline: [
    {
      id: "d1-kickoff",
      day: 1,
      timeLabel: "09:00 AM",
      title: "Official Hackathon Kickoff",
      description: "24-hour development clock begins. Final instructions become active.",
      startIso: "2027-01-02T09:00:00+05:30",
      endIso: "2027-01-02T09:05:00+05:30",
      kind: "milestone",
    },
    {
      id: "d1-init",
      day: 1,
      timeLabel: "09:00 AM – 10:00 AM",
      title: "Project Initialization",
      description: "Create a fresh GitHub repository, scaffold your project, and prepare registration.",
      startIso: "2027-01-02T09:00:00+05:30",
      endIso: "2027-01-02T10:00:00+05:30",
      kind: "sprint",
    },
    {
      id: "d1-repo-deadline",
      day: 1,
      timeLabel: "10:00 AM",
      title: "Repository Registration Deadline",
      description: "Submit your GitHub repository link through the official registration form.",
      startIso: "2027-01-02T09:50:00+05:30",
      endIso: "2027-01-02T10:00:00+05:30",
      kind: "checkpoint",
      linkKey: "repoRegistrationUrl",
      linkLabel: "Repo Form",
    },
    {
      id: "d1-sprint-1",
      day: 1,
      timeLabel: "10:00 AM – 01:00 PM",
      title: "Development Sprint 01",
      description: "Establish architecture, core dependencies, and initial feature implementation.",
      startIso: "2027-01-02T10:00:00+05:30",
      endIso: "2027-01-02T13:00:00+05:30",
      kind: "sprint",
    },
    {
      id: "d1-cp1",
      day: 1,
      timeLabel: "01:00 PM",
      title: "Checkpoint 01 — Development Verification",
      description: "Mentors will monitor initial development progress and repository activity at this time.",
      startIso: "2027-01-02T12:45:00+05:30",
      endIso: "2027-01-02T13:00:00+05:30",
      kind: "checkpoint",
    },
    {
      id: "d1-sprint-2",
      day: 1,
      timeLabel: "01:00 PM – 05:00 PM",
      title: "Development Sprint 02",
      description: "Build core functionality toward a demonstrable Minimum Viable Product.",
      startIso: "2027-01-02T13:00:00+05:30",
      endIso: "2027-01-02T17:00:00+05:30",
      kind: "sprint",
    },
    {
      id: "d1-cp2",
      day: 1,
      timeLabel: "05:00 PM",
      title: "Checkpoint 02 — MVP Verification",
      description: "Mentors will monitor working MVP functionality and progress at this time.",
      startIso: "2027-01-02T16:45:00+05:30",
      endIso: "2027-01-02T17:00:00+05:30",
      kind: "checkpoint",
    },
    {
      id: "d1-sprint-3",
      day: 1,
      timeLabel: "05:00 PM – 09:00 PM",
      title: "Development Sprint 03",
      description: "Deepen AI integration, refine user flows, and prepare progress summary.",
      startIso: "2027-01-02T17:00:00+05:30",
      endIso: "2027-01-02T21:00:00+05:30",
      kind: "sprint",
    },
    {
      id: "d1-cp3",
      day: 1,
      timeLabel: "09:00 PM",
      title: "Checkpoint 03 — Progress Review",
      description: "Mentors will monitor current prototype status, AI integration, and overnight plans at this time.",
      startIso: "2027-01-02T20:45:00+05:30",
      endIso: "2027-01-02T21:00:00+05:30",
      kind: "checkpoint",
    },
    {
      id: "d1-advanced",
      day: 1,
      timeLabel: "09:00 PM – 12:00 AM",
      title: "Advanced Development and AI Integration",
      description: "Strengthen model reliability, prompts, backend logic, and core UX polish.",
      startIso: "2027-01-02T21:00:00+05:30",
      endIso: "2027-01-03T00:00:00+05:30",
      kind: "sprint",
    },
    {
      id: "d2-continued",
      day: 2,
      timeLabel: "12:00 AM – 03:00 AM",
      title: "Continued Development",
      description: "Asynchronous overnight build window. Complete remaining feature modules.",
      startIso: "2027-01-03T00:00:00+05:30",
      endIso: "2027-01-03T03:00:00+05:30",
      kind: "sprint",
    },
    {
      id: "d2-testing",
      day: 2,
      timeLabel: "03:00 AM – 06:00 AM",
      title: "Testing, Debugging and Integration",
      description: "Fix edge cases, verify end-to-end stability, and clean repository files.",
      startIso: "2027-01-03T03:00:00+05:30",
      endIso: "2027-01-03T06:00:00+05:30",
      kind: "sprint",
    },
    {
      id: "d2-reminder",
      day: 2,
      timeLabel: "06:00 AM",
      title: "Final Submission Reminder",
      description: "Three hours remaining. Transition focus from new features to delivery readiness.",
      startIso: "2027-01-03T06:00:00+05:30",
      endIso: "2027-01-03T06:10:00+05:30",
      kind: "milestone",
    },
    {
      id: "d2-deploy",
      day: 2,
      timeLabel: "06:00 AM – 08:00 AM",
      title: "Deployment, Documentation and Demo Recording",
      description: "Deploy prototype, complete README & AI disclosure, record demo video (< 3 min) and slides (max 6).",
      startIso: "2027-01-03T06:00:00+05:30",
      endIso: "2027-01-03T08:00:00+05:30",
      kind: "sprint",
    },
    {
      id: "d2-final-hour",
      day: 2,
      timeLabel: "08:00 AM",
      title: "Final Hour Countdown",
      description: "Stop major code changes. Verify commit SHA, link permissions, and submit form early.",
      startIso: "2027-01-03T08:00:00+05:30",
      endIso: "2027-01-03T08:59:59+05:30",
      kind: "milestone",
    },
    {
      id: "d2-freeze",
      day: 2,
      timeLabel: "09:00 AM",
      title: "Final Submission Deadline and Code Freeze",
      description: "Hard cutoff. All final deliverables and commit SHA must be submitted on the Unstop Portal before 09:00 AM IST.",
      startIso: "2027-01-03T08:55:00+05:30",
      endIso: "2027-01-03T09:00:00+05:30",
      kind: "deadline",
      linkKey: "finalSubmissionUrl",
      linkLabel: "Unstop Portal",
    },
    {
      id: "d2-eval",
      day: 2,
      timeLabel: "AFTER 09:00 AM",
      title: "Project Evaluation Begins",
      description: "Submissions are locked. Judges begin technical evaluation and originality review.",
      startIso: "2027-01-03T09:00:00+05:30",
      endIso: "2027-01-31T23:59:59+05:30",
      kind: "evaluation",
    },
  ] as ScheduleItem[],

  rules: [
    {
      id: "eligibility",
      number: "01",
      title: "Eligibility",
      summary: "Confirmed shortlisted teams working on their registered idea.",
      items: [
        "Only officially shortlisted and confirmed teams may participate.",
        "Participants must continue with their registered team.",
        "Teams must work on their shortlisted idea.",
        "Team changes require organiser approval.",
      ],
    },
    {
      id: "development",
      number: "02",
      title: "Development Rules",
      summary: "All project-specific implementation within the 24-hour window.",
      items: [
        "All project-specific development must take place within the official 24-hour window.",
        "Previously completed projects are prohibited.",
        "Teams may use publicly available libraries, frameworks, APIs, datasets and development tools.",
        "Original implementation and meaningful contributions are expected.",
        "Teams must maintain transparent development records.",
      ],
    },
    {
      id: "github",
      number: "03",
      title: "GitHub Guidelines",
      summary: "Fresh repository with transparent commit history.",
      items: [
        "Create a fresh GitHub repository after kickoff.",
        "Maintain meaningful commit messages.",
        "Commit development progress regularly.",
        "Individual contributions should be identifiable.",
        "Do not upload passwords, API keys or sensitive credentials.",
        "Provide complete README documentation.",
      ],
    },
    {
      id: "ai-policy",
      number: "04",
      title: "AI Usage Policy",
      summary: "AI-assisted tools are permitted with disclosure and understanding.",
      items: [
        "Permitted tools include ChatGPT, Claude, GitHub Copilot, Gemini, Cursor, and other AI-assisted development platforms.",
        "Participants must understand their implementation.",
        "Participants must disclose significant AI assistance.",
        "Participants must be capable of explaining generated code.",
        "Participants must verify the functionality of AI-generated components.",
        "Participants must take responsibility for their submitted work.",
      ],
      note: "Responsible, disclosed AI usage is encouraged as part of building modern AI-powered software.",
    },
    {
      id: "checkpoints",
      number: "05",
      title: "Checkpoint Policy",
      summary: "Structured, non-elimination progress verification stages.",
      items: [
        "Teams are expected to complete all scheduled checkpoints.",
        "Checkpoints are intended to verify development progress.",
        "Checkpoints are non-elimination stages.",
        "Missing checkpoints may affect evaluation scores.",
        "Submission evidence must accurately represent project progress.",
      ],
    },
    {
      id: "submission",
      number: "06",
      title: "Submission Policy",
      summary: "Complete deliverables locked on Unstop Portal at 09:00 AM IST on 3 January 2027.",
      items: [
        "Final submissions must be completed on the Unstop Portal before 09:00 AM IST on 3 January 2027.",
        "Project links must remain accessible to evaluators.",
        "Changes made after the deadline will not be considered.",
        "Inaccessible or incomplete submissions may affect evaluation.",
        "Teams must submit their final commit SHA.",
      ],
    },
    {
      id: "fair-play",
      number: "07",
      title: "Fair Play",
      summary: "Violations that may result in immediate disqualification.",
      items: [
        "Plagiarism.",
        "Submission of pre-built projects.",
        "Fabricated development evidence.",
        "Misrepresentation of team contributions.",
        "Manipulation of submission records.",
        "Unauthorised external assistance.",
        "Violation of official event guidelines.",
      ],
      note: "Maintain academic and engineering integrity throughout the 24-hour event.",
    },
  ] as RuleCategory[],

  judgingCriteria: [
    {
      id: "ai-implementation",
      title: "AI Implementation",
      points: 20,
      description: "Relevance, effectiveness and quality of AI integration.",
      focus: ["Purposeful use of AI models/APIs", "Reliability of AI outputs", "Thoughtful prompt/pipeline design"],
      color: "#B8FF57",
    },
    {
      id: "working-prototype",
      title: "Working Prototype",
      points: 20,
      description: "Functional completeness and successful demonstration.",
      focus: ["End-to-end runnable core workflow", "Stability during demonstration", "Clear proof of working features"],
      color: "#34D399",
    },
    {
      id: "innovation",
      title: "Innovation and Originality",
      points: 15,
      description: "Uniqueness, creativity and differentiation.",
      focus: ["Fresh approach to the problem", "Clear value beyond generic wrappers", "Thoughtful execution of the shortlisted idea"],
      color: "#8B5CF6",
    },
    {
      id: "technical",
      title: "Technical Implementation",
      points: 15,
      description: "Architecture, engineering quality and reliability.",
      focus: ["Clean code structure & modularity", "Appropriate stack choices", "Error handling and security hygiene"],
      color: "#60A5FA",
    },
    {
      id: "impact",
      title: "Real-World Impact",
      points: 10,
      description: "Usefulness, practicality and potential adoption.",
      focus: ["Clarity of target user & problem", "Practical feasibility", "Potential for real-world deployment"],
      color: "#FFB547",
    },
    {
      id: "ui-ux",
      title: "UI/UX and Accessibility",
      points: 5,
      description: "Usability, visual clarity and accessibility.",
      focus: ["Intuitive navigation & visual hierarchy", "Responsive layout", "Readable contrast and clear feedback"],
      color: "#F472B6",
    },
    {
      id: "github-history",
      title: "GitHub Development History",
      points: 5,
      description: "Authentic development progress and meaningful contributions.",
      focus: ["Regular commits during the 24h window", "Clear commit messages", "Identifiable team contributions"],
      color: "#A78BFA",
    },
    {
      id: "checkpoint-participation",
      title: "Checkpoint Participation",
      points: 5,
      description: "Timely and accurate progress submissions.",
      focus: ["Repository registration & checkpoints completed", "Accurate evidence submitted", "On-time progress updates"],
      color: "#38BDF8",
    },
    {
      id: "presentation",
      title: "Presentation and Documentation",
      points: 5,
      description: "Clarity of explanation and reproducibility.",
      focus: ["Clear README & setup instructions", "Concise demo video (< 3 min)", "Focused deck (max 6 slides) & AI disclosure"],
      color: "#94A3B8",
    },
  ] as JudgingCriterion[],

  checklist: [
    {
      id: "repo-accessible",
      label: "GitHub repository is accessible.",
      hint: "Confirm evaluators can open the repository without broken links.",
    },
    {
      id: "commit-sha",
      label: "Final commit SHA is recorded.",
      hint: "Copy the exact full commit hash of your final pre-freeze commit.",
    },
    {
      id: "readme-complete",
      label: "README documentation is completed.",
      hint: "Include overview, architecture, setup instructions, and environment notes.",
    },
    {
      id: "ai-disclosed",
      label: "AI tools have been disclosed.",
      hint: "Document significant AI assistants, models, APIs, and how they were used.",
    },
    {
      id: "team-contributions",
      label: "Team contributions are documented.",
      hint: "Summarise each registered member's role and key contributions.",
    },
    {
      id: "prototype-tested",
      label: "Prototype has been tested.",
      hint: "Run through core user journeys and verify no exposed secrets or crashes.",
    },
    {
      id: "demo-video",
      label: "Demo video is under 3 minutes.",
      hint: "Keep it crisp, focused on live product functionality, and publicly playable.",
    },
    {
      id: "presentation-slides",
      label: "Presentation contains a maximum of 6 slides.",
      hint: "Cover problem, solution, AI architecture, demo highlights, and impact.",
    },
    {
      id: "links-accessible",
      label: "All shared links are accessible.",
      hint: "Test repo, live demo, video, and slide URLs in a private/incognito window.",
    },
    {
      id: "final-submitted",
      label: "Final project has been submitted on Unstop.",
      hint: "Complete official submission via the Unstop Portal before 09:00 AM IST.",
    },
  ] as ChecklistItem[],

  faqs: [
    {
      id: "faq-online",
      question: "Is the hackathon completely online?",
      answer:
        "Yes. Participants can work remotely throughout the event.",
      category: "Format",
    },
    {
      id: "faq-live-meetings",
      question: "Is attending a live meeting mandatory?",
      answer:
        "No. The hackathon follows an asynchronous checkpoint-based format.",
      category: "Format",
    },
    {
      id: "faq-ai-tools",
      question: "Can we use AI development tools?",
      answer:
        "Yes. AI-assisted development is permitted with appropriate disclosure and understanding.",
      category: "Rules",
    },
    {
      id: "faq-existing-project",
      question: "Can we submit an existing project?",
      answer:
        "No. Project-specific development must begin after the official kickoff.",
      category: "Rules",
    },
    {
      id: "faq-github",
      question: "Is GitHub mandatory?",
      answer:
        "Yes. GitHub is required for development verification.",
      category: "Rules",
    },
    {
      id: "faq-stay-online",
      question: "Do we need to stay online continuously for 24 hours?",
      answer:
        "No. Teams can manage their own working schedules while meeting all submission deadlines.",
      category: "Format",
    },
    {
      id: "faq-miss-checkpoint",
      question: "What happens if we miss a checkpoint?",
      answer:
        "Missing a checkpoint may affect checkpoint evaluation marks. Teams should contact the organisers if they experience difficulties.",
      category: "Submission",
    },
    {
      id: "faq-deployment",
      question: "Is deployment mandatory?",
      answer:
        "Deployment is recommended. Teams unable to deploy must provide a working demonstration and clear installation instructions.",
      category: "Submission",
    },
    {
      id: "faq-change-idea",
      question: "Can we change our shortlisted idea?",
      answer:
        "Significant changes require organiser approval.",
      category: "Rules",
    },
    {
      id: "faq-evaluation",
      question: "How will projects be evaluated?",
      answer:
        "Projects will be evaluated through the published 100-point rubric.",
      category: "Evaluation",
    },
    {
      id: "faq-certificate",
      question: "Will everyone receive a certificate?",
      answer:
        "Every eligible participant who successfully completes the hackathon and required final submission will receive a participation certificate.",
      category: "Evaluation",
    },
    {
      id: "faq-after-deadline",
      question: "Can we update our project after the deadline?",
      answer:
        "Changes made after the official submission deadline will not be considered for evaluation.",
      category: "Submission",
    },
    {
      id: "faq-results",
      question: "When will results be announced?",
      answer:
        "Results will be announced through official communication channels after the evaluation process is completed.",
      category: "Evaluation",
    },
  ] as FaqItem[],
} as const;

export type EventConfig = typeof eventConfig;
