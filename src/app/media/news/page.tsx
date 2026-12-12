import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";

export const metadata: Metadata = {
  title: "In the News",
  description: "Press coverage of VIDIYAL CFSI — The Hindu, Dinamani, India Today, Agri-Doctor and regional dailies.",
};

const NEWS = [
  {
    date: "24 Apr 2026",
    source: "Agri-Doctor · Kalyan",
    title: "Climate-resilient farming practices featured across Tamil Nadu dailies",
    desc: "Coverage of dryland agriculture interventions, farmer trainings and value-chain work across Theni and Virudhunagar districts.",
    img: "/images/news-2.jpg",
  },
  {
    date: "23 Apr 2026",
    source: "Agri-Doctor · Kalyan",
    title: "Community biodigester technology draws regional press coverage",
    desc: "Reporting on VIDIYAL–KVB CSR biodigester units helping farmers of Kattangudi convert farm waste into clean energy and manure.",
    img: "/images/news-1.jpg",
  },
  {
    date: "08 Mar 2026",
    source: "Dinamani",
    title: "Farmer producer company work highlighted in Dinamani",
    desc: "Recognition of VIDIYAL’s FPO strengthening efforts — governance, market access and dividends for women shareholders.",
    img: "/images/news-3.jpg",
  },
  {
    date: "12 Jan 2010",
    source: "The New Indian Express",
    title: "Early coverage of VIDIYAL’s community work in Theni",
    desc: "Regional press on water, health and women’s institution building in Rasingapuram and surrounding villages.",
    img: "/images/news-nie.jpg",
  },
  {
    date: "18 Nov 2010",
    source: "The Hindu",
    title: "The Hindu features VIDIYAL’s rural development initiatives",
    desc: "National coverage of the organisation’s work with self-help groups and lifelong learning for farmers.",
    img: "/images/news-hindu.jpg",
  },
  {
    date: "23 Feb 2013",
    source: "The Times of India",
    title: "“Mobiles help villagers in rearing goats”",
    desc: "The Times of India on the goats, women and mobile phones story — L3F voice lessons transforming livestock incomes.",
    img: "/images/news-toi.jpg",
  },
  {
    date: "03 Apr 2013",
    source: "India Today",
    title: "India Today covers mobile learning for rural livelihoods",
    desc: "Feature on VIDIYAL’s voice-message learning model reaching non-literate women across Tamil Nadu.",
    img: "/images/news-indiatoday.jpg",
  },
  {
    date: "19 Aug 2008",
    source: "Dinakaran",
    title: "Dinakaran reports on community initiatives",
    desc: "Early coverage of environment, health and women’s empowerment programmes in Theni District.",
    img: "/images/news-dinakaran.jpg",
  },
  {
    date: "15 Jun 2009",
    source: "Dinamani",
    title: "Dinamani covers the ICT for women programme",
    desc: "Reporting on the e-governance and lifelong learning work at the Women Conciliation Centre.",
    img: "/images/news-dinamani-old.jpg",
  },
  {
    date: "21 Nov 2010",
    source: "Daily Thanthi",
    title: "Daily Thanthi features village-level development work",
    desc: "Tamil daily coverage of watershed, drinking water and SHG activities around Rasingapuram.",
    img: "/images/news-thanthis.jpg",
  },
];

export default function NewsPage() {
  return (
    <>
      <PageHero
        tag="Media"
        title="In the News"
        lead="A decade and a half of press coverage — from national dailies to agri-specialist supplements."
        crumbs={[{ label: "Media", href: "/media" }, { label: "In the News" }]}
      />
      <div className="container inner-section">
        <div className="news-grid">
          {NEWS.map((n, i) => (
            <Reveal className="news-card" delay={(i % 3) * 90} key={n.title}>
              <div className="news-media">
                <SmartImage src={n.img} alt={n.title} ratio="4 / 3" />
                <span className="news-date">{n.date}</span>
              </div>
              <div className="news-body">
                <span className="news-source">{n.source}</span>
                <h3>{n.title}</h3>
                <p>{n.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
