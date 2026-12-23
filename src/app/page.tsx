import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ExplorationsSection } from "@/components/sections/ExplorationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <SelectedWorkSection />
      <AboutSection />
      <SkillsSection />
      <JourneySection />
      <AchievementsSection />
      <ExplorationsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
