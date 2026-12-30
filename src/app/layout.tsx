import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ClockProvider } from "@/components/providers/ClockProvider";
import { PortalUIProvider } from "@/components/providers/PortalUIProvider";
import { eventConfig } from "@/config/eventConfig";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(eventConfig.identity.siteUrl),
  title: `${eventConfig.identity.name} — ${eventConfig.identity.subtitle}`,
  description:
    "Official hackathon event portal for shortlisted teams. 24 Hours. One Idea. Build the Future. 2–3 January 2027 (IST) · Completely Online · ₹85,000 Cash Prize Pool.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "AI Vibeathon",
    "Dotrepo",
    "AI Hackathon",
    "24-Hour Hackathon",
    "Unstop",
    "2027 Hackathon",
  ],
  openGraph: {
    title: `${eventConfig.identity.name} — ${eventConfig.identity.subtitle}`,
    description:
      "24 Hours. One Idea. Build the Future. Official event portal for shortlisted participants. 02–03 Jan 2027 · ₹85,000 Cash Prize Pool.",
    url: eventConfig.identity.siteUrl,
    type: "website",
    locale: "en_IN",
    siteName: eventConfig.identity.name,
    images: [
      {
        url: "/images/participant-pass.png",
        width: 1024,
        height: 1024,
        alt: "Dotrepo AI Vibeathon Virtual Participant Pass",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${eventConfig.identity.name} — ${eventConfig.identity.subtitle}`,
    description:
      "24 Hours. One Idea. Build the Future. Official portal for shortlisted teams. ₹85,000 Cash Prize Pool.",
    images: ["/images/participant-pass.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080A" },
    { media: "(prefers-color-scheme: light)", color: "#F7F8FA" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const themeInitScript = `
(function () {
  try {
    var saved = window.localStorage.getItem('ai-vibeathon-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <ClockProvider>
              <PortalUIProvider>{children}</PortalUIProvider>
            </ClockProvider>
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
