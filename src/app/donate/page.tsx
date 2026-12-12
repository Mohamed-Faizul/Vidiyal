import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import { IconStar, IconArrow, IconPhone, IconMail } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Donate — Stand with rural women and farmers of Theni",
  description:
    "Ten sponsorship schemes and secure giving options — online, bank transfer, UPI and FCRA — for VIDIYAL CFSI.",
};

const SCHEMES = [
  {
    amount: "₹2,000",
    title: "School kit for a child",
    desc: "Books, uniforms and supplies for one child of an SHG family for a full year.",
  },
  {
    amount: "₹4,000",
    title: "One SHG’s share capital",
    desc: "The exact amount each group contributes to community assets — start a new circle of savings.",
  },
  {
    amount: "₹5,000",
    title: "Health & hygiene camp",
    desc: "A village-level awareness session on anaemia, maternal health and nutrition.",
  },
  {
    amount: "₹7,500",
    title: "Legal aid day",
    desc: "One full Saturday of the Women Legal Conciliation Centre — lawyer, paralegals and travel.",
  },
  {
    amount: "₹10,000",
    title: "Voice lessons for 100 farmers",
    desc: "A year of 60-second Tamil voice advisories — the L3F model that reaches 1,01,148 farmers.",
  },
  {
    amount: "₹15,000",
    title: "A goat for a woman farmer",
    desc: "The first doe, feed and mobile voice-lessons package that starts a livestock enterprise.",
  },
  {
    amount: "₹25,000",
    title: "MobiMOOC scholarship",
    desc: "Sponsors 25 FPO shareholders through a full 6-week mobile course with certificates.",
  },
  {
    amount: "₹50,000",
    title: "Nano farm pond share",
    desc: "Contributes to the water-holding structures that restore dryland acreage in Virudhunagar.",
  },
  {
    amount: "₹1,00,000",
    title: "Village Knowledge Centre year",
    desc: "Kiosk, content, power and a local operator — a full year of digital access for one village.",
  },
  {
    amount: "Any amount",
    title: "General fund",
    desc: "Where the need is greatest — field travel, trainings, audits and institution building.",
  },
];

const PAYMENT = [
  {
    k: "Online",
    v: "Card, netbanking and wallets via our secure giving partner — link to be configured before launch.",
    n: "Ready to wire",
  },
  {
    k: "Bank transfer",
    v: "A/C Name: VIDIYAL CFSI · Account number & IFSC shared on request — write to vidiyalcso@gmail.com.",
    n: "Details on request",
  },
  {
    k: "UPI",
    v: "UPI ID to be added here before launch (upi://pay?pa=…). Ask us for the current QR code.",
    n: "To be configured",
  },
  {
    k: "FCRA",
    v: "Foreign contributions are accepted under FCRA Registration No. 075940385, with the mandatory approvals.",
    n: "Reg. 075940385",
  },
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        tag="Donate"
        title="Stand with rural women and farmers of Theni"
        lead="Every contribution builds institutions that outlast us — savings groups, producer companies, water plants and learning networks owned by the communities themselves. 12A & 80G tax-exempt."
        crumbs={[{ label: "Donate" }]}
      >
        <div className="ph-cta">
          <a href="mailto:vidiyalcso@gmail.com?subject=I%20want%20to%20donate" className="btn btn-gold btn-lg">
            <IconStar size={15} /> Donate Now
          </a>
          <a href="/contact" className="btn btn-ghost btn-lg">
            Talk to us first <IconArrow size={16} />
          </a>
        </div>
      </PageHero>

      <div className="container inner-section">
        <Reveal className="sec-head center">
          <span className="sec-tag">10 sponsorship schemes</span>
          <h2>Choose where your money goes</h2>
          <p className="sec-lead">Pick a scheme — or give generally. Every rupee is accounted for in our audited reports.</p>
        </Reveal>

        <div className="scheme-grid">
          {SCHEMES.map((s, i) => (
            <Reveal className="scheme-card" delay={(i % 4) * 70} key={s.title}>
              <span className="scheme-amount">{s.amount}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a
                href={`mailto:vidiyalcso@gmail.com?subject=${encodeURIComponent(`Donation — ${s.title} (${s.amount})`)}`}
                className="read-more"
              >
                Give to this scheme <IconArrow size={14} />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="sec-head center pay-head" delay={60}>
          <span className="sec-tag">Ways to give</span>
          <h2>Online · Bank · UPI · FCRA</h2>
        </Reveal>

        <div className="pay-grid">
          {PAYMENT.map((p, i) => (
            <Reveal className="pay-card" delay={(i % 4) * 70} key={p.k}>
              <span className="pill pill-gold">{p.n}</span>
              <h3>{p.k}</h3>
              <p>{p.v}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="inner-cta" delay={80}>
          <div>
            <h2>CSR &amp; institutional partnerships</h2>
            <p>
              Karur Vysya Bank, NABARD, UNDP GEF SGP, Commonwealth of Learning and IIT Kanpur have walked with us.
              Write to us with your brief — CSR1 registered, FCRA compliant, audited annually.
            </p>
          </div>
          <div className="stub-actions">
            <a href="mailto:vidiyalcso@gmail.com?subject=Partnership%20enquiry" className="btn btn-green">
              <IconMail size={15} /> Partner with us
            </a>
            <a href="tel:+919442996276" className="btn btn-outline">
              <IconPhone size={15} /> +91 94429 96276
            </a>
          </div>
        </Reveal>
      </div>
    </>
  );
}
