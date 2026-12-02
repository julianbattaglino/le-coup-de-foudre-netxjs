import Link from "next/link";
import MainMenu from "./components/main-menu";
import FooterMain from "./components/footer-main";

export default function NotFound() {
  return (
    <div className="not-found-page">
      <MainMenu />
      <main className="not-found" aria-labelledby="not-found-title">
        <nav className="not-found__breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">404</span>
        </nav>
        <div className="not-found__route" aria-hidden="true">
          <span>Paris</span>
          <i />
          <span>Somewhere else</span>
        </div>
        <p className="not-found__code">404</p>
        <h1 id="not-found-title">
          It seems this destination wasn&apos;t on the itinerary.
        </h1>
        <p className="not-found__message">
          The page you&apos;re looking for seems to have caught another train.
        </p>
        <Link className="button not-found__action" href="/">
          Return home
        </Link>
      </main>
      <FooterMain />
    </div>
  );
}
