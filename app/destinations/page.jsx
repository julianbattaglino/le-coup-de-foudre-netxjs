import destinationsData from "../../data/destinations.json";
import MainMenu from "../components/main-menu";
import FooterMain from "../components/footer-main";
import ScrollMotion from "../components/scroll-motion";
import DestinationList from "./destination-list";

export const metadata = {
  title: "Destinations | Le Coup de Foudre Paris",
  description:
    "Explore destinations in France, Argentina and Uruguay, and find the journey that feels right for you.",
};

export default function DestinationsPage() {
  return (
    <ScrollMotion className="destination-motion">
      <div id="top">
        <MainMenu />
        <DestinationList destinations={destinationsData.destinations} />
        <FooterMain />
      </div>
    </ScrollMotion>
  );
}
