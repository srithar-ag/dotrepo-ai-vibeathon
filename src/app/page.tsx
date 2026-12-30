import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { OverviewSection } from "@/components/sections/OverviewSection";
import { EventFlowSection } from "@/components/sections/EventFlowSection";
import { LinkedInPassSection } from "@/components/sections/LinkedInPassSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { RulesSection, PrintableRulebook } from "@/components/sections/RulesSection";
import { JudgingSection } from "@/components/sections/JudgingSection";
import { PrizesSection } from "@/components/sections/PrizesSection";
import { SubmissionSection } from "@/components/sections/SubmissionSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { SupportSection } from "@/components/sections/SupportSection";

export default function HomePage() {
  return (
    <div className="bottom-safe-offset flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <OverviewSection />
        <EventFlowSection />
        <LinkedInPassSection />
        <ScheduleSection />
        <RulesSection />
        <JudgingSection />
        <PrizesSection />
        <SubmissionSection />
        <FaqSection />
        <SupportSection />
        <PrintableRulebook />
      </main>

      <Footer />
      <MobileBottomBar />
    </div>
  );
}
