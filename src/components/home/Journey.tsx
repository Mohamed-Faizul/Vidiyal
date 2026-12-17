"use client";

import { useEffect } from "react";
import Reveal from "../Reveal";

type Status = { label: string; kind: "ongoing" | "done" };

type Item = {
  year: string;
  text: React.ReactNode;
  fund?: string;
  status?: Status;
  tone: string;
  side: "left" | "right";
};

const ONG: Status = { label: "Ongoing", kind: "ongoing" };

const BLOCK_1: Item[] = [
  {
    year: "1986",
    tone: "#1E8E4E",
    side: "left",
    text: (
      <>
        VIDIYAL registered (27 Jan 1986); women&rsquo;s <strong>Self-Help Groups</strong> begin
      </>
    ),
  },
  {
    year: "2000",
    tone: "#C22263",
    side: "right",
    text: (
      <>
        250 SHGs come together as the <strong>VIDIVELLI</strong> women&rsquo;s SHG federation
      </>
    ),
    fund: "Women SHG federation",
    status: ONG,
  },
  {
    year: "2004",
    tone: "#2B5FC4",
    side: "left",
    text: (
      <>
        <strong>T. Meenatchipuram Watershed</strong> programme and Village Watershed Committee
        formed
      </>
    ),
    fund: "NABARD · watershed activities",
    status: { label: "Completed 2011", kind: "done" },
  },
  {
    year: "2007",
    tone: "#1E8E4E",
    side: "right",
    text: (
      <>
        <strong>Lifelong Learning for Farmers (L3F)</strong> with the Commonwealth of Learning,
        Canada
      </>
    ),
    fund: "Commonwealth of Learning, Canada",
    status: { label: "Completed 2024", kind: "done" },
  },
  {
    year: "2008",
    tone: "#12808F",
    side: "left",
    text: (
      <>
        <strong>Community Drinking Water Purification Plant</strong>, built on SHG share capital
      </>
    ),
    fund: "VIDIVELLI (SHG shares) / ANARDE Foundation, Gujarat",
    status: ONG,
  },
  {
    year: "2008–11",
    tone: "#C22263",
    side: "right",
    text: (
      <>
        <strong>Socio-Economic Empowerment of Rural Women</strong> Programme
      </>
    ),
    fund: "Malaria Foundation, Netherlands",
    status: { label: "Completed 2011", kind: "done" },
  },
  {
    year: "2009",
    tone: "#6B3FB5",
    side: "left",
    text: (
      <>
        <strong>Village Knowledge Centre</strong> for information access in the villages
      </>
    ),
    fund: "UNDP through NIS, Hyderabad",
    status: { label: "Completed 2009", kind: "done" },
  },
  {
    year: "2011–13",
    tone: "#C9971B",
    side: "right",
    text: (
      <>
        <strong>Manthan, WIN, mBillionth and Nexus</strong> Commonwealth awards for mobile learning
      </>
    ),
  },
  {
    year: "2012",
    tone: "#C0392B",
    side: "left",
    text: (
      <>
        <strong>Campaign Against Negligence of Girl Child (CANG)</strong>
      </>
    ),
    fund: "KFO Austria, through DEEPS Dharmapuri",
    status: { label: "Completed 2012", kind: "done" },
  },
  {
    year: "2012",
    tone: "#D97A1B",
    side: "right",
    text: (
      <>
        <strong>ODL for Seed Technology</strong>: seed production through distance learning
      </>
    ),
    fund: "Canadian International Development Agency (CIDA), through University of Guelph & Tamil Nadu Agricultural University (TNAU)",
    status: { label: "Completed 2012", kind: "done" },
  },
];

const BLOCK_2: Item[] = [
  {
    year: "2013",
    tone: "#6B3FB5",
    side: "left",
    text: (
      <>
        <strong>VANAVIL</strong> federation of Joint Liability Groups, with NABARD
      </>
    ),
  },
  {
    year: "2014",
    tone: "#1E8E4E",
    side: "right",
    text: (
      <>
        <strong>National Environmental Awareness Campaign</strong>
      </>
    ),
    fund: "MoEF, Govt. of India, through CPR Foundation Chennai & Peace Trust Dindigul",
    status: { label: "Completed 2014", kind: "done" },
  },
  {
    year: "2015",
    tone: "#D97A1B",
    side: "left",
    text: (
      <>
        <strong>Theni District Farmers Goat Producer Company</strong>, 1,050 shareholders;
        formation of FPOs
      </>
    ),
    fund: "NABARD Chennai, through OCD Madurai",
    status: { label: "2015–2024 · Completed", kind: "done" },
  },
  {
    year: "2016",
    tone: "#2B5FC4",
    side: "right",
    text: (
      <>
        <strong>Mobile-for-Good</strong> programme (Jan – Dec 2016)
      </>
    ),
    fund: "NASSCOM Foundation",
    status: { label: "Completed 2016", kind: "done" },
  },
  {
    year: "2019",
    tone: "#2B5FC4",
    side: "left",
    text: (
      <>
        <strong>MobiMOOC</strong> with IIT Kanpur; Founder made COL Honorary Fellow
      </>
    ),
  },
  {
    year: "2020",
    tone: "#D97A1B",
    side: "right",
    text: (
      <>
        <strong>Salamalai Horticulture FPC</strong>, 1,200 shareholders
      </>
    ),
  },
  {
    year: "2022",
    tone: "#D97A1B",
    side: "left",
    text: (
      <>
        <strong>Mazhaithuli Livestock FPC</strong> and Theni Consortium of FPCs
      </>
    ),
  },
  {
    year: "2022–23",
    tone: "#12808F",
    side: "right",
    text: (
      <>
        <strong>Community Water Purification Plant</strong>
      </>
    ),
    fund: "Karur Vysya Bank CSR",
    status: { label: "Completed", kind: "done" },
  },
  {
    year: "2023",
    tone: "#2B5FC4",
    side: "left",
    text: (
      <>
        <strong>Micro Learning Centres</strong> launched; Best FPO Award
      </>
    ),
  },
  {
    year: "2024–26",
    tone: "#1E8E4E",
    side: "right",
    text: (
      <>
        <strong>Climate-Resilient Dry Land Agriculture</strong> for Ecological &amp; Livelihood
        Security
      </>
    ),
    fund: "UNDP–GEF Small Grants Programme",
    status: { label: "Completed Jan 2026", kind: "done" },
  },
  {
    year: "2025",
    tone: "#1E8E4E",
    side: "left",
    text: (
      <>
        <strong>Climate-Resilient Dry Land Agriculture</strong>, scaled up in Virudhunagar
      </>
    ),
    fund: "Karur Vysya Bank CSR",
    status: ONG,
  },
  {
    year: "2026",
    tone: "#C0392B",
    side: "right",
    text: (
      <>
        <strong>40 years</strong> of community-led development
      </>
    ),
  },
];

function Timeline({ items }: { items: Item[] }) {
  return (
    <div className="tl" data-tl>
      <span className="tl-track" aria-hidden="true">
        <span className="tl-fill" />
      </span>
      {items.map((it, i) => (
        <div
          className={`tl-item is-${it.side}`}
          style={{ ["--c" as string]: it.tone }}
          key={`${it.year}-${i}`}
        >
          <div className="tl-card">
            <span className="tl-year">{it.year}</span>
            <p className="tl-text">{it.text}</p>
            {it.fund && (
              <div className="tl-fund">
                <span className="tl-fund-label">Funding agency</span>
                <span className="tl-fund-value">{it.fund}</span>
              </div>
            )}
            {it.status && (
              <span className={`tl-status ${it.status.kind}`}>{it.status.label}</span>
            )}
          </div>
          <span className="tl-node" aria-hidden="true">
            <span className="tl-dot" />
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Journey() {
  useEffect(() => {
    const tls = Array.from(document.querySelectorAll<HTMLElement>(".tl"));
    if (!tls.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    tls.forEach((tl) => tl.classList.add("anim"));

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const head = vh * 0.58;
      for (const tl of tls) {
        const r = tl.getBoundingClientRect();
        let p = (head - r.top) / Math.max(r.height, 1);
        p = p < 0 ? 0 : p > 1 ? 1 : p;
        tl.style.setProperty("--p", p.toFixed(4));
        for (const item of Array.from(tl.querySelectorAll<HTMLElement>(".tl-item"))) {
          const ir = item.getBoundingClientRect();
          item.classList.toggle("on", ir.top + ir.height * 0.3 <= head);
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="journey section">
      <div className="container">
        <Reveal className="sec-head" delay={0}>
          <span className="ref-eyebrow">Our journey · 1986 – 2012</span>
          <h2>1986 – 2026: each step built on the one before</h2>
          <p className="sec-lead">
            Our programmes grew in the order communities were ready for them: first savings groups,
            then land and water, then knowledge, then companies and climate action. Along the way,
            national and international partners have trusted us to deliver.
          </p>
          <div className="journey-legend">
            <span className="jl">
              <span className="jl-pill ongoing">Ongoing</span> running today
            </span>
            <span className="jl">
              <span className="jl-pill done">Completed</span> delivered and closed
            </span>
            <span className="jl-note">
              Cards with a funding partner are donor-supported projects
            </span>
          </div>
        </Reveal>

        <Timeline items={BLOCK_1} />

        <Reveal className="journey-block-tag" delay={0}>
          Our journey · 2013 – 2026
        </Reveal>

        <Timeline items={BLOCK_2} />
      </div>
    </section>
  );
}
