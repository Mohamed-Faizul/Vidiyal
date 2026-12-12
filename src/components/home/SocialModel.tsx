import Reveal from "../Reveal";
import { IconArrow } from "../Icons";

const BOXES = [
  {
    kicker: "Promoting NGO",
    title: "VIDIYAL CFSI",
    sub: "Mobilises, trains and mentors every institution since 1986",
    tone: "b1",
  },
  {
    kicker: "Community institutions",
    title: "VIDIVELLI · VANAVIL",
    sub: "Women’s SHG federation (2000) & JLG federation (2013)",
    tone: "b2",
  },
  {
    kicker: "Enterprises",
    title: "9 FPCs",
    sub: "Goat · Horticulture · Livestock producer companies",
    tone: "b3",
  },
  {
    kicker: "Network",
    title: "TCF Consortium",
    sub: "Theni Consortium of Farmer Producer Companies",
    tone: "b4",
  },
];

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

        <Reveal className="model-chain" delay={120}>
          {BOXES.map((b, i) => (
            <div className="chain-part" key={b.title}>
              <div className={`m-box ${b.tone}`}>
                <span className="m-kicker">{b.kicker}</span>
                <strong className="m-title">{b.title}</strong>
                <span className="m-sub">{b.sub}</span>
              </div>
              {i < BOXES.length - 1 && (
                <span className="m-arrow" aria-hidden="true">
                  <IconArrow size={22} />
                </span>
              )}
            </div>
          ))}
        </Reveal>

        <Reveal className="model-note" delay={200}>
          <img src="/images/social-capital-chart.jpg" alt="" className="model-note-ic" aria-hidden="true" />
          <p>
            From 250 SHGs in 2000 to a district-wide network of federations, producer companies and a consortium —
            each step built on the one before it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
