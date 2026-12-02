import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import experiencesData from "../../../data/experiences.json";
import MainMenu from "../../components/main-menu";
import FooterMain from "../../components/footer-main";
import ScrollMotion from "../../components/scroll-motion";

const experiences = experiencesData.experiences;
export function generateStaticParams() { return experiences.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const item = experiences.find((experience) => experience.slug === slug); return item ? { title: `${item.title} | Le Coup de Foudre`, description: item.description } : {}; }
export default async function ExperiencePage({ params }) { const { slug } = await params; const experience = experiences.find((item) => item.slug === slug); if (!experience) notFound(); return <ScrollMotion className="experience-motion"><MainMenu /><main className="experience-detail"><nav className="experience-breadcrumb"><Link href="/experiences" transitionTypes={["nav-back"]}>Experiences</Link><span>{experience.region}</span><span aria-current="page">{experience.title}</span></nav><header className="experience-detail__banner"><div><p>{experience.region} · Experience {experience.number}</p><h1>{experience.title}</h1></div></header><section className="experience-detail__story"><ViewTransition name={`experience-${experience.slug}`} share="destination-morph" default="none"><div className="experience-detail__image"><Image src={experience.image} alt="" fill sizes="(max-width: 760px) 100vw, 48vw" priority /></div></ViewTransition><div className="experience-detail__copy"><p className="experience-detail__eyebrow">A rare moment</p><p>{experience.description}</p><dl><div><dt>Where</dt><dd>{experience.location}</dd></div><div><dt>Format</dt><dd>{experience.format}</dd></div><div><dt>With</dt><dd>{experience.host}</dd></div></dl></div></section><section className="experience-included"><div><p>What's included</p><h2>Made entirely yours.</h2></div><ul>{experience.included.map((item) => <li key={item}>{item}</li>)}</ul></section><section className="experience-detail__contact"><p>Each experience is tailored to your party, your dates and your desires.</p><Link href="/contact-us">Open the door <span aria-hidden="true">↗</span></Link></section></main><FooterMain /></ScrollMotion>; }
