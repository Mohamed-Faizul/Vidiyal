import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { IconArrow } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Media — Gallery, News & Visitors",
  description: "Photo gallery, video gallery, press coverage, visitor delegations and newsletters from VIDIYAL CFSI.",
};

const CARDS = [
  {
    href: "/media/gallery",
    title: "Photo Gallery",
    desc: "Programme photographs from the field — SHGs, FPOs, climate work, trainings and community events.",
    img: "/images/banner-2.jpg",
    alt: "Women SHG members in a village meeting",
  },
  {
    href: "/media/videos",
    title: "Video Gallery",
    desc: "Documentaries and TV features on goat rearing, livelihoods and mobile learning.",
    img: "/images/g-l3f-conf.jpg",
    alt: "L3F conference at Bodi",
  },
  {
    href: "/media/news",
    title: "In the News",
    desc: "Press clippings from The Hindu, Dinamani, India Today, Agri-Doctor and regional dailies.",
    img: "/images/news-1.jpg",
    alt: "Agri-Doctor newspaper clipping",
  },
  {
    href: "/media/visitors",
    title: "Visitors",
    desc: "Delegations from India and abroad — Bill Gates Foundation, IIM Ahmedabad, Kenya, Uganda and more.",
    img: "/images/vis-gates.jpg",
    alt: "Visitors from the Bill Gates Foundation at VIDIYAL",
  },
  {
    href: "/media/newsletters",
    title: "Newsletters",
    desc: "Periodic dispatches from the field — stories, milestones and upcoming programmes.",
    img: "/images/g-strengthen.jpg",
    alt: "Community meeting",
  },
];

export default function MediaPage() {
  return (
    <>
      <PageHero
        tag="Media"
        title="Gallery, news & visitors"
        lead="The record of our work in pictures, print and video — plus the delegations who come to learn from it."
        crumbs={[{ label: "Media" }]}
      />

      <div className="container inner-section">
        <div className="media-cards">
          {CARDS.map((c, i) => (
            <Reveal className="media-card" delay={(i % 3) * 90} key={c.href}>
              <Link href={c.href}>
                <SmartImage src={c.img} alt={c.alt} ratio="16 / 10" />
                <div className="mc-body">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <span className="read-more">
                    Open <IconArrow size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
