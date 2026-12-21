import { PortfolioWorkspace } from "@/components/v2/PortfolioWorkspace";
import { AboutDossier } from "@/components/v2/dossiers/AboutDossier";
import { ExperienceDossier } from "@/components/v2/dossiers/ExperienceDossier";
import { ProjectsDossier } from "@/components/v2/dossiers/ProjectsDossier";
import { SkillsDossier } from "@/components/v2/dossiers/SkillsDossier";
import { ContactDossier } from "@/components/v2/dossiers/ContactDossier";

export default function HomePage() {
  return (
    <PortfolioWorkspace
      dossiers={{
        about: <AboutDossier />,
        experience: <ExperienceDossier />,
        projects: <ProjectsDossier />,
        skills: <SkillsDossier />,
        contact: <ContactDossier />,
      }}
    />
  );
}
