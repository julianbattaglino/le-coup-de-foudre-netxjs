import Link from "next/link";
import MainMenu from "../components/main-menu";
import FooterMain from "../components/footer-main";
import ScrollMotion from "../components/scroll-motion";
import hospitalityData from "../../data/hospitality.json";

export const metadata = {
  title: "Paris Apartments & Hospitality | Le Coup de Foudre",
  description:
    "Discover the Le Coup de Foudre collection of Paris apartments, shaped by French savoir-faire and accompanied by our personal concierge.",
  alternates: { canonical: "/hospitality" },
};

function PhotoPlaceholder({ label, className = "" }) {
  return (
    <div className={`hospitality-photo ${className}`} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}

export default function HospitalityPage() {
  const { page, apartments } = hospitalityData;

  return (
    <ScrollMotion className="hospitality-motion">
      <MainMenu />
      <main className="hospitality-page">
        <section className="hospitality-hero" aria-labelledby="hospitality-title">
          <p className="hospitality-hero__credit">Photo — Chantier / Atelier</p>
          <div className="hospitality-hero__copy" data-enter>
            <p className="hospitality-eyebrow">{page.eyebrow}</p>
            <h1 id="hospitality-title">{page.title}</h1>
            <p className="hospitality-hero__intro">{page.intro}</p>
          </div>
        </section>

        <section className="hospitality-introduction" aria-labelledby="hospitality-introduction-title">
          <p className="hospitality-eyebrow">{page.introduction.eyebrow}</p>
          <h2 id="hospitality-introduction-title">{page.introduction.title}</h2>
          <p>{page.introduction.text}</p>
        </section>

        <section className="hospitality-collection" aria-labelledby="hospitality-collection-title">
          <div className="hospitality-section-heading">
            <p className="hospitality-eyebrow">The collection</p>
            <h2 id="hospitality-collection-title">A first address in Paris.</h2>
          </div>
          <div className="hospitality-apartment-grid">
            {apartments.map((apartment) => (
              <article className="hospitality-apartment-card" key={apartment.slug}>
                <Link href={`/hospitality/${apartment.slug}`} className="hospitality-apartment-card__link">
                  <PhotoPlaceholder label={apartment.imageLabel} className="hospitality-apartment-card__photo" />
                  <div className="hospitality-apartment-card__copy">
                    <p className="hospitality-eyebrow">{apartment.city} · {apartment.status}</p>
                    <h3>{apartment.title}</h3>
                    <span className="hospitality-text-link">Discover the apartment <span aria-hidden="true">↗</span></span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="hospitality-craft" aria-labelledby="hospitality-craft-title">
          <PhotoPlaceholder label="Photo — Artisan at work" className="hospitality-craft__photo" />
          <div className="hospitality-craft__copy">
            <p className="hospitality-eyebrow">{page.craftsmanship.eyebrow}</p>
            <h2 id="hospitality-craft-title">{page.craftsmanship.title}</h2>
            <p>{page.craftsmanship.paragraphs[0]}</p>
            <p className="hospitality-craft__note">{page.craftsmanship.paragraphs[1]}</p>
            <ul className="hospitality-craft__list">
              {page.craftsmanship.crafts.map((craft) => <li key={craft}>{craft}</li>)}
            </ul>
          </div>
        </section>

        <section className="hospitality-included" aria-labelledby="hospitality-included-title">
          <p className="hospitality-eyebrow">{page.included.eyebrow}</p>
          <h2 id="hospitality-included-title">{page.included.title}</h2>
          <ol>
            {page.included.items.map((item, index) => (
              <li key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="hospitality-timeline" aria-labelledby="hospitality-timeline-title">
          <p className="hospitality-eyebrow">{page.timeline.eyebrow}</p>
          <h2 id="hospitality-timeline-title">{page.timeline.title}</h2>
          <div className="hospitality-timeline__grid">
            {page.timeline.items.map((item) => (
              <article key={item.label}>
                <p className="hospitality-eyebrow">{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="hospitality-callout" aria-labelledby="hospitality-callout-title">
          <h2 id="hospitality-callout-title">{page.callout.title}</h2>
          <p>{page.callout.text}</p>
          <div className="hospitality-callout__actions">
            <Link href="hospitality/first-paris-apartment" className="hospitality-button hospitality-button--primary">Be the first to know</Link>
            <Link href="/contact-us#contact-form-title" className="hospitality-button">Begin a conversation</Link>
          </div>
        </section>
      </main>
      <FooterMain />
    </ScrollMotion>
  );
}
