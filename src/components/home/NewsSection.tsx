import Link from "next/link";
import Reveal from "../Reveal";
import SmartImage from "../SmartImage";
import { IconArrow } from "../Icons";

const NEWS = [
  {
    date: "23 Apr 2026",
    source: "Agri-Doctor · Kalyan",
    title: "Community biodigester technology draws regional press coverage",
    desc: "Reporting on VIDIYAL–KVB CSR biodigester units helping farmers of Kattangudi convert farm waste into clean energy and manure.",
    img: "/images/news-1.jpg",
    alt: "Agri-Doctor newspaper clipping on community biodigester units, 23 April 2026",
  },
  {
    date: "24 Apr 2026",
    source: "District dailies",
    title: "Climate-resilient farming practices featured across Tamil Nadu dailies",
    desc: "Coverage of dryland agriculture interventions, farmer trainings and value-chain work across Theni and Virudhunagar districts.",
    img: "/images/news-2.jpg",
    alt: "Newspaper coverage of VIDIYAL agriculture news, April 2026",
  },
  {
    date: "08 Mar 2026",
    source: "Dinamani",
    title: "Farmer producer company work highlighted in Dinamani",
    desc: "Recognition of VIDIYAL’s FPO strengthening efforts — governance, market access and dividends for women shareholders.",
    img: "/images/news-3.jpg",
    alt: "Dinamani newspaper clipping about VIDIYAL’s farmer producer companies, 8 March 2026",
  },
];

export default function NewsSection() {
  return (
    <section className="news section">
      <div className="container">
        <div className="sec-head-row">
          <Reveal className="sec-head" delay={0}>
            <span className="sec-tag">In the news</span>
            <h2>Latest news &amp; updates</h2>
          </Reveal>
          <Reveal delay={80}>
            <Link href="/media/news" className="btn btn-outline">
              All news <IconArrow size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="news-grid">
          {NEWS.map((n, i) => (
            <Reveal className="news-card" delay={i * 100} key={n.title}>
              <Link href="/media/news" className="news-link">
                <div className="news-media">
                  <SmartImage src={n.img} alt={n.alt} ratio="16 / 11" />
                  <span className="news-date">{n.date}</span>
                </div>
                <div className="news-body">
                  <span className="news-source">{n.source}</span>
                  <h3>{n.title}</h3>
                  <p>{n.desc}</p>
                  <span className="read-more">
                    Read more <IconArrow size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
