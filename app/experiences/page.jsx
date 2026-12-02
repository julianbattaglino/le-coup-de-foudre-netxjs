import experiencesData from "../../data/experiences.json";
import MainMenu from "../components/main-menu";
import FooterMain from "../components/footer-main";
import ScrollMotion from "../components/scroll-motion";
import ExperiencesList from "./experiences-list";

export const metadata = {
  title: "Experiences | Le Coup de Foudre Paris",
  description:
    "Eighteen rare private experiences in Paris, the South of France and Buenos Aires.",
};

export default function ExperiencesPage() {
  return (
    <ScrollMotion className="experiences-motion">
      <MainMenu />
      <ExperiencesList {...experiencesData} />
      <FooterMain />
    </ScrollMotion>
  );
}
