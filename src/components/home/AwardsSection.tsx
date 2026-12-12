import Link from "next/link";
import Reveal from "../Reveal";
import { IconArrow, IconTrophy, IconStar } from "../Icons";

const AWARDS = [
  {
    year: "2025",
    title: "Contribution to Organic & Ecological Farming",
    org: "Confederation of FPCs of TN · Vanagam — presented by the Hon’ble Governor of Tamil Nadu",
  },
  {
    year: "2023",
    title: "Best FPO Award",
    org: "Agricultural Scientific Tamil Society, New Delhi",
  },
  {
    year: "2019",
    title: "Honorary Fellowship",
    org: "Commonwealth of Learning, Canada — conferred at PCF9, Scotland",
  },
  {
    year: "2015",
    title: "Mobile for Good Award",
    org: "Vodafone Foundation & NASSCOM Foundation",
  },
  {
    year: "2011",
    title: "Manthan Award — Digital Inclusion",
    org: "Digital Empowerment Foundation, South Asia",
  },
];

export default function AwardsSection() {
  return (
    <section className="awards section">
      <span className="awards-glow" aria-hidden="true" />
      <div className="container">
        <div className="sec-head-row">
          <Reveal className="sec-head" delay={0}>
            <span className="sec-tag on-dark">Recognition</span>
            <h2>Awards &amp; achievements</h2>
          </Reveal>
          <Reveal delay={80}>
            <Link href="/awards" className="btn btn-ghost-gold">
              All awards <IconArrow size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="awards-grid">
          {AWARDS.map((a, i) => (
            <Reveal className="award-card" delay={i * 90} key={a.year + a.title}>
              <span className="aw-trophy" aria-hidden="true">
                <IconTrophy size={22} />
              </span>
              <span className="aw-year">{a.year}</span>
              <h3>{a.title}</h3>
              <p>{a.org}</p>
              <span className="aw-star" aria-hidden="true">
                <IconStar size={12} />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
