import MainMenu from "../components/main-menu";
import FooterMain from "../components/footer-main";
import JourneyMap from "../components/journey-map";

export const metadata = {
  title: "The Journey Map — Local | Le Coup de Foudre Paris",
  description: "Follow Le Coup de Foudre through locally stored administrative maps.",
};

export default function JourneyMapLocalPage() {
  return (
    <div className="journey-page">
      <MainMenu />
      <JourneyMap sourceMode="local" />
      <FooterMain />
    </div>
  );
}
