import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import { IconArrow } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "VIDIYAL — Centre for Social Interaction: four decades of people-led rural development from Rasingapuram, Theni District, Tamil Nadu.",
};

const CARDS = [
  {
    href: "/about/profile",
    title: "VIDIYAL Profile",
    desc: "Who we are, where we work, and the distinctive strength that sets us apart — mobile phones, voice messages and open learning for low-literacy communities.",
    icon: "◍",
  },
  {
    href: "/about/vision",
    title: "Vision & Mission",
    desc: "A model community living system where poor and marginalised people are socially, politically and economically empowered.",
    icon: "✦",
  },
  {
    href: "/about/strategies",
    title: "Programme Strategies",
    desc: "Eight connected strategies — from community institutions and social capital to skills, health, education and sustainable agriculture.",
    icon: "❖",
  },
  {
    href: "/about/belief",
    title: "Our Belief",
    desc: "“Helping people help themselves.” The community is not a beneficiary but a true partner in social transformation.",
    icon: "♡",
  },
  {
    href: "/about/team",
    title: "Our Team & Governing Board",
    desc: "The people behind VIDIYAL — leadership, field teams and a governing board that keeps the organisation rooted in villages.",
    icon: "◉",
  },
  {
    href: "/about/registrations",
    title: "Legal Registrations",
    desc: "Society registration, 12A & 80G, FCRA, CSR1 and NGO Darpan — full transparency on our legal status.",
    icon: "§",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        tag="About us"
        title="40 years of people-led rural development"
        lead="VIDIYAL — Centre for Social Interaction is a registered NGO (Reg. No. 3/86, 27 January 1986) working from Rasingapuram in Theni District, Tamil Nadu."
        crumbs={[{ label: "About Us" }]}
      />

      <div className="container inner-section">
        <div className="about-cards">
          {CARDS.map((c, i) => (
            <Reveal className="about-card" delay={(i % 3) * 90} key={c.href}>
              <Link href={c.href}>
                <span className="ac-icon" aria-hidden="true">
                  {c.icon}
                </span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <span className="read-more">
                  Read more <IconArrow size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
