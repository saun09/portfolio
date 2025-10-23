import Navigation from "@/components/Navigation";
import GrandEntrance from "@/components/GrandEntrance";
import SkillsGallery from "@/components/SkillsGallery";
import ProjectsWing from "@/components/ProjectsWing";
import ResearchAchievements from "@/components/ResearchAchievements";
import ExperienceCorridor from "@/components/ExperienceCorridor";
import ContactChamber from "@/components/ContactChamber";
import CursorSpotlight from "@/components/CursorSpotlight";
import FloatingParticles from "@/components/FloatingParticles";

const Index = () => {
  return (
    <div className="min-h-screen">
      <CursorSpotlight />
      <FloatingParticles />
      <Navigation />
      <main>
        <GrandEntrance />
        <SkillsGallery />
        <ProjectsWing />
        <ResearchAchievements />
        <ExperienceCorridor />
        <ContactChamber />
      </main>
    </div>
  );
};

export default Index;
