import { getNewsletters } from '../lib/mailchimp';
import MainMenu from "../components/main-menu";
import FooterMain from "../components/footer-main";
import NewsletterGrid from '../components/newsletters/NewsletterGrid';

export const revalidate = 3600;

export const metadata = {
  title: 'Newsletters | Le Coup de Foudre',
  description:
    'Discover our latest newsletters, exclusive experiences and travel inspiration.',
};

export default async function NewslettersPage() {
  let newsletters = [];

  try {
    newsletters = await getNewsletters();
  } catch (error) {
    console.error('Unable to load newsletters:', error.message);
  }

  return (
    <main className="newsletters-page">
      <MainMenu />
      <section className="newsletters" aria-labelledby="newsletters-heading">
        <div className="container newsletters__container">
          <h1 id="newsletters-heading">Our Newsletters</h1>

          <NewsletterGrid newsletters={newsletters} />
        </div>
      </section>
      <FooterMain />
    </main>
  );
}
