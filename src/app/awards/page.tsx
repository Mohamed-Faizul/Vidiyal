import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { IconArrow, IconTrophy } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Awards & Achievements",
  description:
    "Eleven awards since 2011 — Manthan, WIN, mBillionth, NASSCOM NSIF, Mobile for Good, Honorary Fellowship, Best FPO and more.",
};

const AWARDS = [
  {
    year: "2025",
    title: "Contribution to Organic & Ecological Farming Practices",
    org: "Confederation of FPCs of Tamil Nadu · Vanagam — Nammalvar Ecological Foundation & Musiri Institute of Technology",
    note: "Presented by the Hon’ble Governor of Tamil Nadu to Founder Mr. K. Kamaraj for sustained leadership in organic agriculture.",
    img: "/images/award-2025.jpg",
  },
  {
    year: "2023",
    title: "Best FPO Award",
    org: "Agricultural Scientific Tamil Society, New Delhi",
    note: "FPO of 1,050 women farmer shareholders, run profitably with dividends paid for six years.",
    img: "/images/award-2023-fpo.jpg",
  },
  {
    year: "2023",
    title: "Case Study Challenge 2023–24",
    org: "Azim Premji University, Bengaluru",
    note: "The evolution of traditional women goat rearers into a corporate company: the role of mobile-based ODL and lifelong learning.",
    img: "/images/award-2023-case.jpg",
  },
  {
    year: "2023",
    title: "“Think to Dare” — Raj Bhavan, Chennai",
    org: "Hon’ble Governor of Tamil Nadu",
    note: "Mr. K. Kamaraj spoke on agripreneurship, agricultural processing and entrepreneurial growth on 4 Nov 2023.",
    img: "/images/award-2019.jpg",
  },
  {
    year: "2019",
    title: "Honorary Fellowship, Commonwealth of Learning",
    org: "Open University, London & Commonwealth of Learning, Canada",
    note: "Conferred on Mr. K. Kamaraj at PCF9, Scotland, for outstanding promotion of Lifelong Learning for Farmers.",
    img: "/images/award-2019.jpg",
  },
  {
    year: "2018",
    title: "Social Entrepreneur Award",
    org: "Social Entrepreneurship Award 2018",
    note: "For building sustainable community institutions and mobile-learning models for the rural poor.",
    img: "/images/award-2018.jpg",
  },
  {
    year: "2015",
    title: "NASSCOM Social Innovation Forum (NSIF) Award",
    org: "NASSCOM Foundation, India",
    note: "Helped rural communities manage their livelihood enterprises better.",
    img: "/images/award-2015-nsif.jpg",
  },
  {
    year: "2015",
    title: "Mobile for Good Award",
    org: "Vodafone Foundation & NASSCOM Foundation",
    note: "Enhancing sustainable livelihoods of rural women through mobile-based lifelong learning.",
    img: "/images/award-2015-mfg.jpg",
  },
  {
    year: "2013",
    title: "Nexus Commonwealth Award — “Making a Difference”",
    org: "Commonwealth of Learning",
    note: "For the L3F programme and its mobile-phone learning, with potential for replication across the Commonwealth.",
    img: "/images/award-2012.jpg",
  },
  {
    year: "2012",
    title: "mBillionth Award South Asia",
    org: "Digital Empowerment Foundation, New Delhi",
    note: "Innovative use of mobile phones for learning and empowering poor and non-literate women.",
    img: "/images/award-2012.jpg",
  },
  {
    year: "2011",
    title: "WIN Award",
    org: "Vodafone Foundation & Digital Empowerment Foundation, New Delhi",
    note: "Women & Innovation for Mobile — harnessing mobile innovation to empower women.",
    img: "/images/award-2011-win.jpg",
  },
  {
    year: "2011",
    title: "Manthan Award — Digital Inclusion for Development",
    org: "Digital Empowerment Foundation, South Asia",
    note: "For the promotion of self-directed learning through voice mails.",
    img: "/images/award-2011-manthan.jpg",
  },
];

export default function AwardsPage() {
  return (
    <>
      <PageHero
        tag="Recognition"
        title="Awards & achievements"
        lead="Eleven awards since 2011 — national and international recognition for mobile learning, farmer institutions and ecological farming."
        crumbs={[{ label: "Awards" }]}
      />

      <div className="container inner-section">
        <div className="awards-subnav">
          <Link href="/awards" className="active">
            Awards
          </Link>
          <Link href="/awards/achievements">Achievements</Link>
          <Link href="/awards/studies">Study &amp; Reports</Link>
          <Link href="/awards/case-studies">Case Studies</Link>
        </div>

        <div className="award-list">
          {AWARDS.map((a, i) => (
            <Reveal className="award-row" delay={(i % 3) * 80} key={a.title + a.year}>
              <div className="ar-media">
                <SmartImage src={a.img} alt={`${a.year} — ${a.title}`} ratio="4 / 3" />
              </div>
              <div className="ar-body">
                <span className="ar-year">
                  <IconTrophy size={15} /> {a.year}
                </span>
                <h2>{a.title}</h2>
                <span className="ar-org">{a.org}</span>
                <p>{a.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="inner-cta">
          <div>
            <h2>More recognition work</h2>
            <p>Achievements, independent studies and case studies on our programmes.</p>
          </div>
          <div className="stub-actions">
            <Link href="/awards/achievements" className="btn btn-green">
              Achievements <IconArrow size={15} />
            </Link>
            <Link href="/awards/studies" className="btn btn-outline">
              Study &amp; Reports <IconArrow size={15} />
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}
