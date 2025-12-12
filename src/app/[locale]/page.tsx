import { Footer } from "@/components/cv/layout/footer";
import { Navigation } from "@/components/cv/layout/navigation";
import { BlogSection } from "@/components/cv/sections/blog-section";
import { ContributionsSection } from "@/components/cv/sections/contributions-section";
import { ExperienceSection } from "@/components/cv/sections/experience-section";
import { HeroSection } from "@/components/cv/sections/hero-section";
import { ProjectsSection } from "@/components/cv/sections/projects-section";
import { SkillsSection } from "@/components/cv/sections/skills-section";
import {
  articles,
  experiences,
  navigation,
  projects,
  skills,
} from "@/lib/data/cv-data";

const HomePage = () => {
  return (
    <main className="min-h-screen bg-[#f6f8f6] text-slate-900 antialiased transition-colors duration-300 dark:bg-[#152012] dark:text-white">
      <Navigation items={navigation} />

      <div className="flex w-full flex-col items-center">
        <div className="mx-auto flex w-full max-w-[960px] flex-col gap-16 px-4 py-10 md:px-10">
          <HeroSection />
          <SkillsSection skills={skills} />
          <ExperienceSection experiences={experiences} />
          <ProjectsSection projects={projects} />
          <ContributionsSection />
          <BlogSection articles={articles} />
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default HomePage;
