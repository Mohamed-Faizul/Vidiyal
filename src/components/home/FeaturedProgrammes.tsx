import Link from "next/link";
import Reveal from "../Reveal";
import SmartImage from "../SmartImage";
import { IconArrow } from "../Icons";

type Program = {
  tag: string;
  tone?: "green" | "gold" | "purple";
  special?: boolean;
  title: string;
  desc: string;
  img: string;
  alt: string;
  href: string;
};

const PROGRAMS: Program[] = [
  {
    tag: "UNDP · GEF SGP",
    tone: "green",
    title: "Climate-Resilient Dryland Agriculture",
    desc: "Restoring 608.7 ha of degraded land in Virudhunagar with climate-smart practices — 1,315 farmers benefited and ₹1.22 Cr mobilised with partners.",
    img: "/images/watershed.jpg",
    alt: "Bunding and agroforestry nursery work under the UNDP-GEF SGP climate project",
    href: "/work/undp-sgp",
  },
  {
    tag: "KVB CSR",
    tone: "gold",
    special: true,
    title: "Climate Resilient Dry Land Agriculture — Scale-up",
    desc: "Nano farm ponds, biogas units, azolla and bund stabilisation across 8 villages of Kattangudi and Sempatti with Karur Vysya Bank CSR.",
    img: "/images/prog-kvb.jpg",
    alt: "Farmer standing beside a nano farm pond at Kattangudi, Tamil Nadu",
    href: "/work/kvb-csr",
  },
  {
    tag: "FPO · Since 2015",
    tone: "purple",
    title: "Theni District Farmers Goat Producer Company",
    desc: "1,050 women shareholders, 20 village meat shops and ₹400 dividends paid three years running — traditional goat rearers turned corporate members.",
    img: "/images/mobi.jpg",
    alt: "Woman rearing goats with green fodder in Theni District",
    href: "/work/goat-fpc",
  },
  {
    tag: "L3F · Digital learning",
    tone: "green",
    title: "Lifelong Learning for Farmers",
    desc: "60-second Tamil voice lessons delivered to mobile phones — 1,01,148 farmers now receive voice SMS advisories across Tamil Nadu.",
    img: "/images/prog-shg.jpg",
    alt: "Women FPO leaders displaying their mobile phones after a digital upskilling session",
    href: "/work/l3f",
  },
  {
    tag: "Consortium",
    tone: "gold",
    title: "Theni Consortium of FPCs (TCF)",
    desc: "Nine FPOs strengthened together through governance training, digital marketing, value-chain work and climate-ready business planning.",
    img: "/images/prog-tcf.jpg",
    alt: "Capacity-building training session for Farmer Producer Company members",
    href: "/work/tcf",
  },
  {
    tag: "SHG · Since 2000",
    tone: "purple",
    title: "VIDIVELLI Women’s SHG Federation",
    desc: "250 SHGs → 6,000+ women with bank linkage, internal lending, fair-price shops and community enterprises owned by the members themselves.",
    img: "/images/mal.jpg",
    alt: "Women leaders on stage at the Mazhaithuli Livestock FPC annual general meeting",
    href: "/work/vidivelli",
  },
];

export default function FeaturedProgrammes() {
  return (
    <section className="programmes section">
      <div className="container">
        <div className="sec-head-row">
          <Reveal className="sec-head" delay={0}>
            <span className="sec-tag">Our work</span>
            <h2>Featured programmes</h2>
          </Reveal>
          <Reveal delay={80}>
            <Link href="/work" className="btn btn-outline">
              View all programmes <IconArrow size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="prog-grid">
          {PROGRAMS.map((p, i) => (
            <Reveal
              className={`prog-card${p.special ? " is-special" : ""}`}
              delay={(i % 3) * 100}
              key={p.title}
            >
              <Link href={p.href} className="prog-link" aria-label={p.title}>
                {p.special && <span className="special-star">★ Special</span>}
                <SmartImage src={p.img} alt={p.alt} ratio="16 / 10" className="prog-media" />
                <div className="prog-body">
                  <span className={`pill pill-${p.tone ?? "green"}`}>{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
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
