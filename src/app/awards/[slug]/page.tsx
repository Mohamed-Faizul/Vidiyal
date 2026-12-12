import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { IconArrow } from "@/components/Icons";

type Params = { slug: string };

const SLUGS = ["achievements", "studies", "case-studies"];

const META: Record<string, { title: string; lead: string }> = {
  achievements: {
    title: "Other Achievements",
    lead: "Major milestones beyond the award shelf — watershed, drinking water, ICT, lifelong learning and farmer institutions.",
  },
  studies: {
    title: "Study & Reports",
    lead: "Independent studies, evaluations and papers on VIDIYAL’s work — published by the Commonwealth of Learning, IRMA, research journals and more.",
  },
  "case-studies": {
    title: "Case Studies",
    lead: "How traditional women goat rearers became a corporate company — and other documented journeys from the field.",
  },
};

const ACHIEVEMENTS = [
  { y: "1994–98", t: "Promotion of Community Wind Break Systems" },
  { y: "1996–2010", t: "National Environmental Awareness Campaign on Climate Change" },
  { y: "2004–10", t: "T. Meenatchipuram Watershed Development & Village Watershed Committee — scheme convergence" },
  { y: "2008", t: "Establishment of Community Drinking Water Purification Plant with community participation" },
  { y: "2009–10", t: "ICT in Women Conciliation Centre — strengthening e-governance through lifelong learning" },
  { y: "2011–13", t: "Open & Distance Learning to promote seed production technology — ICT in Extension Management" },
  { y: "Ongoing", t: "Legal support to rural women through the Women Legal Conciliation and Mediation Centre" },
  { y: "Ongoing", t: "Promotion of community health with people’s participation" },
  { y: "Ongoing", t: "Youth welfare schemes — vocational skill development" },
  { y: "2022", t: "MobiMOOC capacity building of Business Correspondent Agents with NIBM, Pune" },
  { y: "2022–23", t: "Community water purification plants — safe drinking water promotion" },
  { y: "2020–22", t: "Facilitation of Salamalai Horticulture FPC and Mazhaithuli Livestock FPC" },
  { y: "Recent", t: "₹60 lakh grant-assisted seed processing unit for Theni District farmers Goat Producer Company" },
  { y: "Recent", t: "Upscaling L3F to 35 NGOs and FPOs in six districts — Theni, Madurai, Virudhunagar, Karur, Namakkal & Ramnad" },
  { y: "2022", t: "Facilitation of the Theni District FPC Consortium (TCF)" },
];

const STUDIES = [
  {
    t: "Investments by Commercial Banks in Training of Rural Communities and its Impact: Scope of Open and Distance Learning",
    src: "Commonwealth of Learning · OASIS repository",
    url: "https://oasis.col.org/items/78601e40-dffb-45de-8039-440d98e7cf14/full",
  },
  {
    t: "Mobile based learning for sustainable livelihoods: gender and pedagogy in the Life Long Learning for Farmers programme in India",
    src: "CSI Transactions on ICT — ISSN 2277-9078, Volume 6",
    url: "https://www.researchgate.net/publication/327821239_Mobile_based_learning_for_sustainable_livelihoods_gender_and_pedagogy_in_the_Life_Long_Learning_for_Farmers_programme_in_India",
  },
  {
    t: "Evaluation study: Lifelong Learning for Farmers Activities in Tamil Nadu",
    src: "Commonwealth of Learning, Vancouver · 2011 · CC BY-SA",
    url: "http://hdl.handle.net/11599/479",
  },
  {
    t: "Learning for Farming Initiative: Longitudinal Study Tracing the L3F Activities in Tamil Nadu, India",
    src: "Commonwealth of Learning · 2011",
    url: "http://hdl.handle.net/11599/579",
  },
  {
    t: "Goats, Women and Voicemail: How goat rearing is empowering women in Theni",
    src: "IRMA rural management participants (42nd batch)",
    url: "https://www.smallfarmincomes.in/post/goats-women-and-voicemail-how-goat-rearing-is-empowering-women-in-theni",
  },
  {
    t: "The evolution of traditional women goat rearers into a Corporate Company — the role of mobile based ODL and lifelong learning",
    src: "Video · YouTube",
    url: "https://youtu.be/mwefPBPpz94",
  },
  {
    t: "Women’s livelihood enhancement in livestock management — successful case studies of goat rearing",
    src: "Video · Pothigai TV",
    url: "https://youtu.be/N7cuC26itSA",
  },
];

const CASES = [
  {
    t: "From traditional goat rearers to a corporate company",
    org: "Azim Premji University · Case Study Challenge 2023–24",
    d: "How 1,050 women shareholders built the Theni District Farmers Goat Producer Company — value-chain training, bank credit of ₹36.5 million and 20 village meat shops — documented as a teaching case.",
    tag: "Award-winning case",
  },
  {
    t: "Goats, Women and Voicemail",
    org: "IRMA · smallfarmincomes.in",
    d: "Rural management participants trace how 300 women wrote their own business proposals, borrowed for goats and dairy, and repaid institutional loans within three years — with 60-second voice lessons as the knowledge backbone.",
    tag: "Field study",
  },
  {
    t: "Social capital to enterprise: the VIDIVELLI pathway",
    org: "VIDIYAL CFSI · internal case study",
    d: "From 250 SHGs in 2000 to a federation of 6,000+ women running water plants, fair-price shops and FPOs — how savings groups compound into institutions.",
    tag: "Practitioner case",
  },
];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const m = META[slug];
  return m ? { title: m.title, description: m.lead } : { title: "Awards" };
}

export default async function AwardsSubPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (!SLUGS.includes(slug)) notFound();
  const meta = META[slug];

  return (
    <>
      <PageHero
        tag="Awards"
        title={meta.title}
        lead={meta.lead}
        crumbs={[{ label: "Awards", href: "/awards" }, { label: meta.title }]}
      />

      <div className="container inner-section">
        <div className="awards-subnav">
          <Link href="/awards">Awards</Link>
          <Link href="/awards/achievements" className={slug === "achievements" ? "active" : ""}>
            Achievements
          </Link>
          <Link href="/awards/studies" className={slug === "studies" ? "active" : ""}>
            Study &amp; Reports
          </Link>
          <Link href="/awards/case-studies" className={slug === "case-studies" ? "active" : ""}>
            Case Studies
          </Link>
        </div>

        {slug === "achievements" && (
          <div className="timeline">
            {ACHIEVEMENTS.map((a, i) => (
              <Reveal className="tl-row" delay={(i % 4) * 60} key={a.t}>
                <span className="tl-year">{a.y}</span>
                <span className="tl-dot" aria-hidden="true" />
                <p>{a.t}</p>
              </Reveal>
            ))}
          </div>
        )}

        {slug === "studies" && (
          <div className="study-list">
            {STUDIES.map((s, i) => (
              <Reveal className="study-row" delay={(i % 3) * 70} key={s.t}>
                <span className="study-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{s.t}</h3>
                  <span className="study-src">{s.src}</span>
                </div>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  Open <IconArrow size={14} />
                </a>
              </Reveal>
            ))}
          </div>
        )}

        {slug === "case-studies" && (
          <div className="case-grid">
            {CASES.map((c, i) => (
              <Reveal className="case-card" delay={(i % 3) * 80} key={c.t}>
                <span className="pill pill-gold">{c.tag}</span>
                <h3>{c.t}</h3>
                <span className="case-org">{c.org}</span>
                <p>{c.d}</p>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
