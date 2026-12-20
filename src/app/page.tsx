import { MotionConfig } from "framer-motion";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import { HairlineDivider } from "@/components/EditorialDetails";
import { SharedCrystalLoader } from "@/three/SharedCrystalLoader";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { CredentialsSection } from "@/sections/CredentialsSection";
import { ContactSection } from "@/sections/ContactSection";
import { Footer } from "@/sections/Footer";

export default function HomePage() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          {/* Accessible skip-to-content link for keyboard navigation */}
          <a
            href="#about"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#263650] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#FFF8FA] focus:shadow-lg"
          >
            Skip to main content
          </a>

          {/* Subtle film grain overlay */}
          <div aria-hidden="true" className="grain-overlay" />

          <ScrollProgress />
          <CustomCursor />
          <Navbar />

          {/* Single shared WebGL Canvas rendering every drei <View> crystal card */}
          <SharedCrystalLoader />

          <main className="relative z-10">
            {/* ACT I: Midnight Indigo Hero (or Airy Daylight Lavender in light mode) + Iridescent Glass Cube */}
            <HeroSection />

            {/* ACT II: Bright Day-Sky + Soft Clouds + Frosted Crystal Cards */}
            <div className="sky-act-bg relative overflow-x-clip">
              {/* Soft drifting cloud layers */}
              <div
                aria-hidden="true"
                className="animate-cloud-drift pointer-events-none absolute top-16 -left-24 h-64 w-[520px] rounded-full bg-white/48 blur-[64px]"
              />
              <div
                aria-hidden="true"
                className="animate-cloud-drift-reverse pointer-events-none absolute top-[38%] -right-28 h-72 w-[560px] rounded-full bg-white/44 blur-[72px]"
              />
              <div
                aria-hidden="true"
                className="animate-cloud-drift pointer-events-none absolute bottom-24 left-[18%] h-56 w-[480px] rounded-full bg-white/42 blur-[68px]"
              />

              <AboutSection />
              <SkillsSection />

              {/* Smooth scroll transition from sky back into Act III */}
              <div
                aria-hidden="true"
                className="act-two-to-three pointer-events-none absolute inset-x-0 bottom-0 h-32"
              />
            </div>

            {/* ACT III: Midnight Plum Editorial Glass (or Pearl Blush in light mode) */}
            <div className="act-three-bg relative transition-colors duration-500">
              <ProjectsSection />
              <HairlineDivider tone="dark" />
              <ExperienceSection />
              <HairlineDivider tone="dark" />
              <CredentialsSection />
              <HairlineDivider tone="dark" />
              <ContactSection />
            </div>
          </main>

          <Footer />
        </SmoothScroll>
      </MotionConfig>
    </ThemeProvider>
  );
}
