import Link from "next/link";
import Image from "next/image";
import Reveal from "../Reveal";

type Fpc = {
  kicker: string;
  title: string;
  desc: string;
  logo: string;
  tone: string;
  href: string;
  startup?: boolean;
};

const FPCS: Fpc[] = [
  {
    kicker: "Sep 2015 · 1,050 shareholders",
    title: "Theni District Farmers Goat Producer Company",
    desc: "20 village meat shops; dividends paid three years running.",
    logo: "/images/logo-goat.jpg",
    tone: "mf-orange",
    href: "/work/goat-fpc",
  },
  {
    kicker: "Jun 2020 · 1,200 shareholders",
    title: "Salamalai Horticulture Development FPC",
    desc: "Fruit and vegetable growers; ₹70 lakh+ converged from schemes.",
    logo: "/images/logo-salamalai.jpg",
    tone: "mf-green",
    href: "/work/salamalai",
  },
  {
    kicker: "Jan 2022 · 500 shareholders",
    title: "Mazhaithuli Livestock FPC",
    desc: "Livestock farmers; ₹50 lakh zero-interest Kisan Credit linked.",
    logo: "/images/logo-mal.jpg",
    tone: "mf-teal",
    href: "/work/mal-fpc",
    startup: true,
  },
];

function Logo({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="mf-logo">
      <Image src={src} alt={alt} fill sizes="84px" style={{ objectFit: "contain" }} />
    </span>
  );
}

export default function SocialModel() {
  return (
    <section className="model section">
      <div className="container">
        <Reveal className="sec-head center" delay={0}>
          <span className="sec-tag">Our model</span>
          <h2>The Social Capital Model</h2>
          <p className="sec-lead">
            Each layer is owned by the people it serves — institutions, not dependency.
          </p>
        </Reveal>

        <div className="model-flow">
          {/* Layer 1 — promoting NGO */}
          <Reveal className="mf-card mf-vidiyal" delay={60}>
            <Link href="/about" className="mf-card-link">
              <Logo src="/images/logo.png" alt="VIDIYAL CFSI emblem" />
              <span className="mf-text">
                <span className="mf-kicker">Registered 1986</span>
                <strong className="mf-title">VIDIYAL – Centre for Social Interaction</strong>
                <span className="mf-desc">
                  The promoting NGO: mobilises, trains and mentors every institution below.
                </span>
              </span>
            </Link>
          </Reveal>

          {/* Divider 1 */}
          <Reveal className="mf-divider" delay={90}>
            <span>Community-based organisations</span>
          </Reveal>

          {/* Layer 2 — federations */}
          <div className="mf-row mf-row-2">
            <Reveal className="mf-card mf-vidivelli" delay={0}>
              <Link href="/work/vidivelli" className="mf-card-link">
                <Logo src="/images/logo-vidivelli.jpg" alt="VIDIVELLI emblem" />
                <span className="mf-text">
                  <span className="mf-kicker">Since May 2000</span>
                  <strong className="mf-title">VIDIVELLI SHG Federation</strong>
                  <span className="mf-desc">
                    8,000+ women in savings groups; bank linkage, internal lending, water plant
                    and fair-price shops.
                  </span>
                </span>
              </Link>
            </Reveal>
            <Reveal className="mf-card mf-vanavil" delay={100}>
              <Link href="/work/vanavil" className="mf-card-link">
                <Logo src="/images/logo-vanavil.jpg" alt="VANAVIL emblem" />
                <span className="mf-text">
                  <span className="mf-kicker">Since May 2013</span>
                  <strong className="mf-title">VANAVIL JLG Federation</strong>
                  <span className="mf-desc">
                    Joint Liability Groups of small and marginal farmers, linked to formal credit
                    with NABARD.
                  </span>
                </span>
              </Link>
            </Reveal>
          </div>

          {/* Divider 2 */}
          <Reveal className="mf-divider" delay={90}>
            <span>Farmer producer companies · promoted with NABARD</span>
          </Reveal>

          {/* Layer 3 — FPCs */}
          <div className="mf-row mf-row-3">
            {FPCS.map((f, i) => (
              <Reveal
                className={`mf-card mf-fpc ${f.tone}${f.startup ? " mf-startup" : ""}`}
                delay={i * 90}
                key={f.title}
              >
                {f.startup && <span className="mf-star">★ Startup</span>}
                <Link href={f.href} className="mf-card-link mf-col">
                  <Logo src={f.logo} alt={`${f.title} logo`} />
                  <span className="mf-text">
                    <span className="mf-kicker">{f.kicker}</span>
                    <strong className="mf-title">{f.title}</strong>
                    <span className="mf-desc">{f.desc}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Badge */}
          <Reveal className="mf-badge" delay={80}>
            ★ FPC network · promoted by VIDIYAL CFSI
          </Reveal>

          {/* Layer 4 — TCF */}
          <Reveal className="mf-card mf-tcf" delay={120}>
            <Link href="/work/tcf" className="mf-card-link">
              <Logo src="/images/logo-tcf.jpg" alt="Theni Consortium of FPCs emblem" />
              <span className="mf-text">
                <span className="mf-kicker">Jun 2022 · promoted by VIDIYAL CFSI</span>
                <strong className="mf-title">
                  Theni Consortium of Farmer Producer Companies (TCF)
                </strong>
                <span className="mf-desc">
                  Unites 9 FPOs of Theni District for scale, governance, market links and
                  convergence with government departments.
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
