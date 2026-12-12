import Reveal from "../Reveal";

const STATS: { num: string; suffix?: string; label: string }[] = [
  { num: "40", label: "Years of service" },
  { num: "6,000+", label: "Members in SHG networks" },
  { num: "11", label: "FPCs in the TCF consortium" },
  { num: "1,01,148", label: "Lives improved through livelihoods" },
  { num: "2,800+", suffix: "ha", label: "Land restored with water harvesting" },
];

export default function StatsBar() {
  return (
    <section className="stats-wrap" aria-label="Impact at a glance">
      <div className="container">
        <Reveal className="stats" delay={60}>
          {STATS.map((s, i) => (
            <div className="stat" key={s.label} style={{ ["--i" as string]: i }}>
              <span className="stat-num">
                {s.num}
                {s.suffix && <span className="stat-suf"> {s.suffix}</span>}
              </span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
