import pressData from "../../data/press.json";
import MainMenu from "../components/main-menu";
import FooterMain from "../components/footer-main";
import ScrollMotion from "../components/scroll-motion";
import PressGrid from "./press-grid";

export const metadata = {
  title: "International Press | Le Coup de Foudre Paris",
  description:
    "Explore international press, interviews and editorial features about Le Coup de Foudre.",
};

export default function PressPage() {
  return (
    <ScrollMotion className="destination-motion press-motion">
      <div id="top">
        <MainMenu />
        <PressGrid articles={pressData.articles} />
        <FooterMain />
      </div>
    </ScrollMotion>
  );
}
