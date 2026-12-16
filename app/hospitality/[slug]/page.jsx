import Link from "next/link";
import { notFound } from "next/navigation";
import MainMenu from "../../components/main-menu";
import FooterMain from "../../components/footer-main";
import ScrollMotion from "../../components/scroll-motion";
import hospitalityData from "../../../data/hospitality.json";

const apartments = hospitalityData.apartments;

function getApartment(slug) {
  return apartments.find((apartment) => apartment.slug === slug);
}

export function generateStaticParams() {
  return apartments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const apartment = getApartment(slug);
  if (!apartment) return {};

  return {
    title: `${apartment.title} · ${apartment.city} | Le Coup de Foudre`,
    description: apartment.cardText,
    alternates: { canonical: `/hospitality/${apartment.slug}` },
  };
}

export default async function HospitalityApartmentPage({ params }) {
  const { slug } = await params;
  const apartment = getApartment(slug);
  if (!apartment) notFound();

  return (
    <ScrollMotion className="hospitality-motion">
      <MainMenu />
      <main className="hospitality-detail">
        <Link href="/hospitality" className="hospitality-detail__back">← All apartments</Link>
        <section className="hospitality-detail__grid" aria-labelledby="hospitality-detail-title">
          <div className="hospitality-photo hospitality-detail__photo" role="img" aria-label={apartment.imageLabel}>
            <span>Photo — {apartment.imageLabel}</span>
          </div>
          <div className="hospitality-detail__copy">
            <div className="hospitality-detail__labels">
              <span>Hospitality</span>
              <span>{apartment.status}</span>
            </div>
            <h1 id="hospitality-detail-title">{apartment.cardTitle}</h1>
            <p>{apartment.cardText}</p>
            <p>{apartment.detailText}</p>
            <Link href="/contact-us#contact-form-title" className="hospitality-button">Be the first to know <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
      <FooterMain />
    </ScrollMotion>
  );
}
