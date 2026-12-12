import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { PROGRAMMES, CATEGORIES } from "@/data/programmes";
import { IconArrow } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Our Work — All Programmes",
  description:
    "Women SHGs, farmer producer companies, climate-resilient agriculture and digital learning — every VIDIYAL CFSI programme in one place.",
};

const CATEGORY_IMAGES: Record<string, string> = {
  "Community Institutions": "/images/banner-2.jpg",
  "Farmer Producer Companies": "/images/mal.jpg",
  "Climate & Environment": "/images/prog-kvb.jpg",
  "Digital Learning": "/images/banner-1.jpg",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        tag="Our work"
        title="Programmes that build institutions"
        lead="From women’s savings groups to climate-resilient farms and voice-message learning — four decades of community-led work in Theni District and beyond."
        crumbs={[{ label: "Our Work" }]}
      />

      <div className="container inner-section">
        {CATEGORIES.map((cat) => {
          const items = PROGRAMMES.filter((p) => p.category === cat);
          if (!items.length) return null;
          return (
            <div className="work-category" key={cat}>
              <Reveal className="sec-head-row work-cat-head">
                <div className="sec-head">
                  <span className="sec-tag">{cat}</span>
                  <h2>{cat}</h2>
                </div>
                <span className="work-count">
                  {items.length} programme{items.length > 1 ? "s" : ""}
                </span>
              </Reveal>

              <div className="work-grid">
                {items.map((p, i) => (
                  <Reveal className="work-card" delay={(i % 3) * 90} key={p.slug}>
                    <Link href={`/work/${p.slug}`} className="work-card-link">
                      <SmartImage src={p.hero} alt={p.heroCaption} ratio="16 / 10" />
                      <div className="work-card-body">
                        <span className="pill pill-green">{p.tag}</span>
                        <h3>{p.title}</h3>
                        <p>{p.summary}</p>
                        <span className="read-more">
                          Read more <IconArrow size={14} />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
