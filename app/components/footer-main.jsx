import BrandMark from "./brand-mark";
import NewsletterForm from "./newsletter-form";
import Link from "next/link";
import experiencesData from "../../data/experiences.json";

const featuredExperiences = experiencesData.experiences.slice(0, 4);

export default function FooterMain() {
  return (
    <footer className="home3-footer" aria-label="Footer">
      <div className="home3-footer__brand">
        <BrandMark className="home2-wordmark" inverse />
        <p className="home3-footer__signature">Atelier de Maison Hospitalité · Paris</p>
        <p>
          Curated journeys, gatherings and private encounters across France,
          Argentina and Uruguay.
        </p>
        <address className="home3-footer__contact">
          <span>Pont Alexandre III, 75007 Paris</span>
          <a href="mailto:contact@lecoupdefoudre-paris.com">
            contact@lecoupdefoudre-paris.com
          </a>
          <a href="tel:+33660612882">+33 6 60 61 28 82</a>
        </address>
      </div>

      <nav className="home3-footer__column" aria-label="Curated experiences">
        <span>Curated Experiences</span>
        {featuredExperiences.map((experience) => (
          <Link
            href={`/experiences/${experience.slug}`}
            key={experience.slug}
            transitionTypes={["nav-forward"]}
          >
            {experience.title}
          </Link>
        ))}
        <Link href="/experiences">All experiences</Link>
      </nav>

      <nav className="home3-footer__column" aria-label="Destinations">
        <span>Destinations</span>
        <Link href="/destinations/france/paris" transitionTypes={["nav-forward"]}>Paris</Link>
        <Link href="/destinations/argentina/patagonia-andina" transitionTypes={["nav-forward"]}>Patagonia</Link>
        <Link href="/destinations/france/normandy" transitionTypes={["nav-forward"]}>Normandy</Link>
        <Link href="/destinations">All destinations</Link>
      </nav>

      <div className="home3-footer__column">
        <span>Dispatch &amp; Reach</span>
        <a href="/press" rel="noreferrer">
          Press
        </a>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          Instagram
        </a>
        <Link href="/contact-us">Contact</Link>
        <Link href="/newsletters">Newsletters</Link>
      </div>

      <div className="home3-footer__newsletter">
        <span>Newsletter</span>
        <p>Privileged dispatches from our Parisian salon.</p>
        <NewsletterForm />
      </div>

      <div className="home3-footer__bottom">
        <span>© Le Coup de Foudre Paris · All rights reserved</span>
        <span>
          <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">
            Images via Unsplash
          </a>
          <a href="/#top">Legal notice</a>
          <a href="/#top">Privacy</a>
          <a href="mailto:contact@lecoupdefoudre-paris.com">Contact</a>
        </span>
      </div>
    </footer>
  );
}
