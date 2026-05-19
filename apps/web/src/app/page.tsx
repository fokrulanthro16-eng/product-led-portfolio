import HeroSection from "@/components/sections/HeroSection";
import VisionSection from "@/components/sections/VisionSection";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
import ProductSection from "@/components/sections/ProductSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AgentTrainingSection from "@/components/sections/AgentTrainingSection";
import WorkflowAutomationSection from "@/components/sections/WorkflowAutomationSection";
import IdeaBuilderSection from "@/components/sections/IdeaBuilderSection";
import KnowledgeVaultSection from "@/components/sections/KnowledgeVaultSection";
import SelfBootSection from "@/components/sections/SelfBootSection";
import FutureRoadmapSection from "@/components/sections/FutureRoadmapSection";
import TechStackSection from "@/components/sections/TechStackSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <VisionSection />
      <ProjectShowcase />
      <ProductSection />
      <ServicesSection />
      <AgentTrainingSection />
      <WorkflowAutomationSection />
      <IdeaBuilderSection />
      <KnowledgeVaultSection />
      <SelfBootSection />
      <FutureRoadmapSection />
      <TechStackSection />
      <ContactSection />
    </main>
  );
}
