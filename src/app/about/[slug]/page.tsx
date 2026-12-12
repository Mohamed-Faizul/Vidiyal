import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import { IconArrow } from "@/components/Icons";

type Params = { slug: string };

const SLUGS = ["profile", "vision", "strategies", "belief", "team", "registrations"];

const META: Record<string, { title: string; description: string }> = {
  profile: {
    title: "VIDIYAL Profile",
    description: "Four decades of helping people help themselves — the VIDIYAL CFSI organisation profile.",
  },
  vision: { title: "Vision & Mission", description: "VIDIYAL’s vision of model community living and its mission." },
  strategies: {
    title: "Programme Strategies",
    description: "Eight programme strategies — community institutions, social capital, skills, health and more.",
  },
  belief: { title: "Our Belief", description: "Helping people help themselves — the belief that guides every intervention." },
  team: { title: "Our Team & Governing Board", description: "Leadership and governance at VIDIYAL CFSI." },
  registrations: {
    title: "Legal Registrations",
    description: "Society registration, 12A & 80G, FCRA, CSR1 and NGO Darpan — VIDIYAL’s legal status.",
  },
};

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  return META[slug] ?? { title: "About Us" };
}

export default async function AboutSubPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (!SLUGS.includes(slug)) notFound();

  const crumbs = [{ label: "About Us", href: "/about" }, { label: META[slug].title }];

  return (
    <>
      <PageHero tag="About us" title={META[slug].title} lead={META[slug].description} crumbs={crumbs} />

      <div className="container inner-section about-content">
        {slug === "profile" && <ProfileContent />}
        {slug === "vision" && <VisionContent />}
        {slug === "strategies" && <StrategiesContent />}
        {slug === "belief" && <BeliefContent />}
        {slug === "team" && <TeamContent />}
        {slug === "registrations" && <RegistrationsContent />}
      </div>
    </>
  );
}

/* ---------------- content blocks ---------------- */

function ProfileContent() {
  return (
    <>
      <Reveal className="ac-lead">
        <p>
          <strong>VIDIYAL (Centre for Social Interaction)</strong> is a Civil Society Organization established in 1986
          in Theni District, Tamil Nadu, with the objective of mobilizing poor and marginalised rural communities and
          strengthening their social, economic and political empowerment. For nearly four decades, VIDIYAL has worked
          towards women’s empowerment, sustainable livelihoods, community health, environmental conservation and legal
          empowerment through strong, sustainable Community Based Organizations — SHGs, Federations, Joint Liability
          Groups and Farmers Producer Companies.
        </p>
        <p>
          Rooted in a social capital approach, VIDIYAL has facilitated grassroots institutions such as the VIDIVELLI
          Federation and district-level FPO networks, strengthening financial inclusion, collective bargaining power
          and market access for rural women and smallholder farmers.
        </p>
      </Reveal>

      <Reveal className="ac-block" delay={60}>
        <h2>Our distinctive strength</h2>
        <p>
          VIDIYAL is a pioneer in integrating Information and Communication Technology (ICT) and Open &amp; Distance
          Learning into rural development. Through Lifelong Learning for Farmers (L3F), voice-based mobile learning,
          MobiMOOCs and Micro Learning Centres, we have addressed financial exclusion, knowledge gaps and the digital
          divide — reaching thousands of farmers across Tamil Nadu.
        </p>
        <p>
          Our mobile-enabled, voice-based knowledge dissemination models expand access to agricultural practices,
          enterprise development skills, legal awareness and government schemes — particularly benefiting low-literacy
          rural communities.
        </p>
      </Reveal>

      <Reveal className="ac-stats" delay={100}>
        {[
          { v: "40", l: "years of service" },
          { v: "6,000+", l: "women in SHGs" },
          { v: "1,01,148", l: "farmers on voice advisories" },
          { v: "7", l: "people’s institutions built" },
        ].map((s) => (
          <div key={s.l}>
            <strong>{s.v}</strong>
            <span>{s.l}</span>
          </div>
        ))}
      </Reveal>

      <Reveal className="ac-block" delay={80}>
        <h2>Where we work</h2>
        <p>
          Our field work is concentrated in three blocks of Theni District — Bodinayakanur, Chinnamanur and
          Uthamapalayam — with a consortium of 9 FPOs. Our learning models and partnerships carry that experience to
          six districts (Theni, Madurai, Virudhunagar, Ramanathapuram, Namakkal and Karur) with 30 partner NGOs, the
          whole state through voice advisories, and the Commonwealth through our L3F work.
        </p>
        <ul className="ac-list">
          <li>Headquarters: VIDIYAL, Rasingapuram (PO) – 625 528, Theni District</li>
          <li>1,000 banking agents trained across 11 districts</li>
          <li>33 FPOs strengthened through TCF and partners</li>
        </ul>
        <Link href="/work" className="btn btn-green">
          Explore our programmes <IconArrow size={15} />
        </Link>
      </Reveal>
    </>
  );
}

function VisionContent() {
  return (
    <>
      <Reveal className="vm-hero vision">
        <span className="vm-hero-tag">Our Vision</span>
        <p>
          A model community living system where poor and marginalised people are socially, politically and economically
          empowered — living with dignity, equity and self-reliance.
        </p>
      </Reveal>
      <Reveal className="vm-hero mission" delay={80}>
        <span className="vm-hero-tag">Our Mission</span>
        <p>
          To organise communities, provide education and capacity building, and create sustainable opportunities that
          enable people to identify, address and solve their own problems — ensuring long-term, self-sustained
          development.
        </p>
      </Reveal>
      <Reveal className="ac-block" delay={120}>
        <h2>Envisaged by VIDIYAL</h2>
        <p>
          VIDIYAL envisages a state of model community living at which the poor and marginalised people will be
          socially, politically and economically empowered. Organising the people, providing education and creating
          opportunities enables them to solve their problems by themselves for sustained development.
        </p>
      </Reveal>
    </>
  );
}

function StrategiesContent() {
  const strategies = [
    { n: "1", t: "Community institutions & collective action", d: "SHGs, JLGs, federations and committees that belong to the people they serve." },
    { n: "2", t: "Socio-economic & environmental awareness", d: "Campaigns and training on rights, health, climate and conservation." },
    { n: "3", t: "Access to government schemes & services", d: "ICLIS eligibility tools, convergence and single-window support." },
    { n: "4", t: "Partnerships & advocacy networks", d: "NABARD, COL, UNDP, KVKs, banks and peer NGOs working as one ecosystem." },
    { n: "5", t: "Education, health & sanitation", d: "Adolescent workshops, community health campaigns and safe drinking water." },
    { n: "6", t: "Skills & livelihoods for women", d: "Vocational training, EDP and enterprise support that ends in incomes." },
    { n: "7", t: "Biodiversity & sustainable agriculture", d: "Organic farming, indigenous seed, watershed and climate-resilient practice." },
    { n: "8", t: "Social capital: trust, networks & collective strength", d: "The thread that runs through every strategy above." },
  ];
  return (
    <>
      <Reveal className="ac-lead">
        <p>
          VIDIYAL’s core strategy is rooted in the principle of <strong>“helping people to help themselves”</strong> —
          strengthening both economic capital and social capital within rural communities.
        </p>
      </Reveal>
      <div className="strategy-grid">
        {strategies.map((s, i) => (
          <Reveal className="strategy-card" delay={(i % 4) * 70} key={s.n}>
            <span className="st-num">{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}

function BeliefContent() {
  return (
    <>
      <Reveal className="belief-quote">
        <span className="bq-mark" aria-hidden="true">
          “
        </span>
        <p>Helping people help themselves.</p>
        <span className="bq-sub">— Our guiding principle since 1986</span>
      </Reveal>
      <Reveal className="ac-block" delay={80}>
        <h2>The community is a partner, not a beneficiary</h2>
        <p>
          We believe real change needs empowered communities — and empowerment needs social capital. Every
          intervention we make is guided by one belief: the community is not merely a beneficiary, but a true partner
          in social transformation.
        </p>
        <p>
          That is why we leave behind institutions, not dependency: savings groups that keep lending after we step
          back, producer companies owned by shareholder-farmers, watershed committees with maintenance funds, and
          learning networks that replicate across districts without us.
        </p>
      </Reveal>
      <Reveal className="ac-block" delay={120}>
        <h2>What that looks like in practice</h2>
        <ul className="ac-list">
          <li>Participatory planning — villages design their own programmes</li>
          <li>Transparent implementation and regular social audits</li>
          <li>Member-owned assets, from water plants to meat shops</li>
          <li>Leadership pipelines that move women from SHG member to FPO director</li>
        </ul>
      </Reveal>
    </>
  );
}

function TeamContent() {
  return (
    <>
      <div className="team-grid">
        <Reveal className="team-card lead">
          <span className="tc-avatar" aria-hidden="true">
            KK
          </span>
          <h3>Mr. K. Kamaraj</h3>
          <span className="tc-role">Founder</span>
          <p>
            Honorary Fellow of the Commonwealth of Learning (2019) and award-winning social entrepreneur — led
            VIDIYAL’s pioneering L3F and MobiMOOC work and serves as the organisation’s guiding voice on
            agripreneurship and rural enterprise.
          </p>
          <a href="tel:+919442996278" className="tc-contact">
            +91 94429 96278
          </a>
        </Reveal>
        <Reveal className="team-card lead" delay={90}>
          <span className="tc-avatar alt" aria-hidden="true">
            KK
          </span>
          <h3>Mrs. K. Kanmani</h3>
          <span className="tc-role">Secretary &amp; Chief Functionary</span>
          <p>
            Heads the day-to-day functioning of VIDIYAL CFSI — steering field programmes, partnerships and
            compliance from the Rasingapuram office.
          </p>
          <a href="tel:+919442996276" className="tc-contact">
            +91 94429 96276
          </a>
        </Reveal>
      </div>

      <Reveal className="ac-block" delay={80}>
        <h2>Governing board &amp; field teams</h2>
        <p>
          A Governing Board of community representatives and professionals provides oversight, and a dedicated team
          of field coordinators, trainers, accountants and paralegals carries out programmes across the three blocks
          of Theni District. Field investigations, MobiMOOC facilitation and Village Knowledge Centre operations are
          staffed locally — the people implementing every programme are from the communities themselves.
        </p>
        <Link href="/contact" className="btn btn-green">
          Get in touch <IconArrow size={15} />
        </Link>
      </Reveal>
    </>
  );
}

function RegistrationsContent() {
  const regs = [
    { k: "Registered Society", v: "No. 3/86 dt. 27.01.1986 — Tamil Nadu", n: "Reg. No. 3/86" },
    { k: "12A & 80G", v: "C.No. 464/109/94-95, Sl.No. 11/95-96", n: "Tax exempt" },
    { k: "FCRA", v: "Registration No. 075940385", n: "Foreign contributions" },
    { k: "CSR Registration", v: "CSR00023095 (CSR1 registered NGO)", n: "CSR" },
    { k: "NGO Darpan (NITI Aayog)", v: "TN/2017/0165898", n: "Darpan ID" },
    { k: "PAN", v: "AAAAV2170R", n: "Permanent account" },
  ];
  return (
    <>
      <Reveal className="ac-lead">
        <p>
          VIDIYAL CFSI is fully registered and compliant — a Registered Society under the Tamil Nadu Societies
          Registration Act, with 12A &amp; 80G tax exemptions, FCRA, CSR1 and NGO Darpan recognition.
        </p>
      </Reveal>
      <div className="reg-grid">
        {regs.map((r, i) => (
          <Reveal className="reg-card" delay={(i % 3) * 70} key={r.k}>
            <span className="reg-badge">{r.n}</span>
            <h3>{r.k}</h3>
            <p>{r.v}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="ac-block" delay={80}>
        <h2>Annual reports &amp; audits</h2>
        <p>
          Audited financial statements and annual reports for the last three years are published under
          Transparency — because trust is built in the open.
        </p>
        <div className="stub-actions" style={{ marginTop: 18 }}>
          <Link href="/transparency/annual/2025-26" className="btn btn-green">
            Annual reports <IconArrow size={15} />
          </Link>
          <Link href="/transparency/audit/2025-26" className="btn btn-outline">
            Audit reports <IconArrow size={15} />
          </Link>
        </div>
      </Reveal>
    </>
  );
}
