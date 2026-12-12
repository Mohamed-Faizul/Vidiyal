import Reveal from "../Reveal";

const LOGOS = [
  { src: "/images/partner-col.png", alt: "Commonwealth of Learning" },
  { src: "/images/partner-kvb.png", alt: "Karur Vysya Bank" },
  { src: "/images/partner-iitkanpur.jpg", alt: "IIT Kanpur" },
  { src: "/images/partner-nibm.png", alt: "NIBM Pune" },
];

const NAMES = [
  "NABARD",
  "UNDP · GEF SGP",
  "NASSCOM Foundation",
  "TANUVAS",
  "MoEF, Govt. of India",
  "CIDA Canada",
];

export default function PartnersStrip() {
  return (
    <section className="partners" aria-label="Partners and supporters">
      <div className="container">
        <Reveal className="partners-inner" delay={0}>
          <span className="partners-label">Partners &amp; supporters</span>
          <div className="p-logos">
            {LOGOS.map((l) => (
              <span className="p-logo" key={l.alt}>
                <img src={l.src} alt={l.alt} loading="lazy" />
              </span>
            ))}
            {NAMES.map((n) => (
              <span className="p-name" key={n}>
                {n}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
