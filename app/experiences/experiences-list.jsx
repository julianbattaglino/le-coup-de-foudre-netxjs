"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, ViewTransition } from "react";

function CollectionBanner({ closing = false }) {
  const title = closing ? (
    <>
      Shall we
      <br />
      open the door?
    </>
  ) : (
    <>
      The Experiences
      <br />
      Collection
    </>
  );

  return (
    <div className="itinerary-proposal">
      <section
        className="itinerary-cover"
        aria-label={closing ? "Shall we open the door?" : "The Experiences Collection"}
      >
        <div className="itinerary-cover__copy">
          <p>Le Coup de Foudre</p>
          {!closing ? <p>Paris — A Luxury Bespoke Agency</p> : null}
          <h1>{title}</h1>
          {closing ? (
            <>
              <em>Each experience is tailored to your party, your dates and your desires.</em>
              <p>Clément — Local Ground Team · +33 6 60 61 28 82</p>
            </>
          ) : (
            <>
              <p>Paris · South of France · Buenos Aires</p>
              <em>By Justina &amp; Clément</em>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default function ExperiencesList({ intro, experiences }) {
  const [region, setRegion] = useState("All");
  const visible = useMemo(
    () =>
      experiences.filter((item) => region === "All" || item.region === region),
    [experiences, region],
  );
  const regions = ["All", ...intro.regions.map(({ title }) => title)];
  return (
    <main className="experiences-index">
      <CollectionBanner />
      <header className="experiences-intro">
        <p className="experiences-intro__brand">Le Coup de Foudre</p>
        <h1>{intro.title}</h1>
        <p className="experiences-intro__lead">{intro.text}</p>
        <div className="experiences-intro__regions">
          {intro.regions.map((region) => (
            <article key={region.title}>
              <h2>{region.title}</h2>
              <p>{region.text}</p>
            </article>
          ))}
        </div>
      </header>
      <section
        className="experiences-catalog"
        aria-label="The experiences collection"
      >
        <div className="experiences-catalog__bar">
          <p>{visible.length} rare moments</p>
          <div role="group" aria-label="Filter experiences by region">
            {regions.map((item) => (
              <button
                className={region === item ? "is-active" : ""}
                type="button"
                onClick={() => setRegion(item)}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="experiences-grid">
          {visible.map((experience, index) => (
            <article
              className="experiences-card"
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 80}
              key={experience.slug}
            >
              <Link
                href={`/experiences/${experience.slug}`}
                transitionTypes={["nav-forward"]}
              >
                <ViewTransition
                  name={`experience-${experience.slug}`}
                  share="destination-morph"
                  default="none"
                >
                  <div className="experiences-card__frame">
                    <div className="experiences-card__image">
                      <Image
                        src={experience.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                      />
                    </div>
                  </div>
                </ViewTransition>
                <div className="experiences-card__copy">
                  <span>
                    {experience.number} · {experience.region}
                  </span>
                  <h2>{experience.title}</h2>
                  <p>{experience.format}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CollectionBanner closing />
    </main>
  );
}
