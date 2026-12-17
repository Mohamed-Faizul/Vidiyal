import Image from "next/image";
import Reveal from "../Reveal";

const COLS = [
  {
    title: "Village",
    c: "#C0392B",
    text: "Villages around Rasingapuram: women, Dalit communities, children, farmers and students.",
  },
  {
    title: "Theni District",
    c: "#1E8E4E",
    text: "Bodinayakanur, Chinnamanur and Uthamapalayam blocks; a consortium of 9 FPOs.",
  },
  {
    title: "6 districts",
    c: "#5F35B7",
    text: "Theni, Madurai, Virudhunagar, Ramanathapuram, Namakkal and Karur, with 30 partner NGOs.",
  },
  {
    title: "State & global",
    c: "#E6B325",
    text: "Voice advisories statewide; 1,000 banking agents in 11 districts; Commonwealth partners.",
  },
];

const STATS = [
  { n: "1,01,148", l: "farmers on voice SMS" },
  { n: "30", l: "partner NGOs" },
  { n: "33", l: "FPOs strengthened" },
  { n: "1,000", l: "banking agents trained" },
  { n: "11", l: "districts reached" },
];

export default function Presence() {
  return (
    <section className="presence section">
      <div className="container">
        <Reveal className="sec-head center" delay={0}>
          <span className="sec-tag">Our presence &amp; reach</span>
          <h2>Rooted in Theni, reaching across Tamil Nadu</h2>
          <p className="sec-lead">
            Our field work is concentrated in three blocks of Theni District. Our learning models
            and partnerships carry that experience to six districts, the whole state and the
            Commonwealth.
          </p>
        </Reveal>

        <div className="presence-grid">
          <Reveal className="presence-map" delay={60}>
            <Image
              src="/images/presence-map.png"
              alt="Map of Tamil Nadu showing VIDIYAL headquarters at Rasingapuram, Theni, with reach across Namakkal, Karur, Madurai, Virudhunagar and Ramanathapuram"
              width={744}
              height={984}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Reveal>

          <div className="presence-side">
            <Reveal className="presence-india" delay={120}>
              <Image
                src="/images/presence-india.png"
                alt="India map with Tamil Nadu highlighted"
                width={453}
                height={462}
                style={{ width: "100%", maxWidth: 240, height: "auto" }}
              />
            </Reveal>

            <Reveal className="presence-qr" delay={160}>
              <Image
                src="/images/presence-qr.png"
                alt="QR code linking to VIDIYAL on Google Maps"
                width={410}
                height={410}
                style={{ width: 148, height: 148 }}
              />
              <strong>Scan to find us on Google Maps</strong>
              <span>VIDIYAL, Rasingapuram → 9.9°N, 77.3°E</span>
            </Reveal>

            <Reveal className="presence-legend" delay={200}>
              <span className="pl">
                <i className="pl-dot hq" aria-hidden="true" /> Headquarters
              </span>
              <span className="pl">
                <i className="pl-dot dist" aria-hidden="true" /> Districts we work in
              </span>
              <span className="pl">
                <i className="pl-line" aria-hidden="true" /> L3F and partner reach
              </span>
            </Reveal>
          </div>
        </div>

        <div className="presence-cols">
          {COLS.map((c, i) => (
            <Reveal className="p-col" delay={i * 70} key={c.title} style={{ ["--c" as string]: c.c }}>
              <h4>{c.title}</h4>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="presence-stats" delay={80}>
          {STATS.map((s) => (
            <div className="p-stat" key={s.l}>
              <strong>{s.n}</strong>
              <span>{s.l}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
